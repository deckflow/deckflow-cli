# Command reference

[中文](commands.md) | **English**

All commands support `--json`; consult each command's `--help`. Remote objects accept absolute workspace paths or `id:<id>`. Local paths apply only to put/get. Relative remote paths are unsupported.

Use `--lang en|zh|auto`, `DECKFLOW_LANG`, or `config set lang en|zh|auto` to select a language. These sources take precedence in that order; `auto` selects the system language. See [language configuration](../README.md#language).

| Command           | Behavior                                                                                                         |
| ----------------- | ---------------------------------------------------------------------------------------------------------------- |
| auth              | Browser callback login; --mode apikey/token, --no-browser, --token-stdin; status/logout                          |
| config            | list/get/set; apiUrl, webUrl, space and lang                                                                     |
| ls / info         | Mixed listings, recursion, metadata and opaque revision identifiers                                              |
| mkdir             | Create directory; --parents creates ancestors                                                                    |
| new               | Empty text, --content text or --from-stdin bytes; explicit MIME currently accepts only text/plain                |
| put / get         | Raw upload/download; --force overwrites; remote overwrite appends a revision of the same type and retains the ID |
| cp                | Files and recursive directories; existing destinations cannot be overwritten                                     |
| mv                | Rename in place or move with the same name; simultaneous move and rename is unsupported                          |
| rm                | Soft deletion unavailable; --permanent --yes submits a real deletion job                                         |
| cat               | Existing UTF-8 original content only; no automatic extraction or AI interpretation                               |
| view              | Existing selected-revision previews; artifact retrieval descriptors; --url prints only the viewer link           |
| find              | Metadata name glob, type and creation date filters                                                               |
| grep / seek / ask | RE2 content matching, semantic retrieval and grounded answers                                                    |
| search            | Lexical/hybrid endpoints unavailable; NOT_IMPLEMENTED                                                            |
| ws                | ls/info/use, usage/quota/balance/members, invite/remove/role, edit --name                                        |
| ops               | capabilities, convert --to pdf, render --to webp; --output creates managed files                                 |
| jobs              | status/result accept portable dfj1 handles; ls/cancel unsupported                                                |
| version           | ls and restore --to REVISION_ID; restoring creates a new revision                                                |
| pptx / docx       | capabilities; structural info unimplemented                                                                      |

`ws new/rm/stats`, workspace descriptions, answer sessions and whole-file extract/resize/crop/trim/transcribe/thumbnail are strict placeholders. Public roles are manager and teammate. Member management uses user IDs; email resolution is unsupported.

```sh
deckflow ls / --ws WORKSPACE_ID --json
deckflow mkdir /Reports --parents
deckflow put ./report.pdf /Reports/report.pdf
deckflow get /Reports/report.pdf ./downloaded.pdf
deckflow view /Reports/report.pdf --json
deckflow ops convert /Reports/report.docx --to pdf --output /Reports/export.pdf --yes
```

Listings default to 50 entries; `--limit` accepts 1–100. Continue with `--cursor`. Cursors are bound to scope and filters. Offset adaptation does not provide snapshot consistency; large directory traversals read all accessible metadata.

Plain and JSON `ls` entries retain only id, name, kind, path and available format and updatedAt fields. Recursive output uses the same fields. Use `info` for full metadata; object output (including `mkdir`, `mv`, `find` and directory copy previews) does not expose the internal `version` token. `rowVersion` is retained in full metadata for backend concurrency control.

`--if-version` accepts an object version token; stale revisions are not silently refreshed. `--dry-run` submits no jobs or resource writes. Permanent deletion and restoration require `--yes` or interactive confirmation. `--timeout` is positive integer seconds, default 30. `--wait-timeout` accepts a duration such as 10m, default 10m.

Retrieve previews and artifacts using returned SDK method/params or artifact IDs. Server authorization still applies; no public share is created. Processing produces backend artifacts by default. Persisting multiple render outputs requires an existing output directory; existing paths always conflict.

API key compatibility for `ws members` and `ws usage/quota/balance` depends on the server allowlist. Inspect `error.details.server_reason` for HTTP 403 to distinguish unsupported credential types from insufficient permissions. See [authentication](auth-and-workspaces.en.md#api-key-compatibility).

## Historical revisions

`get`, `cat` and `view` accept `--revision <id>` with either an absolute remote path or `id:<id>`. Omitting it reads the current revision.

```sh
deckflow version ls /report.pdf --json
deckflow get /report.pdf ./report-old.pdf --revision REVISION_ID --json
deckflow cat id:FILE_ID --revision REVISION_ID --json
deckflow view /report.pdf --revision REVISION_ID --json
```

Downloads return `revisionId` and download audit/request IDs. Text and preview results return `revision`; preview retrieval parameters reference that revision. Downloads retain the existing authorization, billing and audit flow. Foreign, expired and inaccessible revisions return the standard error envelope and HTTP status without falling back to current content. A mismatched content response returns `REVISION_MISMATCH`. Historical `view --url` returns `UNSUPPORTED_OPERATION`; artifact descriptions provide access to existing previews without scheduling conversions.

## Configuration and connectivity diagnostics

```sh
deckflow doctor --json
deckflow doctor --ws WORKSPACE_ID --timeout 5 --json
```

The report is in the standard success envelope's `data`. Here `ok: true` means diagnostics completed; inspect `data.healthy` for health. `schema_version` is 1. `exit_code` is 0 for healthy results (possibly with warnings), or 1 for failed/skipped checks. Argument errors retain exit code 2.

Stable check IDs are `config`, `api_url`, `credentials`, `identity_api`, `workspaces_api`, `workspace` and `workspace_api`. Each includes `id`, `status` (`pass/fail/warning/skipped`) and a machine-readable `code`. Failed/skipped checks include `suggestion`; HTTP failures include `http_status`. `source` identifies configuration/credential precedence without exposing stored values.

If identity returns 401/403/404 while workspace listing succeeds, the identity check becomes an `IDENTITY_ROUTE_RESTRICTED` warning. Unsupported routes report `NOT_IMPLEMENTED`. Endpoint, authentication, permission, workspace and backend failures have distinct codes. Remote checks with unmet dependencies report `DEPENDENCY_FAILED`. Probes only call read APIs, never change configuration, create authentication files or request download grants, and omit tokens, signed URLs and server error bodies.

For `ops convert/render`, `--pages` and `--idempotency-key` remain accepted for compatibility but are unsupported and return `UNSUPPORTED_OPERATION`. Both `supports_page_range` and `supports_idempotency_key` are false in `ops capabilities`. `view --page` selects an existing preview; `ops render` processes the whole file.

## Share, temporary links and tools

`share list/get/create/update/revoke/delete/open` manage share pages. `share item list/get/add/update/remove/reorder` manage documents and sections. Writes require confirmation or `--yes`; `--dry-run` previews changes. Item reorder accepts `--input` JSON containing the complete ordered `itemIds` array. Item operations use the current page rowVersion and report concurrent edits.

`temp-link create/list/get/update/delete <file> [link-id]` accepts a workspace path or `id:<id>`. Updates accept `--label`, `--allow-download true|false`, `--allow-feedback true|false`, and `--ttl 3|24|48`. An explicit ttl resets expiry from the update time. Omitted ttl preserves expiry. Expired links cannot be renewed. Creation and updates accept `--idempotency-key` for replay.

`tool capabilities/create/batch/list/get/delivery/format-interest <tool-id>` exposes all seven service operations. Create takes a local file. Batch takes `--input` JSON with a `jobs` array of `{ "file": "local-path", "params": {} }`. Get and delivery take a job ID. List accepts `--cursor`. Format-interest takes an extension such as `.xyz` and sends feedback only when explicitly invoked.

Task credentials are stored locally with private permissions. Use the same `DECKFLOW_JOB_TOKEN` when submitting and accessing a task from another machine, together with the original account. Create, batch and delivery accept `--idempotency-key`; repeat uncertain requests with the same key and unchanged inputs. Delivery returns expiring download URLs and remaining delivery count. Ordinary output and JSON never include task tokens.
