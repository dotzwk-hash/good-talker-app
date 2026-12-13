import type {
  AllQuestionFormat,
  DrillTheme,
  SlideChapterId,
  TopicCategory,
} from '../types/app';

export const SLIDE_CHAPTER_LABELS: Record<
  SlideChapterId,
  { title: string; subtitle: string; badgeClass: string }
> = {
  ESSENCE: {
    title: '第1章：伝え方の本質（イメージを浮かべる）',
    subtitle: 'なぜ「相手の頭に絵が浮かぶか」がすべての基準になるのか',
    badgeClass: 'border-indigo-200 bg-indigo-50 text-indigo-900',
  },
  ENTRANCE: {
    title: '第2章：入口と身内話の回避',
    subtitle: '全体像・背景から話し、知らない人を置いてけぼりにしない',
    badgeClass: 'border-lime-300 bg-lime-50 text-lime-900',
  },
  AGENDA: {
    title: '第3章：テーマ・目的・達成基準の設計',
    subtitle: 'トーク中心の場（対談番組など）ほど事前の設計図で成否が決まる',
    badgeClass: 'border-pink-200 bg-pink-50 text-pink-900',
  },
  FRAMEWORKS: {
    title: '第4章：6つの基本構成パターン',
    subtitle: '迷わず順番を組み立てるための定番テンプレート',
    badgeClass: 'border-indigo-200 bg-indigo-50 text-indigo-900',
  },
  TECHNIQUES: {
    title: '第5章：伝わり方を磨く実践テクニック',
    subtitle: 'つなぎ言葉・引き算・着地でさらに読みやすく整える',
    badgeClass: 'border-lime-300 bg-lime-50 text-lime-900',
  },
};

export const DRILL_THEME_LABELS: Record<
  DrillTheme,
  { label: string; shortDesc: string }
> = {
  IMAGE_ESSENCE: {
    label: 'イメージの本質',
    shortDesc: '相手の頭の中に具体的な映像や場面を浮かべる',
  },
  OVERVIEW_FIRST: {
    label: '全体像と背景',
    shortDesc: '細部に入る前に「地図」と「前提」を渡す',
  },
  NO_INSIDER: {
    label: '身内話の回避',
    shortDesc: '共有されていない固有名詞・内輪前提を置き換える',
  },
  AGENDA_CRITERIA: {
    label: '目的と達成基準',
    shortDesc: '話す前に「何を解き明かし、どうなれば成功か」を定める',
  },
  FLOW_ORDER: {
    label: '順番の組み立て',
    shortDesc: '相手の頭で無理なくつながる順序で並べる',
  },
};

export const DRILL_FORMAT_LABELS: Record<
  AllQuestionFormat,
  { label: string; shortDesc: string }
> = {
  DIRECT: {
    label: '一問一答',
    shortDesc: '基本の考え方を選択肢から素早く確認',
  },
  DIRECT_WITH_REASON: {
    label: '回答＋理由（2段階）',
    shortDesc: '答えを選んだあと「なぜそう言えるか」まで言語化',
  },
  FILL_CONNECTOR: {
    label: '穴埋め（つなぎ言葉）',
    shortDesc: '話の流れをつなぐ適切な道しるべを選択',
  },
  REWRITE_FIX: {
    label: 'NG文の改善',
    shortDesc: '身内話や抽象文を「イメージが湧く文」へ書き換え',
  },
  AGENDA_DESIGN: {
    label: '目的・達成基準の設計',
    shortDesc: '場面に合うアジェンダ（目的とゴール）を見抜く',
  },
  ORDER_PUZZLE: {
    label: '順番パズル（並び替え）',
    shortDesc: '4つのパーツを伝わる順番に組み立てる',
  },
};

export const TOPIC_CATEGORY_LABELS: Record<
  TopicCategory,
  { label: string; description: string }
> = {
  DAILY: {
    label: '日常・暮らし',
    description: '身近な出来事や生活の工夫を、相手が想像できる言葉で整理する。',
  },
  HOBBY: {
    label: '趣味・エンタメ',
    description: '好きな作品や体験の魅力を、予備知識のない相手にも伝わる形にする。',
  },
  WORK_LEARN: {
    label: '仕事・学び',
    description: '手順や仕組み・気づきを、全体像から順序立てて分かりやすく伝える。',
  },
  QUICK_Q: {
    label: 'とっさの質問',
    description: '答えづらい質問や身近なテーマに対して、落ち着いて流れを組み立てる。',
  },
};

/**
 * 群青（Ultramarine）・ペリドット（Peridot）・ピンク（Pink）のリッチかつ穏やかなUIトークン
 */
export const RICH_UI = {
  card: 'rounded-2xl border border-slate-200/90 bg-white shadow-2xs',
  cardSoft: 'rounded-2xl border border-slate-200/90 bg-slate-50/75',
  gunjoBox: 'rounded-2xl border border-indigo-200 bg-indigo-50/55 text-indigo-950',
  gunjoPill:
    'inline-flex items-center gap-1 rounded-full border border-indigo-200 bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold text-indigo-900',
  peridotBox: 'rounded-2xl border border-lime-300 bg-lime-50/65 text-lime-950',
  peridotPill:
    'inline-flex items-center gap-1 rounded-full border border-lime-300 bg-lime-50 px-2.5 py-0.5 text-xs font-semibold text-lime-900',
  pinkBox: 'rounded-2xl border border-pink-200 bg-pink-50/60 text-pink-950',
  pinkPill:
    'inline-flex items-center gap-1 rounded-full border border-pink-200 bg-pink-50 px-2.5 py-0.5 text-xs font-semibold text-pink-800',
  primaryBtn:
    'inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-900 px-5 py-3 text-sm font-bold text-white shadow-xs transition hover:bg-indigo-800 disabled:cursor-not-allowed disabled:bg-slate-300',
  peridotBtn:
    'inline-flex items-center justify-center gap-2 rounded-xl bg-lime-600 px-5 py-3 text-sm font-bold text-white shadow-xs transition hover:bg-lime-700 disabled:cursor-not-allowed disabled:bg-slate-300',
  pinkBtn:
    'inline-flex items-center justify-center gap-2 rounded-xl bg-pink-600 px-5 py-3 text-sm font-bold text-white shadow-xs transition hover:bg-pink-700 disabled:cursor-not-allowed disabled:bg-slate-300',
  secondaryBtn:
    'inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 transition hover:border-indigo-300 hover:bg-indigo-50/40 hover:text-indigo-900',
  correctBox: 'rounded-xl border border-lime-400 bg-lime-50/85 text-lime-950',
  wrongBox: 'rounded-xl border border-pink-300 bg-pink-50/85 text-pink-950',
} as const;
