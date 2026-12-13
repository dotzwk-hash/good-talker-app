export interface GlossaryEntry {
  term: string;
  meaning: string;
}

export const GLOSSARY_TERMS: readonly GlossaryEntry[] = [
  {
    term: 'アジェンダ',
    meaning: '「今日なにを話すか」を事前にまとめた項目メモのことです。',
  },
  {
    term: '達成基準',
    meaning: '話し終えたとき「相手がどうなっていれば成功か」というはっきりしたゴールのことです。',
  },
  {
    term: '表層',
    meaning: 'パッと見たときに多くの人が最初に気づく、表面上の見え方のことです。',
  },
  {
    term: '深層',
    meaning: '表面の奥に隠れている、本当の仕組みや気持ちの動きのことです。',
  },
  {
    term: '固有名詞',
    meaning: '特定の人名・店名・グループ名など、知っている人にしか通じない名前のことです。',
  },
  {
    term: '前提',
    meaning: '話を進めるための土台となる「あらかじめ共有しておく状況や約束」のことです。',
  },
  {
    term: 'つなぎ言葉',
    meaning: '「例えば」「一方で」「まとめると」など、次の話の向きを知らせる合図の言葉です。',
  },
  {
    term: 'ボトルネック',
    meaning: '全体の流れの中で、一番つっかえて遅くなっている場所のことです。',
  },
  {
    term: '認知負荷',
    meaning: '話を聞いたり読んだりするときに、頭が感じる疲れや処理の負担のことです。',
  },
  {
    term: '全体像',
    meaning: '細かい話に入る前に見せる、話全体の地図や大まかな枠組みのことです。',
  },
  {
    term: 'LTV',
    meaning: '一人のお客さんが長く使い続けてくれる合計の満足度や売上のことです。',
  },
  {
    term: '伏線',
    meaning: 'あとから大きな意味や驚きにつながるよう、前半にさりげなく置いておく手がかりのことです。',
  },
];

export const GLOSSARY_MAP: Record<string, GlossaryEntry> = GLOSSARY_TERMS.reduce(
  (acc, item) => {
    acc[item.term] = item;
    return acc;
  },
  {} as Record<string, GlossaryEntry>
);
