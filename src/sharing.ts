import type { Command } from "commander";
import { randomUUID } from "node:crypto";
import { createInterface } from "node:readline/promises";
import { CliError, type Context, usage } from "./core.js";
import { file } from "./runtime.js";
import { t } from "./i18n.mjs";

const migrated = new Map([
  ["list", "ls"],
  ["get", "info"],
  ["create", "create"],
  ["update", "edit"],
  ["revoke", "unpublish"],
  ["delete", "delete"],
  ["open", "open"],
  ["item", "item"],
]);

// Run before parsing: old flags/extra arguments must not hide migration advice.
export function checkMigration(command: string, action?: string) {
  if (command === "tool") throw usage(t("tool 已移除，请使用 deckflow app。"));
  if (command === "temp-link")
    throw usage(
      t(
        "temp-link 已移除。请用 deckflow share <doc> 创建链接。单条管理请使用 Web，--off 会关闭该文档的所有临时链接。",
      ),
    );
  const replacement = action && migrated.get(action);
  if (command === "share" && replacement)
    throw usage(
      t(
        "share {0} 已移至 deckflow page {1}。若要分享同名文档，请使用 id:{0}。",
        [action, replacement],
      ),
    );
}

export function documentFile(ctx: Context, value: string) {
  return file(
    ctx,
    value.startsWith("/") || value.startsWith("id:") ? value : "id:" + value,
  );
}

export function shareCommand(root: Command) {
  return root
    .command("share <doc>")
    .description(t("通过临时链接分享文档"))
    .option("--ttl <3h|24h|48h>", t("链接有效期，默认 24h"))
    .option("--label <text>", t("内部备注，不用于授权"))
    .option("--download", t("允许下载原文件"))
    .option("--feedback", t("允许对查看的版本提交反馈"))
    .option("--off", t("关闭此文档由 Web 和 CLI 创建的全部有效临时链接"))
    .addHelpText(
      "after",
      () =>
        "\n" +
        t(
          "每次创建独立链接，自动过期。打开时显示当前有效版本，最多允许 3 个浏览器身份。--off 保留已有反馈，不影响分享页、专辑和工作区成员。",
        ),
    );
}

export async function shareDocument(
  ctx: Context,
  [doc]: string[],
  options: Record<string, unknown>,
) {
  checkMigration("share", doc);
  const { ttl, label, download, feedback, off } = options;
  if (off && [ttl, label, download, feedback].some((v) => v !== undefined))
    throw usage(
      t("--off 不能与 --ttl、--label、--download 或 --feedback 同时使用"),
    );
  if (ttl !== undefined && ttl !== "3h" && ttl !== "24h" && ttl !== "48h")
    throw usage(t("--ttl 仅支持 3h、24h 或 48h"));
  if (typeof label === "string" && Array.from(label).length > 64)
    throw usage(t("内部备注不得超过 64 个字符"));
  const hours = ttl === "3h" ? 3 : ttl === "48h" ? 48 : 24;
  const { id: fileId } = await documentFile(ctx, doc);
  const spaceId = await ctx.space();
  const api = await ctx.client();
  if (ctx.opts.dryRun)
    return {
      dryRun: true,
      operation: off ? "temporaryLink.disable" : "temporaryLink.create",
      doc_id: fileId,
      ...(off
        ? {}
        : {
            ttl: hours,
            label: label ?? null,
            allow_download: !!download,
            allow_feedback: !!feedback,
          }),
    };
  if (off) {
    const { deletedCount } = await api("temporaryLink.disable", {
      spaceId,
      fileId,
    });
    if (!Number.isSafeInteger(deletedCount) || deletedCount < 0)
      throw new CliError(
        "INVALID_RESPONSE",
        t("服务端未返回有效的关闭数量"),
        9,
      );
    return ctx.opts.json
      ? { doc_id: fileId, deleted_count: deletedCount }
      : { text: t("已关闭临时链接。") + "\n" };
  }
  const link = await api("temporaryLink.create", {
    spaceId,
    fileId,
    ttl: hours,
    label: typeof label === "string" ? label : undefined,
    allowDownload: !!download,
    allowFeedback: !!feedback,
    idempotencyKey: randomUUID(),
  }).catch((error: unknown) => {
    // Another CLI invocation would generate a fresh idempotency key.
    if (error instanceof Error)
      Object.assign(error, { operation: { retryable: false } });
    throw error;
  });
  if (typeof link.url !== "string" || !/^https?:\/\/\S+$/i.test(link.url))
    throw new CliError("INVALID_RESPONSE", t("服务端未返回有效的分享链接"), 9);
  return {
    id: link.id,
    doc_id: fileId,
    url: link.url,
    expires_at: link.expiresAt,
    label: link.label ?? null,
    allow_download: link.allowDownload,
    allow_feedback: link.allowFeedback,
  };
}

export async function promptPage(page: { title: string; description: string }) {
  const rl = createInterface({ input: process.stdin, output: process.stderr });
  const abort = new AbortController();
  rl.once("SIGINT", () => abort.abort());
  rl.once("close", () => abort.abort());
  const changes: Record<string, string> = {};
  try {
    for (const key of ["title", "description"] as const) {
      const current = page[key] ?? "";
      const prompt = key === "title" ? t("标题") : t("描述");
      const value = await rl.question(
        t("{0} [{1}]（回车保留） ", [prompt, JSON.stringify(current)]),
        { signal: abort.signal },
      );
      if (value.trim() && value !== current) changes[key] = value;
    }
    return changes;
  } catch (err) {
    if (abort.signal.aborted) throw new CliError("CANCELLED", t("已取消"), 2);
    throw err;
  } finally {
    rl.close();
  }
}
