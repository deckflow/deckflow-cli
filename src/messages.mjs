export default {
  列出页面条目: "List page items",
  查看单个条目: "Show one page item",
  新增文档或分区: "Add a document or section",
  编辑条目标题或策略: "Edit the item title or policy",
  "按条目 ID 移除文档或分区": "Remove a document or section by item ID",
  "按完整的 itemIds 数组排序": "Reorder items using the full itemIds array",
  查看应用能力: "Show app capabilities",
  用本地文件创建任务: "Start a job with a local file",
  "从 JSON 批量提交应用任务": "Submit app jobs from JSON",
  列出应用任务: "List app jobs",
  查看应用任务: "Inspect an app job",
  领取应用任务结果: "Retrieve job results",
  提交文件格式需求: "Request support for a file extension",
  "请使用原任务令牌设置 DECKFLOW_JOB_TOKEN":
    "Missing task token. Set DECKFLOW_JOB_TOKEN to the original token.",
  "jobs 必须包含本地文件路径": "Expected jobs with local file paths",
  "内部备注不得超过 64 个字符":
    "Private labels can contain at most 64 characters",
  服务端未返回有效的关闭数量: "The server did not return a valid link count",
  "未指定编辑参数时在终端编辑标题和描述。":
    "Omit edit options to edit the title and description interactively.",
  描述: "Description",
  "tool 已移除，请使用 deckflow app。": "tool was removed. Use deckflow app.",
  "temp-link 已移除。请用 deckflow share <doc> 创建链接。单条管理请使用 Web，--off 会关闭该文档的所有临时链接。":
    "temp-link was removed. Create links with deckflow share <doc>. Manage individual links on the web. --off disables ALL temporary links for this document.",
  "share {0} 已移至 deckflow page {1}。若要分享同名文档，请使用 id:{0}。":
    "share {0} moved to deckflow page {1}. To share a document with that ID, use id:{0}.",
  通过临时链接分享文档: "Share a document using a temporary link",
  "链接有效期，默认 24h": "Link lifetime (default: 24h)",
  "内部备注，不用于授权": "Private label, does not grant access",
  允许下载原文件: "Allow original file downloads",
  允许对查看的版本提交反馈: "Allow feedback on the viewed revision",
  "关闭此文档由 Web 和 CLI 创建的全部有效临时链接":
    "Disable ALL active temporary links for this document, including web and CLI links",
  "每次创建独立链接，自动过期。打开时显示当前有效版本，最多允许 3 个浏览器身份。--off 保留已有反馈，不影响分享页、专辑和工作区成员。":
    "Each invocation creates a new link that expires automatically. Links open the active revision and allow up to 3 browser identities. --off preserves existing feedback, pages, albums and workspace membership.",
  "--off 不能与 --ttl、--label、--download 或 --feedback 同时使用":
    "--off cannot be combined with --ttl, --label, --download or --feedback",
  "--ttl 仅支持 3h、24h 或 48h": "--ttl must be 3h, 24h or 48h",
  "已关闭临时链接。": "Temporary links disabled.",
  服务端未返回有效的分享链接: "The server did not return a valid share URL",
  标题: "Title",
  "{0} [{1}]（回车保留） ": "{0} [{1}] (Enter to keep) ",
  管理页面文档和分区: "Manage page documents and sections",
  管理应用任务: "Manage app jobs",
  删除分享页: "Delete share page",
  添加文档到分享页: "Add a document to a page",
  从分享页移除文档: "Remove a document from a page",
  "无法唯一定位页面文档，请用 page item list 核对条目":
    "Expected exactly one matching document. Check page item list.",
  未找到页面条目: "Page item not found",
  创建分享页草稿并可选添加文档:
    "Create a draft page and optionally add documents",
  "presentation 必须是 JSON 对象": "presentation must be a JSON object",
  "请用 page publish 或 page unpublish 修改发布状态":
    "Use page publish or page unpublish to change publication status",
  发布分享页: "Publish a page",
  取消发布分享页: "Unpublish a page",
  创建专辑草稿: "Create a draft album",
  "工作区目录绝对路径或 id:<id>":
    "Absolute workspace directory path or id:<id>",
  发布专辑: "Publish an album",
  取消发布专辑: "Unpublish an album",
  订阅专辑: "Subscribe to an album",
  取消订阅专辑: "Unsubscribe from an album",
  "文档 ID 列表，逗号分隔": "Comma-separated document IDs",
  "工作区文档路径或 ID": "Workspace document path or ID",
  下一页游标: "Cursor for the next page",
  "此操作需要更新的服务端和 SDK，当前不可用。":
    "Unavailable with the current server and SDK.",
  "管理分享、临时链接和工具任务":
    "Manage shares, temporary links and tool tasks",
  缺少目标参数: "Missing target argument",
  当前不支持处理任务的调用方幂等键:
    "Currently unsupported: caller-supplied processing idempotency keys",
  "当前不支持：处理任务始终处理整份文件":
    "Currently unsupported: processing always handles the whole file",
  "无效版本 ID": "Invalid revision ID",
  诊断配置与连接: "Diagnose configuration and connectivity",
  读取指定历史版本: "Read a specific historical revision",
  内容版本不匹配: "Content revision does not match",
  "历史版本的 Web 深链接": "Web deep links to historical revisions",
  "先修复配置、地址或凭据检查":
    "Fix configuration, endpoint or credential checks first",
  "检查本地凭据文件的 JSON 格式和读取权限":
    "Check the local credentials file JSON format and read permissions",
  "配置正确的 HTTP(S) API 基础地址": "Configure a valid HTTP(S) API base URL",
  "设置 DECKFLOW_TOKEN 或重新登录，并检查客户端标识文件":
    "Set DECKFLOW_TOKEN or log in again, and check the client UUID file",
  "重新登录或检查 API Key 是否允许身份接口":
    "Log in again or check API key access to the identity route",
  "检查 API 地址、网络以及凭据的空间列表权限":
    "Check the API URL, network and workspace list permissions",
  "用 ws use <id> 设置空间，或指定 --ws / DECKFLOW_WORKSPACE":
    "Select a workspace with ws use <id>, --ws or DECKFLOW_WORKSPACE",
  确认选定空间存在且当前凭据拥有访问权限:
    "Verify the selected workspace exists and the credential has access",
  "DECKFLOW_TOKEN 当前生效；请清除该环境变量后再登录。本地凭据未修改。":
    "DECKFLOW_TOKEN is active; unset it before logging in. Local credentials have not been changed.",
  "警告：--mode 已弃用。浏览器登录将签发独立的 CLI Token，30 天有效，授权工作空间读写。请使用 --with-token 导入已有凭据。\n":
    "Warning: --mode is deprecated. Browser login now issues an independent 30-day workspace read/write CLI token, not a shared browser session. Use --with-token to import an existing credential.\n",
  "不再支持 --mode apikey；请使用 --with-token 导入 API Key":
    "--mode apikey is no longer supported; import an API key with --with-token",
  "已弃用：token 显示警告，apikey 拒绝执行；请使用 --with-token 导入":
    "Deprecated: token warns; apikey is rejected. Use --with-token for imports",
  "从标准输入导入 API Key 或 Token":
    "Import an API key or token from standard input",
  "列出本地保存的账号，隐藏凭据值":
    "List locally saved accounts without credential values",
  "切换当前 API 实例的活动账号":
    "Switch the active account for this API instance",
  "DECKFLOW_TOKEN 当前生效；请清除该环境变量后再切换账号。本地凭据未修改。":
    "DECKFLOW_TOKEN is active; unset it before switching accounts. Local credentials have not been changed.",
  "请通过 --user 指定账号 ID，可用 auth accounts 查看":
    "Specify --user with an account ID from auth accounts",
  "账号 ID 或唯一名称": "Account ID or unique name",
  "请清除 DECKFLOW_TOKEN 环境变量后再撤销本地凭据":
    "Unset DECKFLOW_TOKEN before revoking a local credential",
  没有活动的本地凭据: "No active local credential",
  "请在 WebUI 的 API Key 设置中撤销密钥":
    "Revoke API keys in the WebUI API key settings",
  "先撤销活动 Token，再移除本地凭据":
    "Revoke the active token before removing it locally",
  账号配置无效: "Invalid account configuration",
  活动账号配置无效: "Invalid active account configuration",
  账号配置中缺少活动账号:
    "Active account is missing from account configuration",
  "账号不存在或名称不唯一；请用 auth accounts 查看账号 ID":
    "Account not found or ambiguous; use auth accounts to list account IDs",
  "当前服务端使用共享浏览器会话 Token；请升级 DeckBase 以支持 CLI 专用授权。":
    "This server shares browser session tokens. Upgrade DeckBase to support dedicated CLI authorization.",
  "认证已过期、被撤销或无效；请运行 deckflow auth login 重新认证。":
    "Authentication expired, revoked or invalid. Run deckflow auth login to authenticate again.",
  "账号序号：": "Account number:",
  "--mode 不能与 --with-token 或 --token-stdin 同时使用":
    "--mode cannot be combined with --with-token or --token-stdin",
  "请通过 --with-token 从标准输入提供有效 Token 或 API Key":
    "Provide a valid token or API key on standard input with --with-token",

  "DeckBase 云端文件命令行客户端": "DeckBase cloud file command line client",
  管理本地配置: "Manage local configuration",
  列出用户配置: "List user configuration",
  读取配置: "Read configuration",
  保存配置: "Save configuration",
  "管理 DeckBase 身份": "Manage DeckBase authentication",
  "通过浏览器授权登录，或导入 API Key / Token":
    "Authorize in a browser or import an API key / token",
  验证当前身份: "Verify current identity",
  清除本地凭据: "Remove local credentials",
  "显示身份、地址和工作空间": "Show identity, endpoints and workspace",
  "可选：覆盖默认工作空间；使用 ws ls 获取 ID":
    "Override the default workspace; use ws ls to obtain an ID",
  减少状态输出: "Reduce status output",
  "输出 JSON": "Output JSON",
  禁用隐式交互: "Disable implicit interaction",
  确认此操作: "Confirm this operation",
  只预检: "Preview without making changes",
  请求超时秒数: "Request timeout in seconds",
  异步任务等待时限: "Asynchronous task wait timeout",
  "向 stderr 输出诊断": "Write diagnostics to stderr",
  "每页条数，1–100": "Items per page, 1–100",
  每页条数: "Items per page",
  分页偏移: "Pagination offset",
  继续游标: "Continuation cursor",
  "从文件或标准输入读取 JSON": "Read JSON from a file or standard input",
  "缺少 {0}": "Missing {0}",
  "支持的配置项（键名区分大小写）：":
    "Supported configuration keys (case-sensitive):",
  "URL 必须是完整的 HTTP(S) 地址，不可包含用户名、密码、查询参数或片段。":
    "URLs must be absolute HTTP(S) addresses without credentials, query parameters or fragments.",
  "空间 ID 可从 deckflow ws ls 获取，保存时会验证当前凭据的访问权限。":
    "Obtain workspace IDs with deckflow ws ls. Access is verified before saving.",
  "示例：": "Examples:",
  "DeckBase API 的基础地址，用于 CLI 发起 API 请求。":
    "DeckBase API base URL for CLI requests.",
  "DeckBase 网页的基础地址，用于生成 deckflow view 的资源链接。":
    "DeckBase web base URL for resource links.",
  "用户级默认工作空间。": "User-level default workspace.",
  "语言：en、zh 或 auto。": "Language: en, zh or auto.",
  "语言必须是 en、zh 或 auto": "Language must be en, zh or auto",
  "API 地址": "API URL",
  "Web 地址": "Web URL",
  "配置项必须是 {0}": "Configuration key must be one of {0}",
  "{0} 必须是完整 URL": "{0} must be an absolute URL",
  "{0} 必须是无凭据、查询和片段的 HTTP(S) URL":
    "{0} must be an HTTP(S) URL without credentials, query or fragment",
  "无法读取 JSON 配置或操作状态":
    "Cannot read JSON configuration or operation state",
  "凭据配置必须是字符串字段组成的 JSON 对象":
    "Credentials must be a JSON object with string values",
  "--input 需要一个 JSON 对象": "--input requires a JSON object",
  "输入超过 1 MiB": "Input exceeds 1 MiB",
  "请使用 --token-stdin 或 DECKFLOW_TOKEN":
    "Use --token-stdin or DECKFLOW_TOKEN",
  已取消: "Cancelled",
  "时长应为正数和单位，例如 30s 或 10m":
    "Duration must be positive with a unit, such as 30s or 10m",
  "整数范围为 {0}–{1}": "Integer must be between {0} and {1}",
  "客户端标识文件 ~/.deckflow/auth-uuid 不是有效的 UUID v4":
    "Client identity file ~/.deckflow/auth-uuid is not a valid UUID v4",
  "--ws 不能为空，请用 ws ls 获取工作空间 ID":
    "--ws cannot be empty; use ws ls to obtain a workspace ID",
  "请用 ws use <id> 绑定工作空间，或指定 --ws":
    "Set a workspace with ws use <id> or specify --ws",
  "请配置 DECKFLOW_API_URL 或 config set apiUrl":
    "Set DECKFLOW_API_URL or use config set apiUrl",
  "请配置 DECKFLOW_WEB_URL 或 config set webUrl":
    "Set DECKFLOW_WEB_URL or use config set webUrl",
  请先登录: "Log in first",
  "请先 auth login 或设置 DECKFLOW_TOKEN":
    "Run auth login or set DECKFLOW_TOKEN first",
  "API 地址返回重定向，请更新配置中的 API 基础地址":
    "API endpoint redirected; update the configured API base URL",
  "API 地址返回重定向，请更新 API 基础地址":
    "API endpoint redirected; update the API base URL",
  "API 暂态网络故障": "Transient API network failure",
  "此操作需要 --yes 或 --dry-run": "This operation requires --yes or --dry-run",
  "，费用未知": ", cost unknown",
  "{0} {1}{2}。继续？[y/N] ": "{0} {1}{2}. Continue? [y/N] ",
  "未知 DeckBase SDK 方法": "Unknown DeckBase SDK method",
  "{0}：当前后端不支持": "{0}: not supported by the current backend",
  "--timeout 必须为正整数秒": "--timeout must be a positive integer in seconds",
  搜索索引模型配置不匹配: "Search index model configuration mismatch",
  "DeckBase 拒绝了请求参数": "DeckBase rejected the request parameters",
  "DeckBase 认证失败": "DeckBase authentication failed",
  "DeckBase 拒绝访问": "DeckBase denied access",
  资源不存在或不可访问: "Resource does not exist or is inaccessible",
  "资源状态冲突，请重新读取":
    "Resource state conflict; read the resource again",
  "DeckBase 额度或计费限制": "DeckBase quota or billing restriction",
  "DeckBase 请求过于频繁": "DeckBase rate limit exceeded",
  "DeckBase 请求失败": "DeckBase request failed",
  网络请求失败或等待超时: "Network request failed or timed out",
  目标已存在: "Destination already exists",
  无法访问本地文件或目录: "Cannot access local file or directory",
  "CLI 操作失败": "CLI operation failed",
  批量操作部分成功: "Batch operation partially succeeded",
  批量操作失败: "Batch operation failed",
  "{0} 需要子命令；使用 {1} --help 查看可用命令":
    "{0} requires a subcommand; use {1} --help to see available commands",
  "--mode 必须是 apikey 或 token": "--mode must be apikey or token",
  "浏览器授权需要 HTTPS 地址（localhost 除外）":
    "Browser authorization requires HTTPS (except localhost)",
  无法启动本地授权回调服务:
    "Cannot start the local authorization callback server",
  服务端返回了无效的授权请求:
    "Server returned an invalid authorization request",
  "授权链接必须属于配置的 Web 地址":
    "Authorization link must belong to the configured web origin",
  "请在浏览器中授权：{0}\n核对授权码：{1}\n":
    "Authorize in your browser: {0}\nVerify this code: {1}\n",
  "授权尚未完成，请重新登录": "Authorization is incomplete; log in again",
  用户拒绝了授权: "User denied authorization",
  授权已取消: "Authorization cancelled",
  "授权已过期，请重新登录": "Authorization expired; log in again",
  服务端返回了无效的授权凭据:
    "Server returned invalid authorization credentials",
  "无法保存登录凭据，请检查本地配置目录权限":
    "Cannot save credentials; check local configuration directory permissions",
  "授权等待超时，请重新登录": "Authorization timed out; log in again",
  "浏览器授权失败，请检查服务地址和网络后重试":
    "Browser authorization failed; check endpoints and network, then retry",
  "--mode 不能与 --token-stdin 同时使用":
    "--mode cannot be combined with --token-stdin",
  "请提供有效 Token，使用 --token-stdin 或 DECKFLOW_TOKEN":
    "Provide a valid token using --token-stdin or DECKFLOW_TOKEN",
  "浏览器授权模式：apikey（默认）或 token；不指定时可在网页切换":
    "Browser authorization mode: apikey (default) or token; omit to choose on the web",
  "只显示授权链接，不自动打开浏览器":
    "Show the authorization link without opening a browser",
  "从标准输入读入 API Key 或 Token":
    "Read an API key or token from standard input",
  工作空间: "Workspaces",
  管理工作空间: "Manage workspaces",
  列出空间: "List workspaces",
  列出可访问的工作空间: "List accessible workspaces",
  查看工作空间: "Show workspace",
  创建工作空间: "Create workspace",
  保存默认工作空间: "Save default workspace",
  "区域 ID": "Region ID",
  列出文件与目录: "List files and directories",
  读取对象信息: "Read object information",
  "读取已有 UTF-8 文本": "Read existing UTF-8 text",
  创建目录: "Create directory",
  下载原始字节: "Download original bytes",
  上传原始字节: "Upload original bytes",
  创建受管文件: "Create managed file",
  移动或重命名: "Move or rename",
  复制文件与目录: "Copy files and directories",
  永久删除或报告软删除缺失:
    "Permanently delete; report unsupported soft deletion",
  读取已有视觉预览: "Read existing visual previews",
  元数据查询: "Query metadata",
  查询已建立的内容索引: "Query indexed content",
  读取或管理工作空间: "Read or manage workspace",
  邀请成员: "Invite member",
  管理成员: "Manage members",
  整文件处理: "Whole-file processing",
  已实现的格式矩阵: "Supported format matrix",
  提交处理任务: "Submit processing job",
  处理任务: "Processing jobs",
  读取任务: "Read job",
  文件历史: "File history",
  列出历史版本: "List revision history",
  恢复为新版本: "Restore as a new revision",
  结构化文件能力: "Structured file capabilities",
  结构化能力: "Structured capabilities",
  当前后端未提供此能力: "The current backend does not provide this capability",
  "无效对象 ID": "Invalid object ID",
  "远端对象需要绝对路径或 id:<id>":
    "Remote objects require an absolute path or id:<id>",
  目录层级循环: "Directory hierarchy cycle",
  "对象不存在或 ID 有歧义": "Object does not exist or its ID is ambiguous",
  路径不存在或存在歧义: "Path does not exist or is ambiguous",
  路径经过文件: "Path traverses a file",
  目标不是目录: "Destination is not a directory",
  需要文件: "A file is required",
  目标目录不存在: "Destination directory does not exist",
  对象版本已变化: "Object revision has changed",
  "无效或范围不符的 cursor": "Invalid cursor or cursor scope mismatch",
  无效任务句柄: "Invalid job handle",
  "角色必须是 manager 或 teammate": "Role must be manager or teammate",
  "搜索模式必须是 lexical 或 hybrid": "Search mode must be lexical or hybrid",
  "--if-version 不能为空": "--if-version cannot be empty",
  "--idempotency-key 不能为空": "--idempotency-key cannot be empty",
  没有可读文本表示: "No readable text representation is available",
  文本读取失败: "Text read failed",
  下载内容与服务端校验值不一致:
    "Downloaded content does not match server integrity metadata",
  "内容不是 UTF-8 文本": "Content is not UTF-8 text",
  "文本超过单个 JSON 字符串的运行时大小限制；请使用普通文本输出或 get":
    "Text exceeds the runtime limit for a JSON string; use plain text output or get",
  创建需要绝对路径: "Creation requires an absolute path",
  "目录名须为 1–255 个有效字符":
    "Directory names must contain 1–255 valid characters",
  路径存在歧义: "Path is ambiguous",
  父级不是目录: "Parent is not a directory",
  目标存在: "Destination exists",
  父目录不存在: "Parent directory does not exist",
  "--resume 不能与 --if-version 或 --idempotency-key 合用":
    "--resume cannot be combined with --if-version or --idempotency-key",
  指定版本的目标已不存在:
    "Destination for the specified revision no longer exists",
  目录覆盖: "Directory overwrite",
  "--content 与 --from-stdin 互斥":
    "--content and --from-stdin are mutually exclusive",
  文件路径指向已有目录: "File path points to an existing directory",
  "创建时显式指定 MIME 类型；当前由服务端探测":
    "Explicit MIME type on creation; currently detected by the server",
  移动的调用方幂等键: "Caller-supplied idempotency keys for moving",
  不能移动根目录: "Cannot move the root directory",
  不能移动到自身后代: "Cannot move into a descendant",
  同时移动和改名: "Moving and renaming at the same time",
  "复制目录需要 --recursive": "Copying a directory requires --recursive",
  不能复制到自身或后代: "Cannot copy into itself or a descendant",
  父目录复制失败: "Parent directory copy failed",
  目录复制部分成功: "Directory copy partially succeeded",
  永久删除的调用方幂等键:
    "Caller-supplied idempotency keys for permanent deletion",
  禁止删除根目录: "Cannot delete the root directory",
  回收站软删除: "Soft deletion to trash",
  删除重放必须使用原对象及递归参数:
    "Deletion replay requires the original object and recursive setting",
  "目录非空，需要 --recursive":
    "Directory is not empty; --recursive is required",
  永久删除: "Permanently delete",
  "--page 与 --pages 互斥": "--page and --pages are mutually exclusive",
  "--url 不支持页面选择": "--url does not support page selection",
  没有当前版本预览: "No preview for the current revision",
  单图不支持页面选择: "Page selection is unavailable for a single image",
  单图不支持游标分页: "Cursor pagination is unavailable for a single image",
  视觉资源版本已变化: "Visual resource revision has changed",
  没有可用预览产物: "No preview artifacts are available",
  "页范围需要 N-M": "Page range must use N-M",
  无效页范围: "Invalid page range",
  页码超出范围: "Page number is out of range",
  预览版本已变化: "Preview revision has changed",
  "--type 需要 document、image、audio、video 或 MIME 类型":
    "--type requires document, image, audio, video or a MIME type",
  无效日期: "Invalid date",
  问答会话: "Question and answer sessions",
  语义搜索大小写控制: "Case sensitivity for semantic search",
  问答请求失败: "Answer request failed",
  "使用相同查询、范围和此 --idempotency-key 重试":
    "Retry with the same query, scope and this --idempotency-key",
  空间描述编辑: "Workspace description editing",
  "需要 --name": "--name is required",
  按邮箱解析成员: "Resolve members by email",
  处理产物覆盖: "Processing artifact overwrite",
  处理任务的调用方幂等键: "Caller-supplied idempotency keys for processing",
  "--output 不能为空": "--output cannot be empty",
  文件尚无可处理的版本: "File has no processable revision",
  不支持的输入格式: "Unsupported input format",
  输出目标存在: "Output destination exists",
  不支持的输出格式: "Unsupported output format",
  渲染页范围: "Render page range",
  处理任务失败: "Processing job failed",
  "等待期间输出目录已变化，请核实输出目标":
    "Output directory changed while waiting; verify the destination",
  等待期间输出父目录已变化: "Output parent directory changed while waiting",
  任务产物已不可用: "Job artifacts are no longer available",
  "等待超时，服务端任务未取消":
    "Wait timed out; the server job was not cancelled",
  任务不属于选定空间: "Job does not belong to the selected workspace",
  未知任务类型: "Unknown job type",
  任务已失败或取消: "Job failed or was cancelled",
  任务尚未成功完成: "Job has not completed successfully",
  "恢复时的完整对象版本条件；后端仅支持当前内容版本条件":
    "Full object revision condition on restore; backend supports only current content revision conditions",
  恢复文件版本: "Restore file revision",
  此幂等键已用于不同的版本恢复请求:
    "This idempotency key was used for a different revision restore request",
  "任务状态：{0}": "Job status: {0}",
  "远端目录不能包含 . 或 ..": "Remote directories cannot contain . or ..",
  "远端目录重名：{0}": "Ambiguous remote directory name: {0}",
  "远端目录不存在：{0}": "Remote directory does not exist: {0}",
  "无效的本地操作 ID": "Invalid local operation ID",
  未找到对应的本地操作: "Local operation not found",
  "恢复操作需要使用原 API 地址和工作空间":
    "Resuming requires the original API URL and workspace",
  恢复操作需要使用原上传凭据:
    "Resuming requires the original upload credentials",
  "操作 ID：{0}\n": "Operation ID: {0}\n",
  操作失败: "Operation failed",
  "重新发起上传，不要指定 --resume": "Start a new upload without --resume",
  上传源必须是常规文件: "Upload source must be a regular file",
  读取期间本地文件发生变化: "Local file changed while being read",
  服务端返回了无效的存储地址: "Server returned an invalid storage URL",
  "存储上传失败 ({0})": "Storage upload failed ({0})",
  文件指纹与原操作不一致:
    "File fingerprint does not match the original operation",
  "服务端缺少已提交的文件或版本 ID":
    "Server did not return the committed file or revision ID",
  服务端未返回分片地址: "Server did not return a multipart upload URL",
  "存储未返回分片 ETag": "Storage did not return a part ETag",
  服务端未返回上传地址: "Server did not return an upload URL",
  幂等键已用于不同的上传请求:
    "Idempotency key was used for a different upload request",
  "--resume 不能与其他上传参数合用":
    "--resume cannot be combined with other upload options",
  恢复上传的本地文件已变化: "Local file changed since the original upload",
  "请指定本地文件或 --resume": "Specify a local file or --resume",
  上传源必须是常规文件或目录:
    "Upload source must be a regular file or directory",
  "put 仅支持常规文件，不支持上传目录":
    "put supports regular files only; directory uploads are unsupported",
  "--create-folders 仅用于递归上传":
    "--create-folders is only available for recursive uploads",
  没有可上传的常规文件: "No regular files to upload",
  "--ttl-days 必须换算为至少 10800 个整秒":
    "--ttl-days must represent at least 10800 whole seconds",
  无法确定工作空间地区的上传限制:
    "Cannot determine upload limits for the workspace region",
  区域分片配置无效: "Invalid regional multipart configuration",
  文件超过区域上传上限: "File exceeds the regional upload limit",
  上传: "Upload",
  "幂等键已用于不同的上传请求，原续传记录已保留":
    "Idempotency key was used for another upload; the original resume record was preserved",
  "目标已存在，请选择其他路径或指定 --force":
    "Destination exists; choose another path or specify --force",
  下载目标的父路径不是目录: "Download destination parent is not a directory",
  下载: "Download",
  文件尚无可下载版本: "File has no downloadable revision",
  下载授权未返回对应版本的原始内容地址:
    "Download authorization did not return original content for the requested revision",
  下载已取消: "Download cancelled",
  "存储下载失败 ({0})": "Storage download failed ({0})",
  "--resume 不能与其他转换参数合用":
    "--resume cannot be combined with other conversion options",
  "请指定文件 ID 和 --to pdf": "Specify a file ID and --to pdf",
  文件没有当前版本: "File has no current revision",
  转换并创建独立文件: "Convert and create a separate file",
  "转换任务没有唯一 PDF 产物":
    "Conversion job did not produce exactly one PDF artifact",
  预期生成一个发布安装包: "Expected exactly one release archive",
  "发布 tag 已存在：{0}": "Release tag already exists: {0}",
  "预期一个与 package.json 版本一致的安装包":
    "Expected one archive matching the package.json version",
  "发布 tag 必须与 package.json 版本一致":
    "Release tag must match the package.json version",
  "需要 --install 或 --publish": "Specify --install or --publish",
  "SDK 缺少 v0.3 必需接口": "SDK is missing required v0.3 methods",
  "需要专用 DECKFLOW_SMOKE_SPACE、DECKFLOW_API_URL、DECKFLOW_TOKEN":
    "Dedicated DECKFLOW_SMOKE_SPACE, DECKFLOW_API_URL and DECKFLOW_TOKEN are required",
  "上传下载、覆盖版本、恢复、复制移动验证通过":
    "Upload, download, revision overwrite, restore, copy and move checks passed",
  "冒烟主流程失败：": "Smoke test failed:",
  测试资源清理失败: "Test resource cleanup failed",
  "清理仍在运行：{0}；使用 deckflow jobs status {1} --ws {2} 查询":
    "Cleanup is still running: {0}; check with deckflow jobs status {1} --ws {2}",
  "清理失败：": "Cleanup failed:",
  "document、image、audio、video 或完整 MIME 类型":
    "document, image, audio, video or a full MIME type",
  "lexical 或 hybrid": "lexical or hybrid",
  文件版本或页面深链接: "File revision or page deep links",
  "--type 必须是 file、share 或 album": "--type must be file, share or album",
  当前工作空间找不到资源: "Resource not found in the current workspace",
  "资源 ID 有歧义，请指定 --type": "Resource ID is ambiguous; specify --type",
  "无法启动浏览器，请使用 --url": "Cannot open browser; use --url",
  上传单文件或目录: "Upload a file or directory",
  上传新版本: "Upload a new revision",
  下载原文件或指定版本: "Download original file or revision",
  修改文件夹: "Edit folder",
  修改文件属性: "Edit file properties",
  写入当前项目配置: "Write project configuration",
  列出专辑: "List albums",
  列出分享页: "List share pages",
  列出子文件夹: "List child folders",
  列出文件版本的转换任务: "List revision conversion jobs",
  列出版本: "List revisions",
  列出目录中的文件: "List files in a directory",
  列出空间成员: "List workspace members",
  列出订阅: "List subscriptions",
  创建专辑: "Create album",
  创建分享并添加文件: "Create a share and add files",
  创建分享页: "Create share page",
  创建动态专辑: "Create dynamic album",
  创建文件夹: "Create folder",
  删除专辑: "Delete album",
  删除文件: "Delete file",
  删除文件夹: "Delete folder",
  "删除文件，返回删除任务": "Delete file and return a deletion job",
  删除版本: "Delete revision",
  "删除版本，返回删除任务": "Delete revision and return a deletion job",
  "前序条目失败，未添加此条目": "Previous item failed; this item was not added",
  后续支持: "Planned capability",
  "打开 WebUI 文件、分享或专辑": "Open a file, share or album in the web UI",
  打开分享页: "Open share page",
  无效文件夹名称: "Invalid folder name",
  更新分享页: "Update share page",
  更新分享页属性或策略: "Update share page properties or policy",
  替换专辑配置: "Replace album configuration",
  服务端缺少专辑版本: "Server did not return an album revision",
  查看专辑: "Show album",
  查看分享页: "Show share page",
  查看文件: "Show file",
  查看文件夹: "Show folder",
  查看服务端用量: "Show server usage",
  查看版本: "Show revision",
  查看用量: "Show usage",
  查询删除任务: "Read deletion job",
  查询文件创建任务: "Read file creation job",
  查询转换任务: "Read conversion job",
  用历史版本创建新的当前版本: "Create a new current revision from history",
  "直接调用 DeckBase SDK 方法": "Call a DeckBase SDK method directly",
  禁用分享页: "Disable share page",
  移动文件: "Move file",
  移动文件夹: "Move folder",
  管理云端文件: "Manage cloud files",
  管理分享页: "Manage share pages",
  管理文件夹: "Manage folders",
  管理文件夹专辑: "Manage folder albums",
  管理文件版本: "Manage file revisions",
  "绝对目录路径不能与 --parent 合用":
    "Absolute folder paths cannot be combined with --parent",
  "请指定 --name 或 --description": "Specify --name or --description",
  "请通过 --input 或选项指定要更新的属性":
    "Specify properties to update using --input or options",
  "读取 SDK 参数 JSON": "Read SDK parameters as JSON",
  "转换为独立 PDF 文件": "Convert to a separate PDF file",
  "通用任务，后续支持": "General jobs (planned)",
  "非只读 SDK 调用需要显式 --yes": "Write SDK calls require explicit --yes",
  非根目录: "Non-root directory",
  "正在创建浏览器授权请求…\n": "Creating browser authorization request…\n",
  "无法自动打开浏览器，请手动打开上面的链接。\n":
    "Cannot open the browser automatically; open the link above manually.\n",
  "正在等待浏览器授权…（Ctrl+C 取消）\n":
    "Waiting for browser authorization… (Ctrl+C to cancel)\n",
  "授权完成，凭据已安全保存。\n":
    "Authorization complete; credentials saved securely.\n",
  "凭据兑换暂时失败，稍后重试…\n":
    "Credential exchange temporarily failed; retrying…\n",
  "DECKFLOW_TOKEN 仍然生效。\n": "DECKFLOW_TOKEN is still active.\n",
  显示帮助: "Display help",
  显示命令帮助: "Display command help",
  "选择语言：en、zh 或 auto": "Choose language: en, zh or auto",
  "用法：": "Usage:",
  "选项：": "Options:",
  "命令：": "Commands:",
  "参数：": "Arguments:",
  "全局选项：": "Global Options:",
  "缺少必需参数 {0}": "Missing required argument {0}",
  "选项 {0} 缺少参数": "Option {0} requires an argument",
  "缺少必需选项 {0}": "Missing required option {0}",
  "未知选项 {0}": "Unknown option {0}",
  "未知命令 {0}": "Unknown command {0}",
  "参数过多：{0}": "Too many arguments: {0}",
  授权回调已收到: "Authorization callback received",
  本地授权: "Local authorization",
  "浏览器已完成这一步。": "The browser has completed this step.",
  "回到终端，查看本次登录的最终结果。":
    "Return to your terminal to check the final login result.",
  请返回发起登录的终端: "Return to the terminal where you started login",
  "CLI 将继续处理授权，并显示登录结果。":
    "The CLI will continue authorization and display the login result.",
  发起登录: "Start login",
  收到回调: "Callback received",
  终端确认: "Confirm in terminal",
  "此页面可以安全关闭，无需刷新或重复授权。":
    "You can close this page safely. No refresh or repeated authorization is needed.",
  "浏览器 → 终端": "BROWSER → TERMINAL",
  "DECKFLOW · 从想法到演示": "DECKFLOW · FROM IDEAS TO DECKS",
  无效的回调地址: "Invalid callback URL",
  不支持的请求方法: "Method not allowed",
  未找到: "Not found",
  回调状态或主机无效: "Invalid callback state or host",
  已收到回调: "Callback already received",
  递归处理目录: "Process directories recursively",
  同时创建父目录: "Create parent directories",
  "覆盖已有目标（需此命令支持）":
    "Overwrite an existing destination when supported",
  恢复指定的本地操作: "Resume the specified local operation",
  要求对象版本与指定值一致: "Require the specified object revision",
  安全重放请求的幂等键: "Idempotency key for safe request replay",
  "对象、内容或处理类型": "Object, content or processing type",
  新文件的文本内容: "Text content for the new file",
  从标准输入读取文件字节: "Read file bytes from standard input",
  永久删除对象: "Permanently delete the object",
  读取指定页码: "Read the specified page",
  "页码范围，例如 1-3": "Page range, such as 1-3",
  只输出资源链接: "Output only the resource URL",
  名称或名称匹配表达式: "Name or name matching expression",
  创建日期下限: "Created after this date",
  创建日期上限: "Created before this date",
  问答会话标识: "Answer session ID",
  忽略大小写: "Match case-insensitively",
  对象描述: "Object description",
  "成员角色：manager 或 teammate": "Member role: manager or teammate",
  设置成员角色: "Set the member role",
  确认目标标识: "Confirm the destination identifier",
  筛选输入格式: "Filter by input format",
  目标格式或版本: "Target format or revision",
  输出路径: "Output path",
  目标宽度: "Target width",
  目标高度: "Target height",
  横向偏移: "Horizontal offset",
  纵向偏移: "Vertical offset",
  开始时间: "Start time",
  结束时间: "End time",
  内容处理语言: "Content processing language",
  处理时间点: "Processing timestamp",
  筛选任务状态: "Filter by job state",
  安装包版本必须与发布目标一致:
    "Installed package version must match the release target",
  "安装包必须声明 deckflow 命令入口": "Package must declare its deckflow entry",
  本地命令启动文件必须存在: "Local command shim must exist",
  命令启动文件必须指向待验证安装包:
    "Command shim must target the installed candidate",
  本地命令链接必须存在: "Local command link must exist",
  命令链接必须指向待验证安装包:
    "Command link must target the installed candidate",
  "README 必须优先使用公共 npm 安装渠道":
    "README must prefer the public npm package",
  "README 安装包版本必须与软件包一致":
    "README archive version must match the package",
  "CLI 版本必须与发布目标一致": "CLI version must match the release target",
  "安装命令、帮助、版本与 SDK 请求验证通过。":
    "Installed bin, help, version and SDK request passed.",
  翻译词条不得为空: "Translations must not be empty",
  登录流程: "Login steps",
  "您是否想使用 {0}？": "Did you mean {0}?",
  "{0} 参数过多：需要 {1} 个，收到 {2} 个":
    "Too many arguments for {0}: expected {1}, received {2}",
  "翻译占位符不一致：{0}": "Translation placeholders differ: {0}",
  "缺少翻译词条：{0}，{1}": "Missing translation in {0}: {1}",
  "存在未翻译文案：{0}": "Untranslated user message in {0}",
};
