import type { FrameworkId, MasterFramework, SelectPreset } from '../types/app';

export const MASTER_FRAMEWORKS: readonly MasterFramework[] = [
  {
    id: 'FW_3POINT',
    code: '型1',
    title: '3ポイント整理型',
    storytellerStyle: '解説プレゼンタータイプ（整理・プレゼン型）',
    storytellerNote:
      '最初に「全体像とポイント数」を宣言して相手の頭に整理棚を作り、核心をひとことで伝えてから3つの要素をテンポよく並べる王道の解説スタイルです。',
    whenToUse: '複数の理由やコツを、聞き手が迷わない地図を渡しながら整理したいとき',
    description:
      '最初に「全体像と数」を示し、ひとことで本質を言ったあと、3つの要素を並べてまとめで締める型です。',
    diagramId: 'FW_3POINT_FLOW',
    steps: [
      {
        stepIndex: 0,
        roleName: '全体像と数',
        imageGoal: '今から何の話が始まり、いくつポイントがあるかの「地図」を浮かべてもらう',
        recommendedMaxChars: 55,
        requiredConnectors: ['3つ', '3点', 'ポイントは', '結論から言うと'],
        defaultPurpose: '話のテーマとポイントの総数（3つ）を最初に宣言するため',
        defaultEffect: '聞き手の頭の中に「3つの整理棚」ができ、途中で迷子になりにくくなる',
      },
      {
        stepIndex: 1,
        roleName: '核心のひとこと',
        imageGoal: '細部に入る前に、もっとも大事な芯のイメージを1つだけ掴んでもらう',
        recommendedMaxChars: 55,
        requiredConnectors: ['要するに', '一言でいうと', 'つまり', '核心は'],
        defaultPurpose: '3つの詳細に入る前に、もっとも伝えたい芯を1行で言い切るため',
        defaultEffect: '「要は何の話か」の軸が固定され、あとに続く3要素の理解が一気に速くなる',
      },
      {
        stepIndex: 2,
        roleName: '3つの要素',
        imageGoal: '予告した3つの要素を同じ粒度で並べ、頭の中の棚に収めてもらう',
        recommendedMaxChars: 80,
        requiredConnectors: ['1つ目', '2つ目', 'まず', '次に', '最後に'],
        defaultPurpose: '最初に予告した3つの棚へ、同じ粒度で具体策を1つずつ収めるため',
        defaultEffect: '順番の番号が見えることで、聞き手が頭の中でリズムよく情景を整理できる',
      },
      {
        stepIndex: 3,
        roleName: 'まとめ',
        imageGoal: '最初の核心に結び直し、全体が1本の線として残るようにする',
        recommendedMaxChars: 55,
        requiredConnectors: ['だからこそ', 'まとめると', 'つまり', '結局'],
        defaultPurpose: '3つの要素を最初の核心へ結び直して、話全体を1本に回収するため',
        defaultEffect: '「結局これだけ覚えればいい」という明快な着地感が相手の記憶に残る',
      },
    ],
  },
  {
    id: 'FW_LABELING',
    code: '型2',
    title: '条件分け説明型',
    storytellerStyle: '論点整理タイプ（前提切り分け・ロジカル型）',
    storytellerNote:
      '曖昧なまま議論せず、まず「そもそも何の話か」の前提を固定したうえで、パターンAとパターンBに切り分けて合理的な結論へ導くスタイルです。',
    whenToUse: '状況によって答えが変わる話題を、2つのケースに分けてすっきり整理したいとき',
    description:
      'まず前提の言葉や条件をそろえ、ケースAとケースBを切り分けて、それぞれに合った結論を示す型です。',
    diagramId: 'FW_LABELING_FLOW',
    steps: [
      {
        stepIndex: 0,
        roleName: '前提のそろえ',
        imageGoal: '何についての話なのか、同じ土台と前提を頭の中に作ってもらう',
        recommendedMaxChars: 55,
        requiredConnectors: ['そもそも', '前提として', '定義すると', '基本的に'],
        defaultPurpose: '言葉の意味や判断の土俵を最初にそろえて、認識のズレを防ぐため',
        defaultEffect: '聞き手と話し手が同じスタートラインに立ち、後の比較がすっと入ってくる',
      },
      {
        stepIndex: 1,
        roleName: 'パターンA',
        imageGoal: '1つ目の条件に当てはまる場面を具体的に思い浮かべてもらう',
        recommendedMaxChars: 65,
        requiredConnectors: ['もし', 'の場合', 'であれば', 'パターンA'],
        defaultPurpose: '1つ目の条件（成立側・Aのケース）の場面をはっきり切り出すため',
        defaultEffect: '聞き手が「こういう状況ならこうなる」と具体的な1場面を映像で描ける',
      },
      {
        stepIndex: 2,
        roleName: 'パターンB',
        imageGoal: '対照となるもう1つの場面を並べて、違いをはっきり見てもらう',
        recommendedMaxChars: 65,
        requiredConnectors: ['一方で', '逆に', 'そうでないなら', '他方'],
        defaultPurpose: '対照となる2つ目の条件（Bのケース）を並べて比較軸を作るため',
        defaultEffect: 'AとBの対比が頭の中に並び、「状況によって違いがある」ことが明快になる',
      },
      {
        stepIndex: 3,
        roleName: '結論',
        imageGoal: '2つの違いを踏まえて、どう選び・判断すればよいかを納得してもらう',
        recommendedMaxChars: 55,
        requiredConnectors: ['なので', 'したがって', '結局', '要は'],
        defaultPurpose: '2つの分岐を踏まえたうえで、もっとも合理的な判断基準を示すため',
        defaultEffect: '「だからこう選べばいいのか」という納得感を持って話を終えられる',
      },
    ],
  },
  {
    id: 'FW_EPISODE',
    code: '型3',
    title: '出来事・気づき型',
    storytellerStyle: 'ストーリーテラータイプ（体験・落差型）',
    storytellerNote:
      '「最初は普通にこう思っていた」という日常の景色を丁寧に置いてから予想外の出来事を投下し、感情の揺れや気づきを経て教訓へ落とす語り口です。',
    whenToUse: '自分の体験談や失敗談を、背景を知らない相手にも情景が浮かぶように伝えたいとき',
    description:
      '最初の平穏な状況（背景）から予想外の出来事を出し、そのときの気づきを経て学びに着地する型です。',
    diagramId: 'FW_EPISODE_FLOW',
    steps: [
      {
        stepIndex: 0,
        roleName: '最初の状況（背景）',
        imageGoal: 'いつ・どこで・何をしようとしていたかの景色を頭に描いてもらう',
        recommendedMaxChars: 55,
        requiredConnectors: ['この前', '実は', '最初は', '普通に'],
        defaultPurpose: '事件が起きる前の「普通の期待や状況」を相手の頭に描くため',
        defaultEffect: '基準線となる日常の景色が浮かび、次の予想外への落差が際立つ',
      },
      {
        stepIndex: 1,
        roleName: '予想外の出来事',
        imageGoal: 'その状況が崩れた瞬間の違和感やハプニングを映像として見てもらう',
        recommendedMaxChars: 65,
        requiredConnectors: ['ところが', 'そしたら', 'いきなり', 'なんと'],
        defaultPurpose: '事前の期待が裏切られた「変化の瞬間」を鮮やかに見せるため',
        defaultEffect: '前の場面とのギャップが起き、聞き手の関心がぐっと引き寄せられる',
      },
      {
        stepIndex: 2,
        roleName: 'そのときの気づき',
        imageGoal: '当事者がどう感じ、何にハッとしたかを自分事として感じてもらう',
        recommendedMaxChars: 65,
        requiredConnectors: ['思わず', '正直', 'さすがに', 'そこで'],
        defaultPurpose: 'その瞬間に自分がどう反応し何に気づいたか、体温を乗せるため',
        defaultEffect: '出来事が単なる事実ではなく人間味のある体験として共感される',
      },
      {
        stepIndex: 3,
        roleName: '学びとまとめ',
        imageGoal: '単なる思い出話で終わらせず、相手にも持ち帰れる1つの教訓にする',
        recommendedMaxChars: 55,
        requiredConnectors: ['結局', 'おかげで', '二度と', 'という話'],
        defaultPurpose: '体験を「誰でも使える1つの学び・笑い」へ回収して着地するため',
        defaultEffect: '身内の思い出話で終わらず、聞いた相手にも役立つ教訓として残る',
      },
    ],
  },
  {
    id: 'FW_CAUSAL',
    code: '型4',
    title: '原因・対策整理型',
    storytellerStyle: '冷静分析タイプ（原因・対策整理型）',
    storytellerNote:
      '言い訳や感想から入らず「起きた事実」を直視し、直接の原因→根本の理由へと掘り下げて「次の1手」を明確に宣言する分析スタイルです。',
    whenToUse: 'うまくいかなかった出来事や課題を、感情ではなく原因と次の手へ整理したいとき',
    description:
      '起きた事実をそのまま置き、直接の原因から根本の理由へ掘り下げて、次の対策を1つに絞る型です。',
    diagramId: 'FW_CAUSAL_FLOW',
    steps: [
      {
        stepIndex: 0,
        roleName: '起きた事実',
        imageGoal: '言い訳を混ぜず、何が起きたのかという客観的な場面を共有する',
        recommendedMaxChars: 50,
        requiredConnectors: ['結果として', '今回は', '事実は', 'まず'],
        defaultPurpose: '感情や言い訳を省き、起きた結果の事実だけを正確に共有するため',
        defaultEffect: '聞き手が偏見なく状況を受け止め、冷静な原因分析に集中できる',
      },
      {
        stepIndex: 1,
        roleName: '直接の原因',
        imageGoal: 'その事実を引き起こした一番手前のきっかけを指し示す',
        recommendedMaxChars: 65,
        requiredConnectors: ['原因は', 'なぜなら', '直接的には', '理由は'],
        defaultPurpose: '結果に直結した一番手前の判断ミスやきっかけを特定するため',
        defaultEffect: '「どこでつまずいたか」の場面がピンポイントで相手に見える',
      },
      {
        stepIndex: 2,
        roleName: '根本の理由',
        imageGoal: 'さらに奥にある習慣や前提のズレまで掘り下げて納得してもらう',
        recommendedMaxChars: 70,
        requiredConnectors: ['さらに言うと', '根本的には', '背景には', 'そもそも'],
        defaultPurpose: '表面ミスの奥にある「習慣・設計・前提のズレ」を言語化するため',
        defaultEffect: '同じ失敗がなぜ繰り返されるかの構造が見え、深い納得感が生まれる',
      },
      {
        stepIndex: 3,
        roleName: '次の対策',
        imageGoal: 'これからどう変えるのか、具体的な行動の姿をイメージしてもらう',
        recommendedMaxChars: 55,
        requiredConnectors: ['次は', '今後は', '対策として', 'だからこそ'],
        defaultPurpose: '根本の理由を潰すための具体的な「次の一手」を1つ宣言するため',
        defaultEffect: '後ろ向きな反省で終わらず、前向きな改善行動の姿が頭に浮かぶ',
      },
    ],
  },
  {
    id: 'FW_LAYER',
    code: '型5',
    title: '表面・本質掘り下げ型',
    storytellerStyle: '構造考察タイプ（表層・深層掘り下げ型）',
    storytellerNote:
      '「パッと見はこう見える（表層）」をいったん認めたうえで、「しかし裏側を見るとこう動いている（深層）」と視点を一段深くし、本質を示す考察スタイルです。',
    whenToUse: '表面的な見方と本当の理由のギャップを伝えて、深い納得感を作りたいとき',
    description:
      'まず見立てを示し、表面に見える様子から奥にある仕組み・心理へと視点を移して本質をまとめる型です。',
    diagramId: 'FW_LAYER_FLOW',
    steps: [
      {
        stepIndex: 0,
        roleName: 'まず結論',
        imageGoal: 'この話題をどう捉えると見え方が変わるのか、最初の視点を渡す',
        recommendedMaxChars: 55,
        requiredConnectors: ['結論は', '実はこれ', '見立てとして', 'ポイントは'],
        defaultPurpose: 'このテーマを見るための「新しいレンズ（結論）」を最初に渡すため',
        defaultEffect: '「えっ、どういうこと？」と聞き手の関心が自然と立ち上がる',
      },
      {
        stepIndex: 1,
        roleName: '見た目の印象（表層）',
        imageGoal: '多くの人がパッと見で思い浮かべる一般的なイメージをいったん共有する',
        recommendedMaxChars: 65,
        requiredConnectors: ['表層では', '一見すると', '表面上は', 'パッと見は'],
        defaultPurpose: '世間でよく言われる「表面的な見え方」をいったん共感して置くため',
        defaultEffect: '「たしかに普通はそう見えるよね」と相手の心を受け止めて安心させる',
      },
      {
        stepIndex: 2,
        roleName: '奥にある理由（深層）',
        imageGoal: '見た目の裏で動いている仕組みや気持ちを浮かび上がらせる',
        recommendedMaxChars: 75,
        requiredConnectors: ['しかし深層では', '裏側を見ると', '実は裏では', '構造的には'],
        defaultPurpose: '表層の奥で動いている心理や仕組みのレイヤーへ視点を潜らせるため',
        defaultEffect: '表と裏の対比が生まれ、ものごとの仕組みが立体的に見えてくる',
      },
      {
        stepIndex: 3,
        roleName: '本質のまとめ',
        imageGoal: '表と裏をつなげて、一番伝えたい本質をすっきり残す',
        recommendedMaxChars: 60,
        requiredConnectors: ['本質は', 'つまり', '要するに', 'だからこそ'],
        defaultPurpose: '表層と深層を1つに統合して、見方が変わる本質を言葉にするため',
        defaultEffect: '「そういう構造だったのか」と世界の見え方が変わる納得感が残る',
      },
    ],
  },
  {
    id: 'FW_VIDEO_INTRO',
    code: '型6',
    title: 'はじめての相手向け導入型',
    storytellerStyle: '対談番組の進行役タイプ（初見導入型）',
    storytellerNote:
      '「なぜ今日この場を設けたか（経緯と目的）」でテーマの地図を渡し、専門的な話を身近なたとえに翻訳してから具体例と次の一歩へつなぐ丁寧な進行スタイルです。',
    whenToUse: '前提や背景をまったく知らない相手に向けて、ゼロから分かりやすく伝えたいとき',
    description:
      '最初に背景と目的を伝えて安心させ、身近なたとえでイメージを湧かせてから中身とまとめへ進む型です。',
    diagramId: 'FW_INTRO_FLOW',
    steps: [
      {
        stepIndex: 0,
        roleName: '背景と目的',
        imageGoal: 'なぜこの話をするのか・何を持ち帰れるのかを最初に示し、迷子を防ぐ',
        recommendedMaxChars: 60,
        requiredConnectors: ['今回は', '経緯としては', '目的は', 'きっかけは'],
        defaultPurpose: 'この場を設けた背景・テーマ・目的を最初に明示して迷子を防ぐため',
        defaultEffect: '初めて聞く相手でも「今なんのためにこの話を聞くのか」がすぐ分かる',
      },
      {
        stepIndex: 1,
        roleName: '身近なたとえ',
        imageGoal: '専門語や内輪の事情を、相手が日常で知っている光景に置き換えて映像化する',
        recommendedMaxChars: 65,
        requiredConnectors: ['例えるなら', '同じくらい', '要するに', '言い換えると'],
        defaultPurpose: '難しい内容や前提を、日常の身近な光景へ置き換えて映像化するため',
        defaultEffect: '前提知識がゼロでも「ああ、それと同じか」と一瞬で頭に絵が浮かぶ',
      },
      {
        stepIndex: 2,
        roleName: '具体的な中身',
        imageGoal: 'たとえでできたイメージに沿って、実際の具体例や流れをはめ込む',
        recommendedMaxChars: 75,
        requiredConnectors: ['具体的には', '例えば', '流れとしては', 'ポイントは'],
        defaultPurpose: 'たとえで作ったイメージに沿って、実際の行動や中身をはめ込むため',
        defaultEffect: '土台ができているため、具体的な内容が無理なく頭の中に定着する',
      },
      {
        stepIndex: 3,
        roleName: 'まとめと次の一歩',
        imageGoal: '話の要点を1つに結び、相手が次に何をすればよいかまで描く',
        recommendedMaxChars: 60,
        requiredConnectors: ['まとめると', '今後は', '次回は', '最後に'],
        defaultPurpose: '今日の要点を1行にまとめ、相手が次に取る小さな一歩を示すため',
        defaultEffect: '聞き終えたあとにモヤッとせず、具体的な行動イメージが残る',
      },
    ],
  },
];

