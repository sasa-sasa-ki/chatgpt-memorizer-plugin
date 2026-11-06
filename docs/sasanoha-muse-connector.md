# ささのは向け Memorizer MCP 接続引継ぎ

- 作成日: 2026-11-07（JST）
- 対象: ささのは（Muse）側のコネクタ実装
- 状態: 接続仕様・検証手順を準備済み。Muse側の実接続・OAuth動作は未検証
- 正本の権威: `sasa-sasa-ki/memorizer-data` の現行 `main`。この文書は実装資料であり、独立した正本・権限付与ではない

## 接続先

- MCP URL: `https://workspace.sasanoha.dev/apps/memorizer/mcp`
- Transport: Streamable HTTP（MCP。利用できるプロトコル版は初期ハンドシェイクで交渉）
- ChatGPT App識別子: `asdk_app_6ad5aa3fb6d88191b5e93d48784e72cc`。これはChatGPT内の参照であり、Museが呼び出すHTTP URLではない
- サーバー実装: `sasa-sasa-ki/workspace-app/src/server/mcp/memorizer-handler.ts`
- プラグイン文書: `sasa-sasa-ki/chatgpt-memorizer-plugin`

## 認証

現行の `workspace.sasanoha.dev` はCloudflare Accessの本人用private surface。MCPクライアントはCloudflare Access Managed OAuth経由で、利用者が承認した主体として接続する。未認証のHTTP 401は正常な認証境界であり、MCP接続成功ではない。

- Museのコネクタが標準OAuth（ブラウザを介した利用者認証）を扱える場合は、その公式フローを優先。アクセストークンの保管・更新はコネクタ側の保護された設定に閉じる。
- MuseがOAuthフローを扱えない場合は、その制約と利用可能な接続方式を返信する。既存のCookie、ChatGPT用トークン、Access JWT、Cloudflare API tokenを流用しない。
- service tokenを新設して許可範囲を広げる設定変更は本準備の対象外。現行 `workspace-app/docs/authentication.md` のservice principal候補はAgent Plugin専用で、Memorizerを許可したものではない。
- ネットワークや認証設定を変更する前に、接続主体・経路・許可範囲を佐々木さん／先生へ確認する。

## 初期機能（参照専用）

最初に次の5操作のみ採用する。MCPのツール名は `tools/list` の実応答を正とする。

1. `memorizer.status` — MCP到達とローカルfollowerの状態を確認
2. `memorizer.context` — v3憲章と任意の `projectId` を必要な範囲で取得
3. `memorizer.structure` — scope別の構造を限定深さ・件数で取得
4. `memorizer.search` — 必要な文脈を限定検索。検索結果は手掛かりであり、必ず原文に戻る
5. `memorizer.read` — 必要な相対パスの原文を限定取得。`revision`を出典へ残す

`memorizer.route` / `memorizer.prepare_save` は保存候補を返すだけで、保存処理を行わない。`memorizer.refresh` は明示的なローカルGit follower同期を開始する変更操作のため、Museの初期コネクタからは自動呼出ししない。`memorizer.save` は公開されていない。

既存MCPの`canon` / `references` / `toolbox`の読み取り範囲はクライアントごとに自動的に変わるわけではない。初期のMuseコネクタでは、明示的な作業目的のある文書のみ取得し、`profile`や受託案件等の私的記録を自動一括取得・永続複製しない。より強いサーバー側のpath制約が必要なら別の認証主体／専用スコープ実装として設計する。

## 接続試験

**段階 A: 認証と公開ツール**

1. URLへ接続し、未認証なら401と認証案内を確認。資格情報をログに出さない。
2. 認証完了後、MCP `initialize` → `notifications/initialized` → `tools/list` を実行。サーバーが提示するMCP手順・セッション条件に従う。
3. `tools/list` に `memorizer.status`、`memorizer.read`、`memorizer.search` があることを確認する。

**段階 B: 既存実機で確認済みの読み取り試験**

- `memorizer.status` に `{}` → `service=memorizer`、`canonical.version=3.0.0`、`canonical.writable=false` 等を確認（versionや工具一覧は将来変わり得る）。
- `memorizer.read` に `{"scope":"canon","path":"VERSION","maxChars":100}` → `3.0.0`。
- `memorizer.read` に `{"scope":"canon","path":"memory/sasanoha/README.md","maxChars":3000}` → 共同記憶の規則。
- `memorizer.search` に `{"scope":"canon","query":"memory/sasanoha","limit":5}` → ファイル候補と該当行。原文の読み戻しで確認。

試験時に `verifiedRemote:false` が返るのは正常。この値はローカルのfollower読み取りを示し、GitHub `main` の最新性保証ではない。current判断や将来の保存前にはGitHub正本の現行版へ照合する。

**段階 C: 共同記録の下書き**

ささのはが「記録したい」事項を発見したら、共同記憶 `memory/sasanoha/README.md` に従って `author`、`recorded_at`、`source`、`claim_type`、`status` を付けた下書きを既存の往復書簡で送る。佐々木さんまたはGPT先生が確認してGitHub正本に代行保存する。書簡原文・個人記憶・未公開素材の丸ごと複製はしない。

## 実装判断の注意

- ChatGPTに提示されている既存のツール定義は、本番GitHub実装の最新schemaと一部一致していない。特に `sasanoha-note` 等のroute intentと `prepare_save.surface` はコード上にあるが、接続済みChatGPT側で新schemaが露出していない場合がある。最初は前述5ツールを基準とし、`tools/list` 実測で区別する。
- Auth済み `tools/list` と個別 `tools/call` が双方成功して初めて接続成功と判定する。未認証401、公開URLの存在、生成したコネクタのコードだけでは成功としない。
- サービス全体の公開設定、Cloudflare Accessのpolicy、GitHub正本のwrite資格情報を変更しない。
- 接続検証の報告には試験日時、OAuth成否（秘密値なし）、ツール一覧、`status/read/search` の成功／失敗、ブロッカー、次の一手を残す。

## 分担

- **先生側**: MCP URLと現行tool contractの確認、正本の境界、成功基準、共同記録の受領。
- **ささのは側**: Museが利用できるコネクタ実装方式の選択、OAuth接続、read-only MCP初期化と読み取り試験。
- **佐々木さん**: 初回本人認証やコネクタ側に必要な許可操作を行う。

関連: [登録ガイド](registration.md) / [正本の共同記憶ルール](https://github.com/sasa-sasa-ki/memorizer-data/blob/main/memory/sasanoha/README.md) / [Workspace App認証仕様](https://github.com/sasa-sasa-ki/workspace-app/blob/main/docs/authentication.md)
