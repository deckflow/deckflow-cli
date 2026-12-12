import { t } from "./i18n.mjs";
import { documentFile, shareCommand, shareDocument } from "./sharing.js";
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
  const add = (
    parent: Command,
    syntax: string,
    description: string,
    run: Run,
  ) => {
    const command = parent.command(syntax).description(description);
    const action = syntax.split(" ")[0];
    const fields: Record<string, string> = {
      input: "--input <json-file|->",
      title: "--title <text>",
      type: "--type <type>",
      file: "--file <file>",
      cursor: "--cursor <cursor>",
      idempotencyKey: "--idempotency-key <key>",
    };
    let options: string[] = [];
    if (parent.name() === "item") {
      if (["add", "update", "reorder"].includes(action)) options = ["input"];
      if (["add", "update"].includes(action)) options.push("title");
      if (action === "add") options.push("type", "file");
    }
    if (parent.name() === "app") {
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
  register(shareCommand(root), shareDocument);
  const page = root.commands.find((command) => command.name() === "page")!;
  for (const action of ["add", "remove"]) {
    const cmd = page
      .command(action + " <page> <doc>")
      .description(
        action === "add" ? t("添加文档到分享页") : t("从分享页移除文档"),
      );
    register(cmd, async (ctx, [id, doc]) => {
      const api = await ctx.client();
      const spaceId = await ctx.space();
      const fileId = (await documentFile(ctx, doc)).id;
      const detail = await api("sharePage.detail", { spaceId, id });
      const params = { spaceId, id, rowVersion: detail.page.rowVersion };
      if (action === "add")
        return invoke(
          ctx,
          "sharePage.addItem",
          { ...params, type: "document", fileId },
          true,
        );
      const matches = detail.items.filter(
        (row) => row.type === "document" && row.fileId === fileId,
      );
      if (matches.length !== 1)
        throw usage(t("无法唯一定位页面文档，请用 page item list 核对条目"));
      return invoke(
        ctx,
        "sharePage.removeItem",
        { ...params, itemId: matches[0].id },
        true,
      );
    });
  }
  add(page, "delete <page>", t("删除分享页"), async (ctx, [id]) => {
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
  const item = page.command("item").description(t("管理页面文档和分区"));
  const items = {
    list: t("列出页面条目"),
    get: t("查看单个条目"),
    add: t("新增文档或分区"),
    update: t("编辑条目标题或策略"),
    remove: t("按条目 ID 移除文档或分区"),
    reorder: t("按完整的 itemIds 数组排序"),
  };
  for (const [action, description] of Object.entries(items)) {
    add(
      item,
      `${action} <page>${["get", "update", "remove"].includes(action) ? " <item-id>" : ""}`,
      description,
      async (ctx, [id, itemId], options) => {
        const spaceId = await ctx.space();
        const detail = await (
          await ctx.client()
        )("sharePage.detail", { spaceId, id });
        if (action === "list") return detail.items;
        if (action === "get") {
          const found = detail.items.find((row) => row.id === itemId);
          if (!found) throw usage(t("未找到页面条目"));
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
                fileId: (await documentFile(ctx, options.file)).id,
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
  const app = root.command("app").description(t("管理应用任务"));
  const actions = {
    "capabilities <app-id>": t("查看应用能力"),
    "create <app-id> <file>": t("用本地文件创建任务"),
    "batch <app-id>": t("从 JSON 批量提交应用任务"),
    "list <app-id>": t("列出应用任务"),
    "get <app-id> <job-id>": t("查看应用任务"),
    "delivery <app-id> <job-id>": t("领取应用任务结果"),
    "format-interest <app-id> <extension>": t("提交文件格式需求"),
  };
  for (const [syntax, description] of Object.entries(actions)) {
    const action = syntax.split(" ")[0];
    add(app, syntax, description, async (ctx, [toolId, target], options) => {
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
      const write = ["create", "batch", "delivery", "format-interest"].includes(
        action,
      );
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
          JSON.stringify([await ctx.apiUrl(), await ctx.taskCredentialScope()]),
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
        if (!token) throw usage(t("请使用原任务令牌设置 DECKFLOW_JOB_TOKEN"));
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
            throw usage(t("jobs 必须包含本地文件路径"));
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
    });
  }
}