export const FRAMEWORK_MAP: Record<FrameworkId, MasterFramework> = MASTER_FRAMEWORKS.reduce(
  (acc, fw) => {
    acc[fw.id] = fw;
    return acc;
  },
  {} as Record<FrameworkId, MasterFramework>
);

export const AUDIENCE_PRESETS: readonly SelectPreset[] = [
  {
    id: 'BEGINNER',
    label: '前提をまったく知らない初見の相手',
    description: '内輪の背景や固有名詞を出さず、ゼロから背景とたとえを補って伝えます。',
  },
  {
    id: 'BUSY',
    label: '忙しくて全体像を早く知りたい相手',
    description: '結論と全体図を最初に置き、枝葉を削って短い文で骨組みを届けます。',
  },
  {
    id: 'NON_EXPERT',
    label: '専門用語に慣れていない相手',
    description: '難しい言葉を日常の身近なモノや行動に言い換えてイメージを作ります。',
  },
  {
    id: 'STEP_BY_STEP',
    label: '理由や順番に納得してから動きたい相手',
    description: '事実→理由→まとめのつながりを丁寧に並べて疑問を残さないようにします。',
  },
];

export const PURPOSE_PRESETS: readonly SelectPreset[] = [
  {
    id: 'UNRAVEL',
    label: 'この問題の原因や構造を解き明かす',
    description: '表面の現象だけでなく「なぜそうなるのか」の仕組みを整理して伝えます。',
  },
  {
    id: 'NEW_ANGLE',
    label: 'いつもの見方に新しい視点を加える',
    description: '常識とは違う角度から光を当て、ものの見え方を広げます。',
  },
  {
    id: 'ESSENCE_CORE',
    label: '「本質はどこか」を分かりやすく掘り下げる',
    description: '枝葉の情報を削り、一番大事な芯を1つだけ取り出して見せます。',
  },
  {
    id: 'IMAGE_INTRO',
    label: '初見の相手に全体像とイメージを届ける',
    description: '背景から身近なたとえへとつなぎ、頭に映像が浮かぶ入口を作ります。',
  },
  {
    id: 'EXPERIENCE_LESSON',
    label: '体験の学びを再現できる知恵として渡す',
    description: '自分の出来事を相手も活かせる1つの教訓へ翻訳して共有します。',
  },
];

