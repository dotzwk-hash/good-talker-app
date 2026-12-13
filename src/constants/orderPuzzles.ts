import type { OrderPuzzleItem } from '../types/app';

export const ORDER_PUZZLES: readonly OrderPuzzleItem[] = [
  // FW_3POINT x 2
  {
    id: 'PUZ_3P_01',
    frameworkId: 'FW_3POINT',
    topicTitle: '朝の時間を有効に使う3つの工夫',
    situation: '生活リズムを整えたい友人に、気合いではなく仕組みのコツを説明する流れ',
    diagramId: 'FW_3POINT_FLOW',
    cards: [
      {
        id: 'p1_c0',
        roleName: '全体像と数',
        correctIndex: 0,
        text: '朝の時間を有効に使う工夫は3つあります。気合いに頼らない仕組みの話です。',
      },
      {
        id: 'p1_c1',
        roleName: '核心のひとこと',
        correctIndex: 1,
        text: '要するに、朝起きた瞬間に「何をするか迷う時間」をゼロにするのが核心です。',
      },
      {
        id: 'p1_c2',
        roleName: '3つの要素',
        correctIndex: 2,
        text: '1つ目は前夜に机の上を整える、2つ目は5分で終わる作業だけ決める、3つ目は記録をつけることです。',
      },
      {
        id: 'p1_c3',
        roleName: 'まとめ',
        correctIndex: 3,
        text: 'だからこそ意志の力に頼らず、先に3つの仕組みを用意しておくことが一番続きます。',
      },
    ],
    explanation:
      '最初に「3つある」と地図を渡し、核心のひとことでイメージを固めてから3要素を並べ、最後に最初の核心と結び直すと頭の中にすっきり収まります。',
  },
  {
    id: 'PUZ_3P_02',
    frameworkId: 'FW_3POINT',
    topicTitle: '分かりやすいメモの取り方',
    situation: '仕事や勉強のメモが後から見返しにくいと感じている同僚に説明する流れ',
    diagramId: 'FW_3POINT_FLOW',
    cards: [
      {
        id: 'p2_c0',
        roleName: '全体像と数',
        correctIndex: 0,
        text: '後から見返しやすいメモを取るポイントは3点です。きれいに書く必要はありません。',
      },
      {
        id: 'p2_c1',
        roleName: '核心のひとこと',
        correctIndex: 1,
        text: '一言でいうと、「出来事の記録」ではなく「次に動くための手がかり」を残すのが本質です。',
      },
      {
        id: 'p2_c2',
        roleName: '3つの要素',
        correctIndex: 2,
        text: 'まず日付とテーマを上に書く、次に大事な結論を1行で書く、最後に次やることを1つだけ書きます。',
      },
      {
        id: 'p2_c3',
        roleName: 'まとめ',
        correctIndex: 3,
        text: 'つまり全文を書き写すのではなく、この3点を揃えるだけで使えるメモになります。',
      },
    ],
    explanation:
      '「3点」→「一言の核心」→「具体的な3手順」→「まとめ」の順に進むと、聞き手は細部に迷わずメモの完成図をイメージできます。',
  },

  // FW_LABELING x 2
  {
    id: 'PUZ_LB_01',
    frameworkId: 'FW_LABELING',
    topicTitle: '作業を頼むときの連絡方法の選び方',
    situation: 'チャットで送るか直接話しかけるか迷っている後輩に、使い分けを説明する流れ',
    diagramId: 'FW_LABELING_FLOW',
    cards: [
      {
        id: 'p3_c0',
        roleName: '前提のそろえ',
        correctIndex: 0,
        text: 'そもそも連絡手段は「相手が今すぐ動く必要があるかどうか」で分けて考えるのが基本です。',
      },
      {
        id: 'p3_c1',
        roleName: 'パターンA',
        correctIndex: 1,
        text: 'もし今日じゅうの急ぎや相談が絡む場合、直接または短い通話で背景からすり合わせる方が早いです。',
      },
      {
        id: 'p3_c2',
        roleName: 'パターンB',
        correctIndex: 2,
        text: '一方で、あとから確認すればよい依頼なら、記録が残る文章で手順を整理して送る方が親切です。',
      },
      {
        id: 'p3_c3',
        roleName: '結論',
        correctIndex: 3,
        text: 'なので毎回なんとなく選ばず、緊急度と記録の必要性で切り分けるのが合理的です。',
      },
    ],
    explanation:
      'まず「何で分けるか（前提）」をそろえてから、パターンAと対照的なパターンBを並べ、最後に判断基準へ着地します。',
  },
  {
    id: 'PUZ_LB_02',
    frameworkId: 'FW_LABELING',
    topicTitle: '買い物で迷ったときの判断基準',
    situation: '欲しい物を買うかどうか迷っている相手に、後悔しない考え方を整理して伝える流れ',
    diagramId: 'FW_LABELING_FLOW',
    cards: [
      {
        id: 'p4_c0',
        roleName: '前提のそろえ',
        correctIndex: 0,
        text: '前提として、買い物で後悔するかどうかは「値段」より「使う場面が浮かぶか」で決まります。',
      },
      {
        id: 'p4_c1',
        roleName: 'パターンA',
        correctIndex: 1,
        text: 'もし週に3回以上使っている自分の姿がすぐ浮かぶなら、多少高くても元が取れる買い物です。',
      },
      {
        id: 'p4_c2',
        roleName: 'パターンB',
        correctIndex: 2,
        text: '逆に「いつか使うかも」と場面がぼんやりしているなら、安くても棚の奥に眠る可能性が高いです。',
      },
      {
        id: 'p4_c3',
        roleName: '結論',
        correctIndex: 3,
        text: '結局、迷ったときは値段を見る前に「具体的な使用場面が3秒で浮かぶか」で決めるのが一番です。',
      },
    ],
    explanation:
      '最初に基準（使う場面が浮かぶか）を定義することで、2つのパターンの対比がはっきり頭の中で映像になります。',
  },

  // FW_EPISODE x 2
  {
    id: 'PUZ_EP_01',
    frameworkId: 'FW_EPISODE',
    topicTitle: '地図アプリを過信して道に迷った話',
    situation: '事前の確認が大事だという教訓を、自分の実体験をもとに伝える流れ',
    diagramId: 'FW_EPISODE_FLOW',
    cards: [
      {
        id: 'p5_c0',
        roleName: '最初の状況（背景）',
        correctIndex: 0,
        text: 'この前、初めての取引先へ行くとき「地図アプリがあるから10分前に駅に着けば余裕」と思っていました。',
      },
      {
        id: 'p5_c1',
        roleName: '予想外の出来事',
        correctIndex: 1,
        text: 'ところが地下出口が工事で閉鎖されていて、地上に出たら似た名前のビルが3つも並んでいたんです。',
      },
      {
        id: 'p5_c2',
        roleName: 'そのときの気づき',
        correctIndex: 2,
        text: '正直、残り5分で汗だくになりながら「アプリの線だけ見て街の形を見ていなかった」とハッとしました。',
      },
      {
        id: 'p5_c3',
        roleName: '学びとまとめ',
        correctIndex: 3,
        text: 'おかげで、初めての場所ほど前日に周辺の目印を1つ確認してから出るという教訓になりました。',
      },
    ],
    explanation:
      '「余裕だと思っていた前提（背景）」→「予想外の出来事」→「その時の気づき」→「学び」の順に置くことで、落差と教訓が自然につながります。',
  },
  {
    id: 'PUZ_EP_02',
    frameworkId: 'FW_EPISODE',
    topicTitle: '良かれと思って長い資料を作った失敗',
    situation: '相手に伝わる説明の分量を学んだ体験談を共有する流れ',
    diagramId: 'FW_EPISODE_FLOW',
    cards: [
      {
        id: 'p6_c0',
        roleName: '最初の状況（背景）',
        correctIndex: 0,
        text: '最初は後輩に手順を教えるとき、漏れがないように20ページもの詳しい説明書を張り切って作りました。',
      },
      {
        id: 'p6_c1',
        roleName: '予想外の出来事',
        correctIndex: 1,
        text: 'ところが説明を終えた直後、後輩から「すみません、最初のボタンはどれですか」と聞かれたんです。',
      },
      {
        id: 'p6_c2',
        roleName: 'そのときの気づき',
        correctIndex: 2,
        text: 'さすがに言葉を失い、自分の安心のために情報を詰め込みすぎて肝心の全体像を消していたと気づきました。',
      },
      {
        id: 'p6_c3',
        roleName: '学びとまとめ',
        correctIndex: 3,
        text: '結局、翌日は付箋1枚に手順を3行だけ書いて渡したら一発で伝わった、という話です。',
      },
    ],
    explanation:
      '背景の思い込み（20ページの説明書）から相手の反応（最初のボタンが分からない）へのギャップを見せることで、引き算の大切さがイメージできます。',
  },

  // FW_CAUSAL x 2
  {
    id: 'PUZ_CS_01',
    frameworkId: 'FW_CAUSAL',
    topicTitle: '買い忘れ・タスク抜けが起きてしまった振り返り',
    situation: '同じミスを繰り返さないための原因分析と対策を共有する流れ',
    diagramId: 'FW_CAUSAL_FLOW',
    cards: [
      {
        id: 'p7_c0',
        roleName: '起きた事実',
        correctIndex: 0,
        text: '結果として、急ぎで頼まれていた確認作業を1件まるごと抜かしてしまいました。',
      },
      {
        id: 'p7_c1',
        roleName: '直接の原因',
        correctIndex: 1,
        text: '直接的には、口頭で頼まれた直後に別の作業へ移り、頭の中だけで覚えようとしたことが原因です。',
      },
      {
        id: 'p7_c2',
        roleName: '根本の理由',
        correctIndex: 2,
        text: '根本的には、「これくらいならメモしなくても大丈夫」と記憶力を過信する癖が背景にありました。',
      },
      {
        id: 'p7_c3',
        roleName: '次の対策',
        correctIndex: 3,
        text: '今後は頼まれた瞬間にその場で1行だけメモへ書き出してから、次の作業へ移るようにします。',
      },
    ],
    explanation:
      '「事実」→「直接の原因」→「根本の理由」→「次の対策」の順に掘ることで、感情論にならず再現性のある改善策へ着地できます。',
  },
  {
    id: 'PUZ_CS_02',
    frameworkId: 'FW_CAUSAL',
    topicTitle: '部屋の片付けが途中で止まってしまった原因',
    situation: '休日の一気片付けに失敗した理由を整理し、やり方を改める流れ',
    diagramId: 'FW_CAUSAL_FLOW',
    cards: [
      {
        id: 'p8_c0',
        roleName: '起きた事実',
        correctIndex: 0,
        text: '今回は休日に部屋を片付け始めたものの、3時間後に前より散らかった状態で止まってしまいました。',
      },
      {
        id: 'p8_c1',
        roleName: '直接の原因',
        correctIndex: 1,
        text: '原因は、棚や引き出しの中身を最初に全部床へ出してしまい、元に戻す体力が尽きたことです。',
      },
      {
        id: 'p8_c2',
        roleName: '根本の理由',
        correctIndex: 2,
        text: 'さらに言うと、「今日一日で家じゅうを100点にしたい」と一度に広すぎる範囲を抱えたのが根本でした。',
      },
      {
        id: 'p8_c3',
        roleName: '次の対策',
        correctIndex: 3,
        text: '次は「机の右半分だけ」のように15分で終わる小さな区画に絞って片付ける方法へ切り替えます。',
      },
    ],
    explanation:
      '事実を置いた上で「目の前のきっかけ」から「考え方の前提（広すぎる範囲）」へ掘り下げることで、小分け対策の必要性が自然に納得できます。',
  },

  // FW_LAYER x 2
  {
    id: 'PUZ_LY_01',
    frameworkId: 'FW_LAYER',
    topicTitle: '「分かりやすい説明」と「情報量が多い説明」の違い',
    situation: 'なぜ丁寧に説明したのに伝わらないことがあるのか、奥の理由まで掘り下げる流れ',
    diagramId: 'FW_LAYER_FLOW',
    cards: [
      {
        id: 'p9_c0',
        roleName: 'まず結論',
        correctIndex: 0,
        text: '結論は、情報量が多い説明は「親切」ではなく「話し手の不安の表れ」になりやすいということです。',
      },
      {
        id: 'p9_c1',
        roleName: '見た目の印象（表層）',
        correctIndex: 1,
        text: '一見すると、細部や例外まで漏れなく並べて説明する人の方が、誠実で詳しいように見えます。',
      },
      {
        id: 'p9_c2',
        roleName: '奥にある理由（深層）',
        correctIndex: 2,
        text: 'しかし深層では、相手が「何を覚えて何を捨てればいいか」を判断する負担を丸投げしている状態です。',
      },
      {
        id: 'p9_c3',
        roleName: '本質のまとめ',
        correctIndex: 3,
        text: '本質は知識を全部渡すことではなく、相手の頭の中に最初の一本道を引いてあげることにあります。',
      },
    ],
    explanation:
      '最初に結論の視点を示し、「一見こう見える（表層）」→「実は裏ではこうなっている（深層）」→「本質」と掘り下げると深い納得感が生まれます。',
  },
  {
    id: 'PUZ_LY_02',
    frameworkId: 'FW_LAYER',
    topicTitle: 'コンビニでつい買いすぎてしまう心理',
    situation: '節約したいのについ余計な物を買ってしまう仕組みを解き明かす流れ',
    diagramId: 'FW_LAYER_FLOW',
    cards: [
      {
        id: 'p10_c0',
        roleName: 'まず結論',
        correctIndex: 0,
        text: 'ポイントは、コンビニでの買いすぎは意志の弱さではなく「小さな単価の錯覚」で起きるという点です。',
      },
      {
        id: 'p10_c1',
        roleName: '見た目の印象（表層）',
        correctIndex: 1,
        text: 'パッと見は、ただ空腹に負けて新商品やレジ横のお菓子を手に取っているだけに思えます。',
      },
      {
        id: 'p10_c2',
        roleName: '奥にある理由（深層）',
        correctIndex: 2,
        text: '裏側を見ると、100円〜200円台の価格が「これくらいならいいか」と財布のブレーキを毎回外しているのです。',
      },
      {
        id: 'p10_c3',
        roleName: '本質のまとめ',
        correctIndex: 3,
        text: '要するに、店の中で我慢するより「買う1品だけ決めてカゴを持たない」と決めるのが本質的な対策です。',
      },
    ],
    explanation:
      '表面的な現象と心の裏側のメカニズムを順番に並べることで、なぜ対策が有効なのかが鮮明にイメージできます。',
  },

  // FW_VIDEO_INTRO x 2
  {
    id: 'PUZ_VI_01',
    frameworkId: 'FW_VIDEO_INTRO',
    topicTitle: 'メモを取ると考える力が上がる仕組み',
    situation: 'メモの習慣がない人に対して、背景から身近なたとえを使って分かりやすく紹介する流れ',
    diagramId: 'FW_INTRO_FLOW',
    cards: [
      {
        id: 'p11_c0',
        roleName: '背景と目的',
        correctIndex: 0,
        text: '今回は「忘れないため」ではなく「考える力を守るためのメモ術」を知ってもらうために話します。',
      },
      {
        id: 'p11_c1',
        roleName: '身近なたとえ',
        correctIndex: 1,
        text: '例えるなら、メモを取るのは狭い勉強机から本をいったん棚へ移し、作業スペースを広く空けるのと同じです。',
      },
      {
        id: 'p11_c2',
        roleName: '具体的な中身',
        correctIndex: 2,
        text: '具体的には思いついた用事を1行だけ紙へ逃がし、空いた頭を使って目の前の1つだけに集中します。',
      },
      {
        id: 'p11_c3',
        roleName: 'まとめと次の一歩',
        correctIndex: 3,
        text: 'まとめると脳の作業台を空けるのがメモの役割です。まずは今日1日、机に小さなメモ帳を置いてみてください。',
      },
    ],
    explanation:
      '最初に背景と目的を示し、誰でも想像できる「机の広さ」にたとえてから具体行動と次の一歩へつなぐことで、初見の相手も迷わず理解できます。',
  },
  {
    id: 'PUZ_VI_02',
    frameworkId: 'FW_VIDEO_INTRO',
    topicTitle: '専門外の相手へAIツールの価値を伝える',
    situation: '技術に詳しくない同僚へ、専門用語を使わずに活用メリットを案内する流れ',
    diagramId: 'FW_INTRO_FLOW',
    cards: [
      {
        id: 'p12_c0',
        roleName: '背景と目的',
        correctIndex: 0,
        text: '今回の目的は、難しい技術用語を一切使わずに「AIを仕事に使うと何が楽になるか」を掴んでもらうことです。',
      },
      {
        id: 'p12_c1',
        roleName: '身近なたとえ',
        correctIndex: 1,
        text: '言い換えると、ゼロから文章を書くのではなく「30秒で下書きを作ってくれる優秀な助手」を隣に置くようなものです。',
      },
      {
        id: 'p12_c2',
        roleName: '具体的な中身',
        correctIndex: 2,
        text: '例えば会議のメモを渡して要約の下書きを作ってもらい、人間は最後の確認と手直しだけを行います。',
      },
      {
        id: 'p12_c3',
        roleName: 'まとめと次の一歩',
        correctIndex: 3,
        text: 'まとめると「0から1を作る負担を減らす道具」です。まずは毎日の定型メールの下書きから試してみましょう。',
      },
    ],
    explanation:
      '身内語（専門用語）を排除し、相手がすでに知っている「助手による下書き」というイメージを先に渡すことで、具体例がすっと頭に入ります。',
  },
];
