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

export function renderConceptDiagram(id: DiagramId): ReactNode | null {
  switch (id) {
    case 'IMG_VS_INFO':
      return (
        <g>
          <text x="320" y="26" textAnchor="middle" fill={C.gunjo} fontSize="13" fontWeight="700">
            伝え方の比較：情報の放出 vs 相手の頭に映像をつくる構成
          </text>
          {/* Lane 1: NG */}
          <rect x="24" y="42" width="592" height="90" rx="12" fill={C.pinkSoft} stroke={C.pinkBorder} />
          <rect x="38" y="54" width="118" height="24" rx="6" fill={C.pink} />
          <text x="97" y="70" textAnchor="middle" fill={C.white} fontSize="11" fontWeight="700">× 情報の羅列</text>
          <rect x="38" y="88" width="170" height="32" rx="6" fill={C.white} stroke={C.pinkBorder} />
          <text x="123" y="108" textAnchor="middle" fill={C.muted} fontSize="11">事実・専門語を順番なく出す</text>
          <path d="M214 104 L284 104" stroke={C.pinkBright} strokeWidth="2.5" strokeDasharray="5 3" />
          <text x="249" y="96" textAnchor="middle" fill={C.pink} fontSize="10" fontWeight="700">途切れる</text>
          <rect x="292" y="56" width="308" height="64" rx="8" fill={C.white} stroke={C.pink} strokeWidth="1.5" />
          <text x="446" y="82" textAnchor="middle" fill={C.pink} fontSize="12" fontWeight="700">相手の頭の中：真っ白（映像が浮かばない）</text>
          <text x="446" y="102" textAnchor="middle" fill={C.muted} fontSize="10.5">記憶に残らず「結局なにが大事？」で終わる</text>

          {/* Lane 2: OK */}
          <rect x="24" y="148" width="592" height="92" rx="12" fill={C.peridotSoft} stroke={C.peridotBright} strokeWidth="1.5" />
          <rect x="38" y="160" width="118" height="24" rx="6" fill={C.gunjo} />
          <text x="97" y="176" textAnchor="middle" fill={C.white} fontSize="11" fontWeight="700">○ イメージ構成</text>
          <rect x="38" y="194" width="170" height="32" rx="6" fill={C.white} stroke={C.gunjoBorder} />
          <text x="123" y="214" textAnchor="middle" fill={C.gunjo} fontSize="11" fontWeight="600">全体像 ＋ 身近な場面 ＋ 順番</text>
          <path d="M214 210 L284 210" stroke={C.peridot} strokeWidth="3" />
          <polygon points="280,204 290,210 280,216" fill={C.peridot} />
          <rect x="292" y="162" width="308" height="64" rx="8" fill={C.white} stroke={C.peridot} strokeWidth="1.8" />
          <text x="446" y="188" textAnchor="middle" fill={C.peridot} fontSize="12" fontWeight="700">相手の頭の中：具体的な映像がくっきり再生！</text>
          <text x="446" y="208" textAnchor="middle" fill={C.ink} fontSize="10.5">「なるほど、こういう場面か！」と納得して残る</text>
        </g>
      );

    case 'ABSTRACT_VS_SCENE':
      return (
        <g>
          <text x="320" y="26" textAnchor="middle" fill={C.gunjo} fontSize="13" fontWeight="700">
            対照表：抽象的な感想 vs 場面が見える描写
          </text>
          {/* Table Header */}
          <rect x="24" y="42" width="592" height="30" rx="6" fill={C.gunjo} />
          <text x="114" y="61" textAnchor="middle" fill={C.white} fontSize="11" fontWeight="700">伝えたいこと</text>
          <text x="304" y="61" textAnchor="middle" fill={C.pinkBorder} fontSize="11" fontWeight="700">× 感想の単語だけ</text>
          <text x="504" y="61" textAnchor="middle" fill={C.peridotBorder} fontSize="11" fontWeight="700">○ 場面・時間・動作を見せる</text>
          <line x1="200" y1="42" x2="200" y2="232" stroke={C.line} />
          <line x1="400" y1="42" x2="400" y2="232" stroke={C.line} />

          {[
            { y: 74, label: '道具の良さ', ng: 'すごく便利で優秀！', ok: '30分の作業が3分で終わる' },
            { y: 126, label: '作業の大変さ', ng: 'とにかくヤバかった', ok: '3階まで20箱を階段で運んだ' },
            { y: 178, label: 'お店の雰囲気', ng: '最高に居心地がいい', ok: '席が広く静かなピアノが流れる' },
          ].map((row, idx) => (
            <g key={row.label}>
              <rect x="24" y={row.y} width="592" height="50" fill={idx % 2 === 0 ? C.white : '#F8FAFC'} stroke={C.line} strokeWidth="0.8" />
              <text x="112" y={row.y + 30} textAnchor="middle" fill={C.gunjo} fontSize="11.5" fontWeight="700">{row.label}</text>
              <text x="300" y={row.y + 30} textAnchor="middle" fill={C.pink} fontSize="11">{row.ng}</text>
              <text x="508" y={row.y + 30} textAnchor="middle" fill={C.peridot} fontSize="11" fontWeight="700">{row.ok}</text>
            </g>
          ))}
          <text x="320" y="249" textAnchor="middle" fill={C.muted} fontSize="10.5">数字や動きを入れるだけで、相手の頭にそのまま映像が映ります</text>
        </g>
      );

    case 'METAPHOR_BRIDGE':
      return (
        <g>
          <text x="320" y="28" textAnchor="middle" fill={C.gunjo} fontSize="13" fontWeight="700">
            たとえの仕組み：未知の話を「相手が知っている日常」へつなぐ
          </text>
          <rect x="24" y="60" width="168" height="136" rx="14" fill={C.gunjoSoft} stroke={C.gunjoBorder} strokeWidth="1.5" />
          <text x="108" y="90" textAnchor="middle" fill={C.gunjo} fontSize="12" fontWeight="700">伝えたい新しい話</text>
          <rect x="40" y="108" width="136" height="62" rx="8" fill={C.white} stroke={C.gunjoBorder} />
          <text x="108" y="134" textAnchor="middle" fill={C.ink} fontSize="11" fontWeight="600">相手にとって未知</text>
          <text x="108" y="152" textAnchor="middle" fill={C.muted} fontSize="10">（仕組み・専門内容）</text>

          <path d="M198 124 Q320 44 442 124" fill="none" stroke={C.peridotBright} strokeWidth="5" />
          <rect x="226" y="48" width="188" height="46" rx="23" fill={C.peridot} />
          <text x="320" y="69" textAnchor="middle" fill={C.white} fontSize="12" fontWeight="700">身近なたとえの橋</text>
          <text x="320" y="85" textAnchor="middle" fill={C.peridotSoft} fontSize="10">「例えるなら〇〇と同じ」</text>

          <rect x="230" y="148" width="180" height="64" rx="10" fill={C.pinkSoft} stroke={C.pinkBorder} />
          <text x="320" y="172" textAnchor="middle" fill={C.pink} fontSize="11" fontWeight="700">選ぶ基準</text>
          <text x="320" y="192" textAnchor="middle" fill={C.ink} fontSize="10.5">相手が日常で確実に見た光景か？</text>

          <rect x="448" y="60" width="168" height="136" rx="14" fill={C.peridotSoft} stroke={C.peridotBright} strokeWidth="1.5" />
          <text x="532" y="90" textAnchor="middle" fill={C.peridot} fontSize="12" fontWeight="700">相手の頭にある記憶</text>
          <rect x="464" y="108" width="136" height="62" rx="8" fill={C.white} stroke={C.peridotBorder} />
          <text x="532" y="134" textAnchor="middle" fill={C.ink} fontSize="11" fontWeight="600">机・料理・電車など</text>
          <text x="532" y="152" textAnchor="middle" fill={C.peridot} fontSize="10" fontWeight="600">一瞬で映像がつながる</text>
        </g>
      );

    case 'FOUR_PART_BLUEPRINT':
      return (
        <g>
          <text x="320" y="30" textAnchor="middle" fill={C.gunjo} fontSize="13" fontWeight="700">聞き手が迷子にならない「4パートのタイムライン」</text>
          <line x1="60" y1="62" x2="580" y2="62" stroke={C.gunjoBorder} strokeWidth="4" />
          {[
            { x: 24, num: '1', title: '入口・全体像', sub: '何の話かの地図', fill: C.gunjoSoft, stroke: C.gunjo, text: C.gunjo },
            { x: 176, num: '2', title: '核心・たとえ', sub: '一番大事な映像', fill: C.peridotSoft, stroke: C.peridot, text: C.peridot },
            { x: 328, num: '3', title: '具体的な中身', sub: '映像に沿う事実', fill: C.gunjoSoft, stroke: C.gunjoMid, text: C.gunjoMid },
            { x: 480, num: '4', title: 'まとめ・着地', sub: '持ち帰る1点', fill: C.pinkSoft, stroke: C.pink, text: C.pink },
          ].map((box) => (
            <g key={box.num}>
              <circle cx={box.x + 68} cy="62" r="14" fill={box.stroke} />
              <text x={box.x + 68} y="66" textAnchor="middle" fill={C.white} fontSize="12" fontWeight="700">{box.num}</text>
              <rect x={box.x} y="92" width="136" height="114" rx="12" fill={box.fill} stroke={box.stroke} strokeWidth="1.6" />
              <text x={box.x + 68} y="132" textAnchor="middle" fill={C.ink} fontSize="13" fontWeight="700">{box.title}</text>
              <text x={box.x + 68} y="160" textAnchor="middle" fill={box.text} fontSize="11" fontWeight="600">{box.sub}</text>
            </g>
          ))}
          <text x="320" y="236" textAnchor="middle" fill={C.muted} fontSize="11">前から順番に土台を積むため、書く人も読む人も迷いません</text>
        </g>
      );

    case 'MAP_BEFORE_DETAIL':
      return (
        <g>
          {/* Left: No Hierarchy */}
          <rect x="20" y="20" width="265" height="220" rx="14" fill={C.pinkSoft} stroke={C.pinkBorder} />
          <text x="152" y="46" textAnchor="middle" fill={C.pink} fontSize="12.5" fontWeight="700">× 階層がない話（迷子）</text>
          {[
            { cx: 80, cy: 96, t: '細部A' },
            { cx: 196, cy: 84, t: '用語B' },
            { cx: 118, cy: 152, t: '例外C' },
            { cx: 222, cy: 158, t: '事実D' },
          ].map((dot) => (
            <g key={dot.t}>
              <circle cx={dot.cx} cy={dot.cy} r="24" fill={C.white} stroke={C.pinkBright} strokeWidth="1.5" />
              <text x={dot.cx} y={dot.cy + 4} textAnchor="middle" fill={C.muted} fontSize="10.5">{dot.t}</text>
            </g>
          ))}
          <text x="152" y="216" textAnchor="middle" fill={C.pink} fontSize="11" fontWeight="600">親（全体像）がないと記憶が散らばる</text>

          {/* Right: Abstraction Hierarchy Tree */}
          <rect x="302" y="20" width="318" height="220" rx="14" fill={C.gunjoSoft} stroke={C.gunjoBorder} />
          <text x="461" y="44" textAnchor="middle" fill={C.gunjo} fontSize="12.5" fontWeight="700">○ 抽象 → 具体の階層ツリー</text>
          {/* Level 1: Root */}
          <rect x="366" y="56" width="190" height="32" rx="8" fill={C.gunjo} />
          <text x="461" y="76" textAnchor="middle" fill={C.white} fontSize="11" fontWeight="700">親：全体像（今日は3つの話）</text>
          {/* Tree Branches */}
          <path d="M461 88 L461 104 M368 104 L554 104 M368 104 L368 118 M461 104 L461 118 M554 104 L554 118" stroke={C.gunjoMid} strokeWidth="2" />
          {/* Level 2 */}
          {[
            { x: 324, t: '柱 1' },
            { x: 417, t: '柱 2' },
            { x: 510, t: '柱 3' },
          ].map((p) => (
            <g key={p.t}>
              <rect x={p.x} y="118" width="88" height="28" rx="6" fill={C.peridotSoft} stroke={C.peridot} strokeWidth="1.5" />
              <text x={p.x + 44} y="136" textAnchor="middle" fill={C.peridot} fontSize="11" fontWeight="700">{p.t}</text>
              <line x1={p.x + 44} y1="146" x2={p.x + 44} y2="162" stroke={C.peridot} strokeWidth="1.5" />
              <rect x={p.x + 4} y="162" width="80" height="26" rx="6" fill={C.white} stroke={C.gunjoBorder} />
              <text x={p.x + 44} y="179" textAnchor="middle" fill={C.ink} fontSize="10">具体例</text>
            </g>
          ))}
          <text x="461" y="218" textAnchor="middle" fill={C.gunjo} fontSize="11" fontWeight="600">親の枝にぶら下がるから忘れない！</text>
        </g>
      );

    case 'THREE_SHELVES':
      return (
        <g>
          <text x="320" y="26" textAnchor="middle" fill={C.gunjo} fontSize="13" fontWeight="700">階層収納モデル：「数は3つ」で頭に3つの棚ができる</text>
          <rect x="130" y="40" width="380" height="34" rx="10" fill={C.gunjo} />
          <text x="320" y="61" textAnchor="middle" fill={C.white} fontSize="12" fontWeight="700">最初の宣言：「ポイントは3つに絞れます」</text>
          <path d="M320 74 L320 92 M130 92 L510 92 M130 92 L130 108 M320 92 L320 108 M510 92 L510 108" stroke={C.gunjo} strokeWidth="2" />
          {[
            { x: 44, label: '棚 1', desc: '1つ目の要点', sub: '具体例を1つ', color: C.gunjoSoft, border: C.gunjo, tag: C.gunjo },
            { x: 234, label: '棚 2', desc: '2つ目の要点', sub: '具体例を1つ', color: C.peridotSoft, border: C.peridot, tag: C.peridot },
            { x: 424, label: '棚 3', desc: '3つ目の要点', sub: '具体例を1つ', color: C.pinkSoft, border: C.pink, tag: C.pink },
          ].map((shelf) => (
            <g key={shelf.label}>
              <rect x={shelf.x} y="108" width="172" height="106" rx="12" fill={shelf.color} stroke={shelf.border} strokeWidth="1.6" />
              <text x={shelf.x + 86} y="134" textAnchor="middle" fill={shelf.tag} fontSize="13" fontWeight="700">{shelf.label}：{shelf.desc}</text>
              <rect x={shelf.x + 20} y="150" width="132" height="44" rx="8" fill={C.white} stroke={shelf.border} />
              <text x={shelf.x + 86} y="176" textAnchor="middle" fill={C.ink} fontSize="11">{shelf.sub}</text>
            </g>
          ))}
          <text x="320" y="240" textAnchor="middle" fill={C.muted} fontSize="11">「あと何個聞けば終わるか」が見えると、聞く側の疲れが大きく減ります</text>
        </g>
      );

    case 'INSIDER_BLACKOUT':
      return (
        <g>
          <rect x="24" y="24" width="592" height="212" rx="14" fill={C.pinkSoft} stroke={C.pinkBorder} />
          <text x="320" y="54" textAnchor="middle" fill={C.pink} fontSize="13" fontWeight="700">なぜ「身内話」は相手の思考を止めてしまうのか？</text>
          <rect x="46" y="76" width="224" height="100" rx="10" fill={C.white} stroke={C.pinkBorder} />
          <text x="158" y="104" textAnchor="middle" fill={C.ink} fontSize="12" fontWeight="700">話し手の発言（身内前提）</text>
          <text x="158" y="128" textAnchor="middle" fill={C.pink} fontSize="11.5">「昨日また鈴木が例の件で</text>
          <text x="158" y="148" textAnchor="middle" fill={C.pink} fontSize="11.5">例のアレをやらかしてさ！」</text>

          <path d="M278 126 L354 126" stroke={C.pinkBright} strokeWidth="2.5" strokeDasharray="5 4" />
          <text x="316" y="114" textAnchor="middle" fill={C.pink} fontSize="11" fontWeight="700">映像が止まる</text>

          <rect x="362" y="76" width="232" height="100" rx="10" fill={C.white} stroke={C.pink} strokeWidth="1.5" />
          <text x="478" y="104" textAnchor="middle" fill={C.ink} fontSize="12" fontWeight="700">初見の相手の頭の中</text>
          <text x="478" y="128" textAnchor="middle" fill={C.muted} fontSize="11">鈴木？ 例の件？ アレ？</text>
          <text x="478" y="152" textAnchor="middle" fill={C.pink} fontSize="11" fontWeight="700">→ 真っ白になり「部外者だ」と感じる</text>

          <text x="320" y="210" textAnchor="middle" fill={C.ink} fontSize="11" fontWeight="600">共有されていない名前・略語・過去の前提は、相手の映像生成を止めてしまいます</text>
        </g>
      );

    case 'INSIDER_TRANSLATION':
      return (
        <g>
          <text x="320" y="26" textAnchor="middle" fill={C.gunjo} fontSize="13" fontWeight="700">
            言い換え早見表：身内語を「誰の頭にも映像が浮かぶ言葉」へ
          </text>
          {/* Table Header */}
          <rect x="24" y="42" width="592" height="30" rx="6" fill={C.gunjo} />
          <text x="108" y="61" textAnchor="middle" fill={C.white} fontSize="11" fontWeight="700">種別</text>
          <text x="272" y="61" textAnchor="middle" fill={C.pinkBorder} fontSize="11" fontWeight="700">× そのまま（NG）</text>
          <text x="488" y="61" textAnchor="middle" fill={C.peridotBorder} fontSize="11" fontWeight="700">○ 一般語への翻訳（OK）</text>
          <line x1="184" y1="42" x2="184" y2="232" stroke={C.line} />
          <line x1="364" y1="42" x2="364" y2="232" stroke={C.line} />

          {[
            { y: 74, type: '個人名', ng: '昨日、鈴木が…', ok: '昨日、職場の同僚が…' },
            { y: 126, type: '指示語', ng: '例の件でアレを…', ok: '会議前に資料を忘れて…' },
            { y: 178, type: '専門・略語', ng: 'ボトルネックが…', ok: '一番つっかえている場所が…' },
          ].map((row, idx) => (
            <g key={row.type}>
              <rect x="24" y={row.y} width="592" height="50" fill={idx % 2 === 0 ? C.white : '#F8FAFC'} stroke={C.line} strokeWidth="0.8" />
              <text x="104" y={row.y + 30} textAnchor="middle" fill={C.gunjo} fontSize="11.5" fontWeight="700">{row.type}</text>
              <text x="274" y={row.y + 30} textAnchor="middle" fill={C.pink} fontSize="11">{row.ng}</text>
              <text x="490" y={row.y + 30} textAnchor="middle" fill={C.peridot} fontSize="11" fontWeight="700">{row.ok}</text>
            </g>
          ))}
          <text x="320" y="249" textAnchor="middle" fill={C.muted} fontSize="10.5">自分の頭だけにある前提を「役割＋具体的行動」に直すのがコツです</text>
        </g>
      );

    case 'CONNECTOR_SIGNPOST':
      return (
        <g>
          <text x="320" y="26" textAnchor="middle" fill={C.gunjo} fontSize="13" fontWeight="700">
            つなぎ言葉の役割対応表（聞く側の負担を下げる道路標識）
          </text>
          <rect x="24" y="42" width="592" height="28" rx="6" fill={C.gunjo} />
          <text x="114" y="60" textAnchor="middle" fill={C.white} fontSize="11" fontWeight="700">つなぎ言葉</text>
          <text x="278" y="60" textAnchor="middle" fill={C.white} fontSize="11" fontWeight="700">次に来る内容</text>
          <text x="488" y="60" textAnchor="middle" fill={C.peridotBorder} fontSize="11" fontWeight="700">聞き手の頭の動き</text>
          <line x1="192" y1="42" x2="192" y2="236" stroke={C.line} />
          <line x1="364" y1="42" x2="364" y2="236" stroke={C.line} />

          {[
            { y: 72, w: '要するに', next: 'ひとことの要約・本質', head: '「ここが一番大事だ」と芯を掴む', fg: C.gunjo },
            { y: 112, w: '例えば', next: '身近な具体例・場面', head: '「具体的な絵」を頭で再生する', fg: C.peridot },
            { y: 152, w: '一方で', next: '逆の視点・別のケース', head: '「比べているな」と整理して聴く', fg: C.pink },
            { y: 192, w: 'まとめると', next: '結論と次の一歩', head: '「覚えればいい1点」を持ち帰る', fg: C.gunjoMid },
          ].map((r, idx) => (
            <g key={r.w}>
              <rect x="24" y={r.y} width="592" height="39" fill={idx % 2 === 0 ? C.white : '#F8FAFC'} stroke={C.line} strokeWidth="0.8" />
              <rect x="44" y={r.y + 7} width="128" height="25" rx="6" fill={r.fg} />
              <text x="108" y={r.y + 24} textAnchor="middle" fill={C.white} fontSize="11.5" fontWeight="700">{r.w}</text>
              <text x="278" y={r.y + 24} textAnchor="middle" fill={C.ink} fontSize="11" fontWeight="600">{r.next}</text>
              <text x="490" y={r.y + 24} textAnchor="middle" fill={r.fg} fontSize="11" fontWeight="600">{r.head}</text>
            </g>
          ))}
        </g>
      );

    case 'SUBTRACTION_PATH':
      return (
        <g>
          <text x="320" y="26" textAnchor="middle" fill={C.gunjo} fontSize="13" fontWeight="700">
            引き算のフィルター：枝葉を削って「1本の太い道」を通す
          </text>
          {/* Noisy inputs on left */}
          <rect x="24" y="48" width="180" height="36" rx="8" fill={C.pinkSoft} stroke={C.pinkBorder} />
          <text x="114" y="70" textAnchor="middle" fill={C.pink} fontSize="11">細かい例外・前置き</text>
          <rect x="24" y="98" width="180" height="44" rx="8" fill={C.gunjoSoft} stroke={C.gunjo} strokeWidth="1.8" />
          <text x="114" y="124" textAnchor="middle" fill={C.gunjo} fontSize="12" fontWeight="700">一番伝えたい太い幹</text>
          <rect x="24" y="156" width="180" height="36" rx="8" fill={C.pinkSoft} stroke={C.pinkBorder} />
          <text x="114" y="178" textAnchor="middle" fill={C.pink} fontSize="11">思いつきの余談・補足</text>

          {/* Filter Funnel */}
          <polygon points="224,44 352,92 352,148 224,196" fill={C.gunjoSoft} stroke={C.gunjo} strokeWidth="2" />
          <text x="288" y="116" textAnchor="middle" fill={C.gunjo} fontSize="12" fontWeight="700">引き算</text>
          <text x="288" y="134" textAnchor="middle" fill={C.muted} fontSize="10">枝葉を削る</text>

          {/* Clean single line output */}
          <path d="M356 120 L424 120" stroke={C.peridot} strokeWidth="5" />
          <polygon points="418,112 432,120 418,128" fill={C.peridot} />

          <rect x="436" y="70" width="180" height="100" rx="14" fill={C.peridotSoft} stroke={C.peridotBright} strokeWidth="2" />
          <text x="526" y="106" textAnchor="middle" fill={C.peridot} fontSize="13" fontWeight="700">1本の道が届く</text>
          <text x="526" y="130" textAnchor="middle" fill={C.ink} fontSize="11">迷わずイメージが湧く</text>
          <text x="526" y="150" textAnchor="middle" fill={C.muted} fontSize="10">※補足は聞かれたら足す</text>

          <text x="320" y="234" textAnchor="middle" fill={C.muted} fontSize="11">情報を足すより「主軸をくっきり残すために削る」ほうが伝わります</text>
        </g>
      );

    default:
      return null;
  }
}
