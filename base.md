# 構造化トーク訓練アプリケーション 基本設計書

## 1. システムアーキテクチャ
完全クライアントサイドSPA（Single Page Application）として構築し、ビルド成果物（静的HTML/CSS/JS）をそのまま GitHub Pages (`*.github.io`) にデプロイ可能な構成とする。

* **フロントエンド:** React + TypeScript + Vite
* **スタイリング:** Tailwind CSS（画面表示用スタイル ＋ PDF出力用の `@media print` 専用スタイルを統合管理）
* **ルーティング:** 状態ベース画面遷移（URLパス遷移を使わず React State で画面を切り替えることで、GitHub Pages 特有のサブディレクトリ・リロード時の404問題を回避）
* **データ永続化:** `window.localStorage`（バージョン管理キー付きJSONストレージ）
* **PDF出力エンジン:** ブラウザ標準の印刷API（`window.print()`）＋ 印刷専用CSSレイアウト（`@media print`）
  * *選定理由:* 外部ライブラリによる日本語フォント埋め込みのファイルサイズ肥大化や文字化けを防ぎ、GitHub Pages上でも軽量・高精細なベクターPDFとして即座に書き出し・保存できるため。

## 2. ディレクトリ構成

    structured-talk-dojo/
    ├── vite.config.ts              # base: './' 設定（GitHub Pagesサブパス対応）
    ├── src/
    │   ├── constants/
    │   │   ├── frameworks.ts       # 6大固定フレームワーク定義（改変不可マスター）
    │   │   ├── personas.ts         # キャラ・発声スタンスプリセット定義
    │   │   └── topics.ts           # カテゴリ別お題プール＆模範構造サンプルデータ
    │   ├── types/
    │   │   └── app.ts              # データモデル・State・Storage型定義
    │   ├── utils/
    │   │   ├── storage.ts          # localStorage読み書き・進捗集計・JSON入出力ユーティリティ
    │   │   └── validator.ts        # 必須接続詞チェック・スコア算出ロジック
    │   ├── hooks/
    │   │   └── useStrictTimer.ts   # Date.now()差分ベースの高精度カウントダウンフック
    │   ├── components/
    │   │   ├── DojoHome.tsx        # 画面①：フレームワーク選択・進捗サマリー・お題設定
    │   │   ├── PreBriefing.tsx     # 画面②：撮影前ブリーフィング（目的・達成基準・キャラ宣言）
    │   │   ├── TrainingArena.tsx   # 画面③：タイムアタック訓練メイン画面
    │   │   ├── InterruptionModal.tsx # 割り込みコメント強制軌道修正モーダル
    │   │   └── ResultSheet.tsx     # 画面④：構造解剖リザルト＆PDF書き出しシート
    │   ├── App.tsx                 # 画面ステート管理（HOME / BRIEFING / TRAINING / RESULT）
    │   └── index.css               # Tailwindディレクティブ ＋ @media print 印刷レイアウト定義

## 3. データモデル・ストレージ設計（`localStorage`）

キー名 `structured_talk_dojo_v1` にて、以下のJSON構造をブラウザ内に永続化する。

    export type FrameworkId =
      | 'FW_3POINT'
      | 'FW_LABELING'
      | 'FW_EPISODE'
      | 'FW_CAUSAL'
      | 'FW_LAYER'
      | 'FW_VIDEO_INTRO';

    export type TopicCategory = 'CASUAL' | 'GAME_ENTERTAINMENT' | 'TECH_WORK' | 'CURVEBALL';

    // 固定フレームワーク定義
    export interface FixedStep {
      stepIndex: number;            // 0〜3
      roleName: string;             // 役割名（例: "経緯と目的の提示"）
      instruction: string;          // 思考指示
      timeLimitSec: number;         // 制限時間（秒）
      maxChars: number;             // 上限文字数
      requiredConnectors: string[]; // 必須接続詞・比喩ワードリスト（いずれか1つを含む）
    }

    export interface MasterFramework {
      id: FrameworkId;
      title: string;
      personaModel: string;
      description: string;
      steps: FixedStep[];
    }

    // 事前ブリーフィング（撮影前設計）データ
    export interface PreBriefingData {
      videoGoal: string;            // 動画の目的（例: "〇〇のメリットを初見に理解させる"）
      successCriteria: string;      // 達成基準（例: "コメントで『分かりやすい』と反応が来る状態"）
      characterStance: string;      // キャラ・発声方針（例: "冷静で瞬発的に回答しないクールなキャラ"）
    }

    // 訓練1回分の記録データ
    export interface TrainingRecord {
      id: string;                   // UUID or Timestamp ID
      playedAt: string;             // ISO 8601日時
      frameworkId: FrameworkId;
      topicId: string;
      topicPrompt: string;
      briefing: PreBriefingData;    // 訓練前に宣言した目的・基準・キャラ設定
      interruptionCleared: boolean | null;
      stepResults: {
        stepIndex: number;
        roleName: string;
        inputText: string;
        timeSpentSec: number;
        isTimeExpired: boolean;     // 時間切れ強制ロックされたか
        hasRequiredConnector: boolean;
        charFillRate: number;       // 0.0〜1.0
      }[];
      selfAuditPassed: boolean[];   // リザルト時の自己点検（背景説明・身内話排除・目的合致・締め予告）
      isPerfectClear: boolean;      // 全枠時間内 ＆ 全必須接続詞クリアでtrue
    }

    // localStorage 保存ルートオブジェクト
    export interface LocalStorageSchema {
      version: number;
      records: TrainingRecord[];    // 直近100件まで保持（容量肥大防止）
      statsByFramework: Record<FrameworkId, {
        totalAttempts: number;
        perfectClears: number;
        lastPlayedAt: string | null;
      }>;
    }