export const CRITERIA_PRESETS: readonly SelectPreset[] = [
  {
    id: 'CRIT_CAUSE_LINE',
    label: '背景と本質が1本の線でつながって見える状態',
    description: '途中で迷子にならず「だからこうなるのか」と流れが見える状態です。',
  },
  {
    id: 'CRIT_SCENE',
    label: '相手の頭の中に具体的な場面やたとえが浮かぶ状態',
    description: '抽象的な感想で終わらず、日常の光景として再生できる状態です。',
  },
  {
    id: 'CRIT_NO_INSIDER',
    label: '身内前提がなく、誰が読んでも同じ理解ができる状態',
    description: '知らない言葉や固有名詞で立ち止まらず最後まで読める状態です。',
  },
  {
    id: 'CRIT_NEXT_STEP',
    label: '要点が1つ残り、次の行動や判断が決まる状態',
    description: '読み終えたあとに「まずはこれをやってみよう」と動ける状態です。',
  },
];

export const WRITE_CHECK_ITEMS: readonly string[] = [
  '最初に「何の話か・目的は何か」の全体像（地図）を置いたか',
  '身内だけの前提や略語を避け、相手の頭にイメージが湧く言葉にしたか',
  '各パートの順番とつなぎ言葉が自然につながり、読み手が迷子にならないか',
  '最後に最初の目的へ戻り、達成基準に合う着地になっているか',
];
