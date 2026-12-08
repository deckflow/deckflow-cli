import { t } from "./i18n.mjs";
import { file as resolveFile } from "./runtime.js";
import { Command } from "commander";
import { randomBytes, randomUUID, createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import lockfile from "proper-lockfile";
import {
  Context,
  inputJson,
  readJson,
  saveJson,
  usage,
  registerSecret,
} from "./core.js";
import type { Method, Params } from "@deckflow/deckbase-sdk";

type Options = Record<string, string | undefined>;
type Run = (ctx: Context, args: string[], options: Options) => Promise<unknown>;
type Register = (command: Command, run: Run) => void;
export function featureCommands(root: Command, register: Register) {
  const add = (parent: Command, syntax: string, run: Run) => {
    const command = parent
      .command(syntax)
      .description(t("管理分享、临时链接和工具任务"));
    const action = syntax.split(" ")[0];
    const fields: Record<string, string> = {
      input: "--input <file>",
      title: "--title <text>",
      type: "--type <type>",
      file: "--file <file>",
      ttl: "--ttl <hours>",
      label: "--label <text>",
      allowDownload: "--allow-download <boolean>",
      allowFeedback: "--allow-feedback <boolean>",
      cursor: "--cursor <cursor>",
      idempotencyKey: "--idempotency-key <key>",
    };
    let options: string[] = [];
    if (parent.name() === "item") {
      if (["add", "update", "reorder"].includes(action)) options = ["input"];
      if (["add", "update"].includes(action)) options.push("title");
      if (action === "add") options.push("type", "file");
    }
    if (parent.name() === "temp-link" && ["create", "update"].includes(action))
      options = [
        "input",
        "ttl",
        "label",
        "allowDownload",
        "allowFeedback",
        "idempotencyKey",
      ];
    if (parent.name() === "tool") {
      if (["create", "batch"].includes(action)) options.push("input");
      if (["create", "batch", "delivery"].includes(action))
        options.push("idempotencyKey");
      if (action === "list") options.push("cursor");
    }
    for (const option of options) command.option(fields[option]);
    register(command, run);
  };
  const invoke = async (
    ctx: Context,
    method: Method,
    params: Record<string, unknown>,
    write = false,
  ) => {
    if (write) {
      const preview = await ctx.confirm(method, params);
      if (preview) return preview;
    }
    return (await ctx.client())(method, params as Params<typeof method>);
  };
  const share = root.commands.find((command) => command.name() === "share")!;
  add(share, "delete <id>", async (ctx, [id]) => {
    const spaceId = await ctx.space();
    const detail = await (
      await ctx.client()
    )("sharePage.detail", { spaceId, id });
    return invoke(
      ctx,
      "sharePage.remove",
      { spaceId, id, rowVersion: detail.page.rowVersion },
      true,
    );
  });
  const item = share.command("item");
  for (const action of ["list", "get", "add", "update", "remove", "reorder"]) {
    add(
      item,
      `${action} <id>${["get", "update", "remove"].includes(action) ? " <item-id>" : ""}`,
      async (ctx, [id, itemId], options) => {
        const spaceId = await ctx.space();
        const detail = await (
          await ctx.client()
        )("sharePage.detail", { spaceId, id });
        if (action === "list") return detail.items;
        if (action === "get") {
          const found = detail.items.find((row) => row.id === itemId);
          if (!found) throw usage("Item not found");
          return found;
        }
        const input = await inputJson(
          typeof options.input === "string" ? options.input : undefined,
        );
        const fields = {
          ...input,
          ...(options.title ? { title: options.title } : {}),
          ...(options.type ? { type: options.type } : {}),
          ...(options.file
            ? {
                fileId: (
                  await resolveFile(
                    ctx,
                    options.file.startsWith("/") ||
                      options.file.startsWith("id:")
                      ? options.file
                      : "id:" + options.file,
                  )
                ).id,
              }
            : {}),
        };
        const method = {
          add: "sharePage.addItem",
          update: "sharePage.modifyItem",
          remove: "sharePage.removeItem",
          reorder: "sharePage.reorder",
        }[action] as Method;
        return invoke(
          ctx,
          method,
          {
            ...fields,
            spaceId,
            id,
            ...(itemId ? { itemId } : {}),
            rowVersion: detail.page.rowVersion,
          },
          true,
        );
      },
    );
  }
  const temporary = root.command("temp-link");
  for (const action of ["create", "list", "get", "update", "delete"]) {
    add(
      temporary,
      `${action} <file>${["get", "update", "delete"].includes(action) ? " <link-id>" : ""}`,
      async (ctx, [fileId, id], options) => {
        const input = await inputJson(
          typeof options.input === "string" ? options.input : undefined,
        );
        for (const [option, field] of [
          ["allowDownload", "allowDownload"],
          ["allowFeedback", "allowFeedback"],
        ]) {
          if (options[option] !== undefined) {
            if (!["true", "false"].includes(options[option]!))
              throw usage("Expected true or false");
            input[field] = options[option] === "true";
          }
        }
        if (options.ttl !== undefined) input.ttl = Number(options.ttl);
        if (options.label !== undefined) input.label = options.label;
        const method =
          `temporaryLink.${({ get: "detail", update: "modify", delete: "remove" } as Record<string, string>)[action] || action}` as Method;
        return invoke(
          ctx,
          method,
          {
            ...input,
            spaceId: await ctx.space(),
            fileId: (
              await resolveFile(
                ctx,
                fileId.startsWith("/") || fileId.startsWith("id:")
                  ? fileId
                  : "id:" + fileId,
              )
            ).id,
            ...(id ? { id } : {}),
            ...(action === "create" || action === "update"
              ? { idempotencyKey: options.idempotencyKey || randomUUID() }
              : {}),
          },
          !["list", "get"].includes(action),
        );
      },
    );
  }
  const tool = root.command("tool");
  for (const action of [
    "capabilities",
    "create",
    "batch",
    "list",
    "get",
    "delivery",
    "format-interest",
  ]) {
    add(
      tool,
      `${action} <tool-id>${["create", "get", "delivery", "format-interest"].includes(action) ? " <target>" : ""}`,
      async (ctx, [toolId, target], options) => {
        const input = await inputJson(
          typeof options.input === "string" ? options.input : undefined,
        );
        const api = await ctx.client();
        const method =
          `tool.${({ get: "detail", "format-interest": "formatInterest" } as Record<string, string>)[action] || action}` as Method;
        const params: Record<string, unknown> = { ...input, toolId };
        if (["create", "batch", "list"].includes(action))
          params.spaceId = await ctx.space();
        if (["get", "delivery"].includes(action)) params.jobId = target;
        if (
          ["get", "delivery", "create", "format-interest"].includes(action) &&
          !target
        )
          throw usage(t("缺少目标参数"));
        if (action === "list" && options.cursor) params.cursor = options.cursor;
        if (action === "format-interest")
          Object.assign(params, {
            event: "unsupported_format_selected",
            extension: target,
          });
        const write = [
          "create",
          "batch",
          "delivery",
          "format-interest",
        ].includes(action);
        if (write) {
          const preview = await ctx.confirm(
            method,
            { toolId, target },
            action === "create" || action === "batch",
          );
          if (preview) return preview;
        }
        if (!["create", "batch", "get", "delivery"].includes(action))
          return api(method, params as Params<typeof method>);
        const scope = createHash("sha256")
          .update(
            JSON.stringify([
              await ctx.apiUrl(),
              await ctx.taskCredentialScope(),
            ]),
          )
          .digest("hex");
        const path = join(ctx.stateDir, "tool-jobs", scope + ".json");
        const { mkdir } = await import("node:fs/promises");
        await mkdir(join(ctx.stateDir, "tool-jobs"), {
          recursive: true,
          mode: 0o700,
        });
        const release = await lockfile.lock(path, {
          realpath: false,
          retries: 10,
        });
        try {
          const state =
            (await readJson<Record<string, { token: string; key: string }>>(
              path,
            )) || {};
          const key = options.idempotencyKey || randomUUID();
          const entry =
            state[["create", "batch"].includes(action) ? key : target];
          const token =
            process.env.DECKFLOW_JOB_TOKEN ||
            entry?.token ||
            (action === "create" || action === "batch"
              ? randomBytes(32).toString("base64url")
              : "");
          if (!token)
            throw usage(
              "Missing task token. Set DECKFLOW_JOB_TOKEN to the original token.",
            );
          registerSecret(token);
          const headers = { "Job-Access-Token": token, "Idempotency-Key": key };
          let files: { file: Blob; filename: string }[] | undefined;
          if (action === "create" || action === "batch") {
            state[key] = { token, key };
            await saveJson(path, state);
            const jobs =
              action === "batch"
                ? (input.jobs as { file: string; params?: unknown }[])
                : [{ file: target, params: input.params }];
            if (!Array.isArray(jobs) || !jobs.length)
              throw usage("Expected jobs with local file paths");
            files = await Promise.all(
              jobs.map(async (job) => ({
                file: new Blob([await readFile(ctx.path(job.file!))]),
                filename: job.file!.split("/").at(-1)!,
              })),
            );
            const payload = (job: { params?: unknown }) => ({
              input_mode: "upload_files",
              inputs: { source: [0] },
              params: job.params || {},
            });
            if (action === "batch")
              params.jobs = jobs.map((job) => ({
                payload: payload(job),
                file_count: 1,
              }));
            else Object.assign(params, payload(jobs[0]));
          }
          const result = await api(
            method,
            params as Params<typeof method>,
            undefined,
            headers,
            files,
          ).catch((error: unknown) => {
            if (error instanceof Error)
              Object.assign(error, { operation: { idempotency_key: key } });
            throw error;
          });
          if (action === "create" || action === "batch") {
            const data = (
              result as { data: { job_id?: string; job_ids?: string[] } }
            ).data;
            for (const id of data.job_ids || [data.job_id!])
              state[id] = { token, key };
            await saveJson(path, state);
          }
          return result;
        } finally {
          await release();
        }
      },
    );
  }
}
