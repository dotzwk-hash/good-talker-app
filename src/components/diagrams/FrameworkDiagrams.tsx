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

export function renderFrameworkDiagram(id: DiagramId): ReactNode | null {
  switch (id) {
    case 'FW_3POINT_FLOW':
      // Hierarchical 3-Branch Tree
      return (
        <g>
          <text x="320" y="24" textAnchor="middle" fill={C.gunjo} fontSize="13" fontWeight="700">
            型1：3ポイント整理型（階層ツリー構造）
          </text>
          {/* Level 1 */}
          <rect x="190" y="36" width="260" height="28" rx="8" fill={C.gunjo} />
          <text x="320" y="54" textAnchor="middle" fill={C.white} fontSize="11" fontWeight="700">1. 全体像と数（「ポイントは3つ」）</text>
          <line x1="320" y1="64" x2="320" y2="76" stroke={C.gunjo} strokeWidth="2" />
          {/* Level 2 */}
          <rect x="190" y="76" width="260" height="28" rx="8" fill={C.peridotSoft} stroke={C.peridot} strokeWidth="1.5" />
          <text x="320" y="94" textAnchor="middle" fill={C.peridot} fontSize="11" fontWeight="700">2. 核心のひとこと（「要するに〜」）</text>
          {/* Branch lines to 3 items */}
          <path d="M320 104 L320 116 M120 116 L520 116 M120 116 L120 128 M320 116 L320 128 M520 116 L520 128" stroke={C.gunjoMid} strokeWidth="2" />
          {/* Level 3: 3 parallel elements */}
          {[
            { x: 36, t: '3-1. 1つ目' },
            { x: 236, t: '3-2. 2つ目' },
            { x: 436, t: '3-3. 3つ目' },
          ].map((item) => (
            <g key={item.t}>
              <rect x={item.x} y="128" width="168" height="36" rx="8" fill={C.gunjoSoft} stroke={C.gunjoBorder} />
              <text x={item.x + 84} y="150" textAnchor="middle" fill={C.gunjo} fontSize="11" fontWeight="700">{item.t}</text>
              <line x1={item.x + 84} y1="164" x2={item.x + 84} y2="178" stroke={C.pink} strokeWidth="1.5" />
            </g>
          ))}
          <line x1="120" y1="178" x2="520" y2="178" stroke={C.pink} strokeWidth="2" />
          <line x1="320" y1="178" x2="320" y2="192" stroke={C.pink} strokeWidth="2" />
          {/* Level 4 */}
          <rect x="170" y="192" width="300" height="32" rx="8" fill={C.pinkSoft} stroke={C.pink} strokeWidth="1.6" />
          <text x="320" y="212" textAnchor="middle" fill={C.pink} fontSize="11.5" fontWeight="700">4. まとめ（「だからこそ〜」で核心へ回収）</text>
          <text x="320" y="246" textAnchor="middle" fill={C.muted} fontSize="10.5">最初に3つの枝を見せてから並べるため、全体が見失われません</text>
        </g>
      );

    case 'FW_LABELING_FLOW':
      // True Branching Flowchart (Decision Diamond -> Left A / Right B -> Merge Conclusion)
      return (
        <g>
          <text x="320" y="24" textAnchor="middle" fill={C.gunjo} fontSize="13" fontWeight="700">
            型2：条件分け説明型（条件分岐フローチャート）
          </text>
          {/* Top Premise */}
          <rect x="190" y="38" width="260" height="30" rx="8" fill={C.gunjo} />
          <text x="320" y="57" textAnchor="middle" fill={C.white} fontSize="11" fontWeight="700">1. 前提のそろえ（「そもそも何で分けるか」）</text>
          <line x1="320" y1="68" x2="320" y2="80" stroke={C.gunjo} strokeWidth="2" />

          {/* Diamond Decision */}
          <polygon points="320,80 416,104 320,128 224,104" fill={C.peridotSoft} stroke={C.peridot} strokeWidth="1.8" />
          <text x="320" y="108" textAnchor="middle" fill={C.peridot} fontSize="11" fontWeight="700">条件で分ける</text>

          {/* Left Branch A */}
          <path d="M224 104 L132 104 L132 126" fill="none" stroke={C.gunjo} strokeWidth="2" />
          <rect x="36" y="126" width="196" height="44" rx="10" fill={C.gunjoSoft} stroke={C.gunjo} strokeWidth="1.5" />
          <text x="134" y="146" textAnchor="middle" fill={C.gunjo} fontSize="11.5" fontWeight="700">2. パターンA</text>
          <text x="134" y="162" textAnchor="middle" fill={C.ink} fontSize="10">「もし〜の場合」</text>

          {/* Right Branch B */}
          <path d="M416 104 L508 104 L508 126" fill="none" stroke={C.pink} strokeWidth="2" />
          <rect x="408" y="126" width="196" height="44" rx="10" fill={C.pinkSoft} stroke={C.pink} strokeWidth="1.5" />
          <text x="506" y="146" textAnchor="middle" fill={C.pink} fontSize="11.5" fontWeight="700">3. パターンB</text>
          <text x="506" y="162" textAnchor="middle" fill={C.ink} fontSize="10">「一方で〜の場合」</text>

          {/* Merge Bottom */}
          <path d="M134 170 L134 186 L506 186 L506 170 M320 186 L320 198" fill="none" stroke={C.muted} strokeWidth="2" />
          <rect x="170" y="198" width="300" height="32" rx="8" fill={C.peridot} />
          <text x="320" y="218" textAnchor="middle" fill={C.white} fontSize="11.5" fontWeight="700">4. 結論（「なので〜」で判断基準を示す）</text>
          <text x="320" y="249" textAnchor="middle" fill={C.muted} fontSize="10.5">2つの選択肢を左右に並べることで、聞き手が自分の場合を選べます</text>
        </g>
      );

    case 'FW_EPISODE_FLOW':
      // Timeline + Emotional Gap Curve
      return (
        <g>
          <text x="320" y="24" textAnchor="middle" fill={C.gunjo} fontSize="13" fontWeight="700">
            型3：出来事・気づき型（時間軸と落差のカーブ）
          </text>
          {/* Baseline */}
          <line x1="48" y1="138" x2="592" y2="138" stroke={C.line} strokeWidth="2" strokeDasharray="4 4" />
          {/* Curve showing flat start -> sudden drop/spike -> insight -> landing */}
          <path
            d="M60 138 L178 138 C220 138 242 66 296 66 C348 66 376 184 432 184 C484 184 510 116 574 116"
            fill="none"
            stroke={C.pinkBright}
            strokeWidth="4"
          />
          {[
            { cx: 88, cy: 138, num: '1. 最初の状況', desc: '普通の前提', ly: 170, bg: C.gunjo },
            { cx: 296, cy: 66, num: '2. 予想外！', desc: '落差・事件', ly: 48, bg: C.pink },
            { cx: 432, cy: 184, num: '3. 気づき', desc: '感情の揺れ', ly: 212, bg: C.gunjoMid },
            { cx: 562, cy: 116, num: '4. 学び', desc: '教訓に着地', ly: 92, bg: C.peridot },
          ].map((p) => (
            <g key={p.num}>
              <circle cx={p.cx} cy={p.cy} r="10" fill={p.bg} stroke={C.white} strokeWidth="2" />
              <text x={p.cx} y={p.ly} textAnchor="middle" fill={p.bg} fontSize="11.5" fontWeight="700">{p.num}</text>
              <text x={p.cx} y={p.ly + 14} textAnchor="middle" fill={C.muted} fontSize="10">{p.desc}</text>
            </g>
          ))}
          <text x="320" y="246" textAnchor="middle" fill={C.muted} fontSize="10.5">最初に「平らな基準線」を描くからこそ、予想外の山と谷が際立ちます</text>
        </g>
      );

    case 'FW_CAUSAL_FLOW':
      // Depth Drilling Hierarchy (Surface Fact -> Direct Cause -> Root Cause -> Next Action)
      return (
        <g>
          <text x="320" y="24" textAnchor="middle" fill={C.gunjo} fontSize="13" fontWeight="700">
            型4：原因・対策整理型（原因を下に掘り下げて対策へつなぐ）
          </text>
          {/* Left Vertical Drilling Stack */}
          <rect x="44" y="46" width="290" height="42" rx="10" fill={C.gunjoSoft} stroke={C.gunjo} strokeWidth="1.6" />
          <text x="189" y="71" textAnchor="middle" fill={C.gunjo} fontSize="12" fontWeight="700">1. 起きた事実（言い訳せず置く）</text>

          <path d="M189 88 L189 108" stroke={C.gunjoMid} strokeWidth="2.5" />
          <polygon points="183,104 195,104 189,112" fill={C.gunjoMid} />

          <rect x="44" y="112" width="290" height="44" rx="10" fill={C.pinkSoft} stroke={C.pink} strokeWidth="1.6" />
          <text x="189" y="138" textAnchor="middle" fill={C.pink} fontSize="12" fontWeight="700">2. 直接の原因（手前のきっかけ）</text>

          <path d="M189 156 L189 176" stroke={C.pink} strokeWidth="2.5" />
          <polygon points="183,172 195,172 189,180" fill={C.pink} />

          <rect x="44" y="180" width="290" height="46" rx="10" fill={C.gunjo} />
          <text x="189" y="207" textAnchor="middle" fill={C.white} fontSize="12" fontWeight="700">3. 根本の理由（奥の習慣・前提のズレ）</text>

          {/* Arrow to Action */}
          <path d="M340 203 L406 142" stroke={C.peridot} strokeWidth="3.5" />
          <polygon points="399,138 412,136 407,149" fill={C.peridot} />

          <rect x="412" y="74" width="200" height="128" rx="14" fill={C.peridotSoft} stroke={C.peridot} strokeWidth="2" />
          <text x="512" y="110" textAnchor="middle" fill={C.peridot} fontSize="13" fontWeight="700">4. 次の対策</text>
          <text x="512" y="136" textAnchor="middle" fill={C.ink} fontSize="11">根本理由を直す</text>
          <text x="512" y="156" textAnchor="middle" fill={C.ink} fontSize="11">具体的行動を1つ決める</text>
          <text x="512" y="182" textAnchor="middle" fill={C.peridot} fontSize="10.5" fontWeight="700">→ 同じミスが止まる</text>
        </g>
      );

    case 'FW_LAYER_FLOW':
      // Geological / Iceberg Cross-Section Layers
      return (
        <g>
          <text x="320" y="24" textAnchor="middle" fill={C.gunjo} fontSize="13" fontWeight="700">
            型5：表面・本質掘り下げ型（表層・深層の断面構造）
          </text>
          {/* Left Callout: Conclusion First */}
          <rect x="24" y="48" width="166" height="176" rx="14" fill={C.gunjo} />
          <text x="107" y="90" textAnchor="middle" fill={C.peridotBorder} fontSize="12" fontWeight="700">1. まず結論</text>
          <text x="107" y="122" textAnchor="middle" fill={C.white} fontSize="11">最初に「見立て」を</text>
          <text x="107" y="140" textAnchor="middle" fill={C.white} fontSize="11">渡して興味を引く</text>
          <text x="107" y="176" textAnchor="middle" fill={C.gunjoSoft} fontSize="10">「実はこれ〜です」</text>

          {/* Right Strata Cross Section */}
          <rect x="210" y="48" width="406" height="52" rx="10" fill={C.gunjoSoft} stroke={C.gunjoBorder} strokeWidth="1.5" />
          <text x="230" y="70" fill={C.gunjo} fontSize="12" fontWeight="700">2. 見た目の印象（表層）</text>
          <text x="230" y="88" fill={C.muted} fontSize="10.5">「一見すると〜」と普通の感覚にいったん共感する</text>

          <rect x="210" y="110" width="406" height="54" rx="10" fill={C.pinkSoft} stroke={C.pinkBorder} strokeWidth="1.5" />
          <text x="230" y="132" fill={C.pink} fontSize="12" fontWeight="700">3. 奥にある理由（深層）</text>
          <text x="230" y="150" fill={C.ink} fontSize="10.5">「しかし裏側を見ると〜」と隠れた心理・仕組みを見せる</text>

          <rect x="210" y="174" width="406" height="50" rx="10" fill={C.peridotSoft} stroke={C.peridot} strokeWidth="1.8" />
          <text x="230" y="196" fill={C.peridot} fontSize="12" fontWeight="700">4. 本質のまとめ</text>
          <text x="230" y="214" fill={C.ink} fontSize="10.5">表と裏を結び、「本質は〜」と新しい見え方を残す</text>
        </g>
      );

    case 'FW_INTRO_FLOW':
      // Timeline with Metaphor Bridge for First-Time Listeners
      return (
        <g>
          <text x="320" y="26" textAnchor="middle" fill={C.gunjo} fontSize="13" fontWeight="700">
            型6：はじめての相手向け導入型（迷子ゼロの進行タイムライン）
          </text>
          <line x1="64" y1="68" x2="576" y2="68" stroke={C.gunjoBorder} strokeWidth="4" />
          {[
            { x: 24, num: '1', name: '背景と目的', cue: '「今回は〜」', sub: '地図を渡す', bg: C.gunjo },
            { x: 176, num: '2', name: '身近なたとえ', cue: '「例えるなら〜」', sub: '日常の絵にする', bg: C.peridot },
            { x: 328, num: '3', name: '具体的な中身', cue: '「具体的には〜」', sub: '絵に当てはめる', bg: C.gunjoMid },
            { x: 480, num: '4', name: 'まとめと次へ', cue: '「まとめると〜」', sub: '次の一歩を示す', bg: C.pink },
          ].map((s) => (
            <g key={s.num}>
              <circle cx={s.x + 68} cy="68" r="14" fill={s.bg} />
              <text x={s.x + 68} y="72" textAnchor="middle" fill={C.white} fontSize="11" fontWeight="700">{s.num}</text>
              <rect x={s.x} y="96" width="136" height="120" rx="12" fill={C.white} stroke={s.bg} strokeWidth="1.6" />
              <text x={s.x + 68} y="124" textAnchor="middle" fill={C.ink} fontSize="12" fontWeight="700">{s.name}</text>
              <rect x={s.x + 12} y="138" width="112" height="28" rx="6" fill={C.gunjoSoft} />
              <text x={s.x + 68} y="156" textAnchor="middle" fill={s.bg} fontSize="10.5" fontWeight="700">{s.cue}</text>
              <text x={s.x + 68} y="194" textAnchor="middle" fill={C.muted} fontSize="10.5">{s.sub}</text>
            </g>
          ))}
          <text x="320" y="244" textAnchor="middle" fill={C.muted} fontSize="10.5">前提を知らない人でも「目的→たとえ→中身」の順なら安心できます</text>
        </g>
      );

    case 'STORYTELLER_IMPACT_MAP':
      return (
        <g>
          <text x="320" y="28" textAnchor="middle" fill={C.gunjo} fontSize="13" fontWeight="700">同じお題でも「語り手の型」で組み立てが変わる</text>
          <rect x="210" y="46" width="220" height="36" rx="18" fill={C.gunjo} />
          <text x="320" y="68" textAnchor="middle" fill={C.white} fontSize="12" fontWeight="700">1つの共通お題</text>

          <path d="M250 84 L120 120 M320 84 L320 120 M390 84 L520 120" stroke={C.gunjoMid} strokeWidth="2" />

          <rect x="26" y="122" width="184" height="104" rx="12" fill={C.gunjoSoft} stroke={C.gunjo} />
          <text x="118" y="150" textAnchor="middle" fill={C.gunjo} fontSize="12" fontWeight="700">解説・整理スタイル</text>
          <text x="118" y="176" textAnchor="middle" fill={C.ink} fontSize="10.5">3つの棚や条件分けで</text>
          <text x="118" y="196" textAnchor="middle" fill={C.ink} fontSize="10.5">全体像をすっきり見せる</text>

          <rect x="228" y="122" width="184" height="104" rx="12" fill={C.peridotSoft} stroke={C.peridot} />
          <text x="320" y="150" textAnchor="middle" fill={C.peridot} fontSize="12" fontWeight="700">体験・感情スタイル</text>
          <text x="320" y="176" textAnchor="middle" fill={C.ink} fontSize="10.5">背景から落差を見せて</text>
          <text x="320" y="196" textAnchor="middle" fill={C.ink} fontSize="10.5">情景に共感してもらう</text>

          <rect x="430" y="122" width="184" height="104" rx="12" fill={C.pinkSoft} stroke={C.pink} />
          <text x="522" y="150" textAnchor="middle" fill={C.pink} fontSize="12" fontWeight="700">対談・初見導入スタイル</text>
          <text x="522" y="176" textAnchor="middle" fill={C.ink} fontSize="10.5">目的と身近なたとえで</text>
          <text x="522" y="196" textAnchor="middle" fill={C.ink} fontSize="10.5">誰でも入れる入口を作る</text>
        </g>
      );

    case 'FILL_BRIDGE_VISUAL':
      return (
        <g>
          <text x="320" y="34" textAnchor="middle" fill={C.gunjo} fontSize="13" fontWeight="700">穴埋め練習：前後の文を「つなぎ言葉の橋」で結ぶ</text>
          <rect x="30" y="76" width="190" height="86" rx="12" fill={C.gunjoSoft} stroke={C.gunjoBorder} />
          <text x="125" y="112" textAnchor="middle" fill={C.gunjo} fontSize="12" fontWeight="700">前のパート</text>
          <text x="125" y="134" textAnchor="middle" fill={C.ink} fontSize="11">前提・事実・主張A</text>

          <rect x="242" y="88" width="156" height="62" rx="10" fill={C.peridotSoft} stroke={C.peridot} strokeWidth="2" strokeDasharray="5 3" />
          <text x="320" y="116" textAnchor="middle" fill={C.peridot} fontSize="12" fontWeight="700">[ つなぎ言葉 ]</text>
          <text x="320" y="134" textAnchor="middle" fill={C.muted} fontSize="10">関係性を示す合図</text>

          <rect x="420" y="76" width="190" height="86" rx="12" fill={C.pinkSoft} stroke={C.pinkBorder} />
          <text x="515" y="112" textAnchor="middle" fill={C.pink} fontSize="12" fontWeight="700">次のパート</text>
          <text x="515" y="134" textAnchor="middle" fill={C.ink} fontSize="11">具体例・逆視点・まとめ</text>

          <text x="320" y="212" textAnchor="middle" fill={C.muted} fontSize="11">前後の関係（言い換え／対比／具体化／まとめ）に合う言葉を選ぶ力が鍛わります</text>
        </g>
      );

    case 'REWRITE_BEFORE_AFTER':
      return (
        <g>
          <text x="320" y="26" textAnchor="middle" fill={C.gunjo} fontSize="13" fontWeight="700">
            書き換え比較表：伝わりにくい文 → イメージが湧く文
          </text>
          <rect x="24" y="42" width="592" height="28" rx="6" fill={C.gunjo} />
          <text x="104" y="60" textAnchor="middle" fill={C.white} fontSize="11" fontWeight="700">直した点</text>
          <text x="290" y="60" textAnchor="middle" fill={C.pinkBorder} fontSize="11" fontWeight="700">× 改善前（NG）</text>
          <text x="502" y="60" textAnchor="middle" fill={C.peridotBorder} fontSize="11" fontWeight="700">○ 改善後（OK）</text>
          <line x1="184" y1="42" x2="184" y2="226" stroke={C.line} />
          <line x1="398" y1="42" x2="398" y2="226" stroke={C.line} />

          {[
            { y: 72, k: '身内語', ng: '田中がアレを忘れて…', ok: '職場の同僚が会議資料を忘れて…' },
            { y: 122, k: '抽象感想', ng: 'とにかく最高に快適！', ok: '30分の床拭きが5分で終わる' },
            { y: 172, k: '地図不足', ng: 'まず右上を押して…', ok: '通知を消す2手順。まず右上を…' },
          ].map((row, idx) => (
            <g key={row.k}>
              <rect x="24" y={row.y} width="592" height="50" fill={idx % 2 === 0 ? C.white : '#F8FAFC'} stroke={C.line} strokeWidth="0.8" />
              <text x="104" y={row.y + 30} textAnchor="middle" fill={C.gunjo} fontSize="11.5" fontWeight="700">{row.k}</text>
              <text x="290" y={row.y + 30} textAnchor="middle" fill={C.pink} fontSize="11">{row.ng}</text>
              <text x="508" y={row.y + 30} textAnchor="middle" fill={C.peridot} fontSize="11" fontWeight="700">{row.ok}</text>
            </g>
          ))}
        </g>
      );

    case 'ORDER_FLOW_CHECK':
      return (
        <g>
          <text x="320" y="28" textAnchor="middle" fill={C.gunjo} fontSize="13" fontWeight="700">並び替えの原則：前のパートが「次のパートの土台」になる</text>
          {[
            { y: 48, step: '1番目', text: '土台（全体像・背景・前提）を置く', bg: C.gunjoSoft, fg: C.gunjo },
            { y: 96, step: '2番目', text: '土台の上で「中心・たとえ・変化」を見せる', bg: C.peridotSoft, fg: C.peridot },
            { y: 144, step: '3番目', text: '具体的な中身や気づきを展開する', bg: C.gunjoSoft, fg: C.gunjoMid },
            { y: 192, step: '4番目', text: '1番目と結び直して結論・次の一歩で締める', bg: C.pinkSoft, fg: C.pink },
          ].map((row) => (
            <g key={row.step}>
              <rect x="48" y={row.y} width="544" height="38" rx="9" fill={row.bg} stroke={row.fg} strokeWidth="1.4" />
              <rect x="58" y={row.y + 7} width="64" height="24" rx="6" fill={row.fg} />
              <text x="90" y={row.y + 23} textAnchor="middle" fill={C.white} fontSize="11" fontWeight="700">{row.step}</text>
              <text x="142" y={row.y + 23} fill={C.ink} fontSize="12" fontWeight="600">{row.text}</text>
            </g>
          ))}
        </g>
      );

    default:
      return null;
  }
}