## 4. コア処理・画面遷移設計

### 4.1 画面遷移ステートマシン
1. **`HOME`（道場トップ・進捗確認）**
   * `localStorage` から `statsByFramework` を読み込み、6つの型ごとの「挑戦回数」「完全完走率（%）」を表示。
   * 訓練する型・お題カテゴリ・割り込み有無を選択し「訓練開始」で `BRIEFING` へ。
2. **`BRIEFING`（撮影前ブリーフィング・準備フェーズ）**
   * 出題されたお題を確認したうえで、本編タイマー開始前に以下の3項目を入力・宣言する：
     1. **動画の目的（1行）**
     2. **達成基準（1行）**
     3. **期待されるキャラ・発声スタンス**（プリセット選択または自由記述：例「冷静で、瞬発的に回答しないクールなキャラ」）
   * 「この設定を唱えて開始（3秒カウントダウン）」押下で `TRAINING` へ移行。
3. **`TRAINING`（強制タイムアタック実行）**
   * 画面上部に常に**「宣言した目的」**と**「キャラ・スタンス」**をピン留め表示し、迷走とキャラブレを防止する。
   * `currentStep`（0 → 3）を順次進行。アクティブな1枠のみ入力可能（他は `disabled`）。
   * **FW-06（初見向け動画導入・進行型）の固有制約:**
     * Step 1（経緯と目的）：「今回は」「経緯としては」「目的は」等を必須化。
     * Step 2（一般的比喩）：「例えるなら」「〜と同じくらい」「要するに」等の一般的イメージへ翻訳するワードを必須化。
     * Step 4（まとめと今後）：「まとめると」「今後は」「次回は」等の締めと次回予告ワードを必須化。
   * **強制遷移ロジック:** `Date.now()` 基準で残り時間が `0.0秒` に到達した瞬間、現在のテキストを確定して次ステップへ強制フォーカス移動（戻り編集不可）。
   * **割り込み処理:** オプションON時、ステップ2または3の途中で10秒制限の割り込みモーダルが出現。宣言したキャラを維持した1行切り返し入力または10秒経過で本編タイマーを再開。
4. **`RESULT`（構造解剖リザルト・自己点検・PDF出力）**
   * 画面上に「事前ブリーフィング（目的・達成基準・キャラ）」「構築スクリプト」「機械判定スコア」「同お題の模範構造サンプル」を描画。
   * ユーザー自身による4項目の最終点検チェックリストを表示：
     * [ ] 開始直後に経緯と目的が説明できているか？
     * [ ] 身内話を排除し、聞き手が想像できる一般的な比喩・語り口になっているか？
     * [ ] 話のつながりが見え、当初の目的を見失っていないか？
     * [ ] 終わりにまとめと今後やることが入っているか？
   * 点検完了後、`TrainingRecord` を `localStorage` に保存。

### 4.2 PDF書き出し・共有設計（`@media print` 制御）
リザルト画面に配置した「PDFで保存 / 共有用出力」ボタン押下時に `window.print()` を呼び出す。
* **印刷時レイアウト最適化:**
  * `@media print` において、画面上のナビゲーション・操作ボタン・背景装飾（`.no-print` クラス）をすべて `display: none` で非表示化。
  * **A4縦1枚に収まる専用シート**（実施日時・選択フレームワーク・お題・事前設計メモ［目的/達成基準/キャラ］・4ステップの構築スクリプト・達成スコア）のみを白背景・高コントラストで出力し、ブラウザの「PDFに保存」機能でそのまま共有用ドキュメントまたは撮影カンペとして生成する。