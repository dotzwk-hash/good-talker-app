import type { ReactNode } from 'react';
import type { DiagramId } from '../../types/app';

const C = {
  gunjo: '#1E3A8A',
  gunjoMid: '#3730A3',
  gunjoSoft: '#EEF2FF',
  gunjoBorder: '#C7D2FE',
  peridot: '#4D7C0F',
  peridotBright: '#84CC16',
  peridotSoft: '#F4FCE3',
  peridotBorder: '#BEF264',
  pink: '#BE185D',
  pinkBright: '#EC4899',
  pinkSoft: '#FDF2F8',
  pinkBorder: '#FBCFE8',
  ink: '#0F172A',
  muted: '#475569',
  line: '#CBD5E1',
  white: '#FFFFFF',
};

export function renderAgendaDiagram(id: DiagramId): ReactNode | null {
  switch (id) {
    case 'TALK_SHOW_ICEBERG':
      return (
        <g>
          <text x="320" y="26" textAnchor="middle" fill={C.gunjo} fontSize="13" fontWeight="700">
            トーク主体の番組・対談の時間軸：事前の設計図があるから本番でブレない
          </text>
          {/* Left: Preparation */}
          <rect x="24" y="46" width="212" height="176" rx="14" fill={C.gunjoSoft} stroke={C.gunjo} strokeWidth="1.8" />
          <text x="130" y="72" textAnchor="middle" fill={C.gunjo} fontSize="12.5" fontWeight="700">話す前（事前の設計）</text>
          <rect x="40" y="86" width="180" height="36" rx="8" fill={C.white} stroke={C.gunjoBorder} />
          <text x="130" y="108" textAnchor="middle" fill={C.gunjo} fontSize="11" fontWeight="600">1. テーマ・話す項目メモ</text>
          <rect x="40" y="130" width="180" height="36" rx="8" fill={C.white} stroke={C.peridotBorder} />
          <text x="130" y="152" textAnchor="middle" fill={C.peridot} fontSize="11" fontWeight="600">2. 場を設けた目的</text>
          <rect x="40" y="174" width="180" height="36" rx="8" fill={C.white} stroke={C.pinkBorder} />
          <text x="130" y="196" textAnchor="middle" fill={C.pink} fontSize="11" fontWeight="600">3. 明確な達成基準</text>

          <path d="M242 134 L274 134" stroke={C.peridot} strokeWidth="3" />
          <polygon points="270,128 280,134 270,140" fill={C.peridot} />

          {/* Right: Live Timeline */}
          <rect x="284" y="46" width="332" height="176" rx="14" fill={C.peridotSoft} stroke={C.peridotBright} strokeWidth="1.5" />
          <text x="450" y="72" textAnchor="middle" fill={C.peridot} fontSize="12.5" fontWeight="700">本番タイムライン（自然な対話）</text>
          <line x1="312" y1="126" x2="588" y2="126" stroke={C.gunjoBorder} strokeWidth="4" />
          {[
            { cx: 334, t: '導入', sub: '目的を宣言', bg: C.gunjo },
            { cx: 450, t: '深掘り', sub: '軸に沿って問う', bg: C.peridot },
            { cx: 566, t: '着地', sub: '基準を満たす', bg: C.pink },
          ].map((node) => (
            <g key={node.t}>
              <circle cx={node.cx} cy="126" r="16" fill={node.bg} />
              <text x={node.cx} y="130" textAnchor="middle" fill={C.white} fontSize="10" fontWeight="700">{node.t}</text>
              <text x={node.cx} y="160" textAnchor="middle" fill={C.ink} fontSize="10.5" fontWeight="600">{node.sub}</text>
            </g>
          ))}
          <text x="450" y="198" textAnchor="middle" fill={C.peridot} fontSize="11" fontWeight="600">設計図があるから、自由に話しても結論がボヤけない</text>
        </g>
      );

    case 'REHACQ_AGENDA_FUNNEL':
      return (
        <g>
          <text x="320" y="26" textAnchor="middle" fill={C.gunjo} fontSize="13" fontWeight="700">
            討論・対談番組の絞り込み構造（ファネル図）
          </text>
          {/* Wide Funnel Top */}
          <polygon points="54,44 586,44 522,102 118,102" fill={C.gunjoSoft} stroke={C.gunjo} strokeWidth="1.8" />
          <text x="320" y="68" textAnchor="middle" fill={C.gunjo} fontSize="12.5" fontWeight="700">1. テーマ・アジェンダ（今日扱う範囲）</text>
          <text x="320" y="88" textAnchor="middle" fill={C.ink} fontSize="11">広い話題の中から「今日話す項目」だけを先に切り取る</text>

          {/* Mid Funnel */}
          <polygon points="122,108 518,108 456,168 184,168" fill={C.peridotSoft} stroke={C.peridot} strokeWidth="1.8" />
          <text x="320" y="132" textAnchor="middle" fill={C.peridot} fontSize="12.5" fontWeight="700">2. 場を設けた目的</text>
          <text x="320" y="152" textAnchor="middle" fill={C.ink} fontSize="11">「〇〇を解き明かす」「新たな視点を加える」で焦点を絞る</text>

          {/* Narrow Bottom */}
          <polygon points="188,174 452,174 416,232 224,232" fill={C.pinkSoft} stroke={C.pink} strokeWidth="1.8" />
          <text x="320" y="198" textAnchor="middle" fill={C.pink} fontSize="12.5" fontWeight="700">3. 明確な達成基準</text>
          <text x="320" y="218" textAnchor="middle" fill={C.ink} fontSize="11">有識者と「問題の本質はどこか」を解き明かす</text>
        </g>
      );

    case 'PURPOSE_TYPES':
      return (
        <g>
          <text x="320" y="26" textAnchor="middle" fill={C.gunjo} fontSize="13" fontWeight="700">
            目的別の組み立て比較表（話す前にどれを狙うか決める）
          </text>
          <rect x="24" y="42" width="592" height="28" rx="6" fill={C.gunjo} />
          <text x="112" y="60" textAnchor="middle" fill={C.white} fontSize="11" fontWeight="700">目的タイプ</text>
          <text x="304" y="60" textAnchor="middle" fill={C.white} fontSize="11" fontWeight="700">冒頭での言い方</text>
          <text x="504" y="60" textAnchor="middle" fill={C.peridotBorder} fontSize="11" fontWeight="700">終わりに残す状態</text>
          <line x1="196" y1="42" x2="196" y2="226" stroke={C.line} />
          <line x1="414" y1="42" x2="414" y2="226" stroke={C.line} />

          {[
            { y: 72, t: '解き明かす', open: '「なぜ起きるのか構造を解きます」', end: '原因と仕組みが1本線に見える', fg: C.gunjo },
            { y: 122, t: '視点を加える', open: '「別の角度から見直してみます」', end: '今までの見方が一段広がる', fg: C.peridot },
            { y: 172, t: '本質を探る', open: '「一番大事な芯はどこか探ります」', end: '迷ったときの判断軸が1つ残る', fg: C.pink },
          ].map((row, i) => (
            <g key={row.t}>
              <rect x="24" y={row.y} width="592" height="50" fill={i % 2 === 0 ? C.white : '#F8FAFC'} stroke={C.line} strokeWidth="0.8" />
              <rect x="42" y={row.y + 12} width="136" height="26" rx="6" fill={row.fg} />
              <text x="110" y={row.y + 29} textAnchor="middle" fill={C.white} fontSize="11" fontWeight="700">{row.t}</text>
              <text x="305" y={row.y + 29} textAnchor="middle" fill={C.ink} fontSize="11">{row.open}</text>
              <text x="515" y={row.y + 29} textAnchor="middle" fill={row.fg} fontSize="11" fontWeight="700">{row.end}</text>
            </g>
          ))}
        </g>
      );

    case 'CRITERIA_TARGET':
      return (
        <g>
          <text x="320" y="26" textAnchor="middle" fill={C.gunjo} fontSize="13" fontWeight="700">
            目標設定の比較表：あいまいな基準 vs はっきりした達成基準
          </text>
          <rect x="24" y="42" width="592" height="28" rx="6" fill={C.gunjo} />
          <text x="104" y="60" textAnchor="middle" fill={C.white} fontSize="11" fontWeight="700">比べる点</text>
          <text x="292" y="60" textAnchor="middle" fill={C.pinkBorder} fontSize="11" fontWeight="700">× あいまい（自由記入）</text>
          <text x="502" y="60" textAnchor="middle" fill={C.peridotBorder} fontSize="11" fontWeight="700">○ 明確な達成基準</text>
          <line x1="184" y1="42" x2="184" y2="226" stroke={C.line} />
          <line x1="400" y1="42" x2="400" y2="226" stroke={C.line} />

          {[
            { y: 72, k: '立て方', ng: '「分かりやすく楽しく話す」', ok: '「原因と対策が1本の線で見える」' },
            { y: 122, k: '話す最中', ng: '何を入れて削るか迷う', ok: 'ゴールに合う例だけを選べる' },
            { y: 172, k: '振り返り', ng: '「頑張ったからOK」と甘くなる', ok: '「基準を満たせたか」で判断できる' },
          ].map((row, idx) => (
            <g key={row.k}>
              <rect x="24" y={row.y} width="592" height="50" fill={idx % 2 === 0 ? C.white : '#F8FAFC'} stroke={C.line} strokeWidth="0.8" />
              <text x="104" y={row.y + 30} textAnchor="middle" fill={C.gunjo} fontSize="11.5" fontWeight="700">{row.k}</text>
              <text x="292" y={row.y + 30} textAnchor="middle" fill={C.pink} fontSize="11">{row.ng}</text>
              <text x="508" y={row.y + 30} textAnchor="middle" fill={C.peridot} fontSize="11" fontWeight="700">{row.ok}</text>
            </g>
          ))}
        </g>
      );

    case 'DETOUR_RETURN_ANCHOR':
      return (
        <g>
          <text x="320" y="28" textAnchor="middle" fill={C.gunjo} fontSize="13" fontWeight="700">
            時間軸タイムライン：目的があるから話が逸れても本筋へ戻れる
          </text>
          {/* Main Timeline */}
          <line x1="50" y1="106" x2="590" y2="106" stroke={C.gunjo} strokeWidth="4" />
          {/* Detour Arc */}
          <path d="M230 106 Q320 206 410 110" fill="none" stroke={C.pinkBright} strokeWidth="3" strokeDasharray="6 4" />

          {[
            { cx: 78, label: '開始', sub: '目的を置く', bg: C.gunjo },
            { cx: 210, label: '展開', sub: '話を広げる', bg: C.gunjoMid },
            { cx: 430, label: '復帰', sub: '目的に戻る', bg: C.peridot },
            { cx: 562, label: '着地', sub: 'ゴール到達', bg: C.peridot },
          ].map((n) => (
            <g key={n.label}>
              <circle cx={n.cx} cy="106" r="16" fill={n.bg} />
              <text x={n.cx} y="110" textAnchor="middle" fill={C.white} fontSize="10" fontWeight="700">{n.label}</text>
              <text x={n.cx} y="76" textAnchor="middle" fill={n.bg} fontSize="11" fontWeight="700">{n.sub}</text>
            </g>
          ))}

          <rect x="218" y="182" width="204" height="46" rx="10" fill={C.pinkSoft} stroke={C.pinkBorder} />
          <text x="320" y="202" textAnchor="middle" fill={C.pink} fontSize="11" fontWeight="700">途中で横道に逸れても…</text>
          <text x="320" y="218" textAnchor="middle" fill={C.ink} fontSize="10.5">「本来の目的に戻すと…」で復帰！</text>
        </g>
      );

    case 'GOOD_VS_BAD_LANDING':
      return (
        <g>
          <rect x="24" y="26" width="276" height="206" rx="14" fill={C.pinkSoft} stroke={C.pinkBorder} />
          <text x="162" y="54" textAnchor="middle" fill={C.pink} fontSize="13" fontWeight="700">× ぼんやり終わる着地</text>
          <rect x="46" y="78" width="232" height="78" rx="10" fill={C.white} stroke={C.pinkBorder} />
          <text x="162" y="110" textAnchor="middle" fill={C.ink} fontSize="12">「まあ、人それぞれなので</text>
          <text x="162" y="132" textAnchor="middle" fill={C.ink} fontSize="12">よく分かりませんが以上です」</text>
          <text x="162" y="192" textAnchor="middle" fill={C.pink} fontSize="11">最初に伝えたテーマが宙に浮いてしまう</text>

          <rect x="340" y="26" width="276" height="206" rx="14" fill={C.peridotSoft} stroke={C.peridotBright} />
          <text x="478" y="54" textAnchor="middle" fill={C.peridot} fontSize="13" fontWeight="700">○ 最初の目的に戻る着地</text>
          <rect x="362" y="78" width="232" height="78" rx="10" fill={C.white} stroke={C.peridotBorder} />
          <text x="478" y="110" textAnchor="middle" fill={C.ink} fontSize="12" fontWeight="600">「まとめると〇〇が本質です。</text>
          <text x="478" y="132" textAnchor="middle" fill={C.ink} fontSize="12" fontWeight="600">まずは1つ試してみてください」</text>
          <text x="478" y="192" textAnchor="middle" fill={C.peridot} fontSize="11" fontWeight="600">要点と次の一歩がきれいにつながる</text>
        </g>
      );

    case 'BEGINNER_ROADMAP':
      return (
        <g>
          <text x="320" y="26" textAnchor="middle" fill={C.gunjo} fontSize="13" fontWeight="700">
            はじめてでも無理なく登れる「4段階の階段ステップ」
          </text>
          {[
            { x: 24, y: 156, h: 64, step: 'STEP 1', title: 'スライドを見る', sub: '図解で原理を知る', bg: C.gunjoSoft, bd: C.gunjo },
            { x: 176, y: 124, h: 96, step: 'STEP 2', title: '100問ドリル', sub: '選んで感覚をつかむ', bg: C.peridotSoft, bd: C.peridot },
            { x: 328, y: 92, h: 128, step: 'STEP 3', title: '順番パズル', sub: '並べ方を身につける', bg: C.pinkSoft, bd: C.pink },
            { x: 480, y: 60, h: 160, step: 'STEP 4', title: 'お題実践', sub: '自由に書いて比較', bg: C.gunjoSoft, bd: C.gunjoMid },
          ].map((s) => (
            <g key={s.step}>
              <rect x={s.x} y={s.y} width="136" height={s.h} rx="12" fill={s.bg} stroke={s.bd} strokeWidth="1.8" />
              <rect x={s.x + 28} y={s.y + 10} width="80" height="20" rx="10" fill={s.bd} />
              <text x={s.x + 68} y={s.y + 24} textAnchor="middle" fill={C.white} fontSize="10" fontWeight="700">{s.step}</text>
              <text x={s.x + 68} y={s.y + 46} textAnchor="middle" fill={C.ink} fontSize="12" fontWeight="700">{s.title}</text>
              <text x={s.x + 68} y={s.y + s.h - 10} textAnchor="middle" fill={s.bd} fontSize="10" fontWeight="600">{s.sub}</text>
            </g>
          ))}
          <text x="320" y="244" textAnchor="middle" fill={C.muted} fontSize="11">時間制限や文字数制限はありません。1段階ずつ自分のペースで進めます</text>
        </g>
      );

    case 'LISTENER_LOAD_METER':
      return (
        <g>
          <text x="320" y="34" textAnchor="middle" fill={C.gunjo} fontSize="13" fontWeight="700">聞き手の頭の「処理負担」を下げる工夫</text>
          <rect x="44" y="64" width="552" height="62" rx="10" fill={C.pinkSoft} stroke={C.pinkBorder} />
          <text x="78" y="99" textAnchor="middle" fill={C.pink} fontSize="12" fontWeight="700">負担 大</text>
          <rect x="130" y="80" width="388" height="28" rx="6" fill={C.pinkBright} />
          <text x="324" y="99" textAnchor="middle" fill={C.white} fontSize="11" fontWeight="700">前置きなし ＋ 身内語 ＋ つなぎ言葉なし</text>

          <rect x="44" y="144" width="552" height="62" rx="10" fill={C.peridotSoft} stroke={C.peridotBright} />
          <text x="78" y="179" textAnchor="middle" fill={C.peridot} fontSize="12" fontWeight="700">負担 小</text>
          <rect x="130" y="160" width="188" height="28" rx="6" fill={C.peridot} />
          <text x="224" y="179" textAnchor="middle" fill={C.white} fontSize="11" fontWeight="700">地図 ＋ 身近なたとえ ＋ 標識</text>
          <text x="456" y="179" textAnchor="middle" fill={C.peridot} fontSize="11.5" fontWeight="700">楽に映像が浮かぶ！</text>
        </g>
      );

    default:
      return null;
  }
}
