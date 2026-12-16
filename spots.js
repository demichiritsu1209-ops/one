/*
  白い点（スポット）のデータ。ここだけ編集すれば内容を変えられます。

  x, y     … 地図画像（1604 × 981 px）上の座標
             ※ URLの末尾に #edit を付けて地図をタップすると座標が表示されます
  name     … 点の名前（カードの見出しにもなる）
  tag      … カード上部の分類ラベル
  seasons  … 見られる季節（任意。季節が関係ない点は書かない）
  image    … 画像のパス（任意。images フォルダに入れる。横長に切り抜いて表示されます）
  imageAlt … 画像の説明文（任意）
  text     … 本文
  sources  … 出典（ラベルとURL）
*/
window.SPOTS = [
  {
    name: '六甲山から繋がる夙川',
    x: 668, y: 150,
    tag: '地形・水',
    text:
      '御前浜・香櫨園浜は、六甲山地の東の端を流れる夙川の河口に広がる浜です。' +
      '河口の干潟では、地下水の環境が浜の生きものの種類にどう影響するのかを調べる調査も行われました。',
    sources: [
      { label: '六甲山を守る会 自然観察会案内（2026年1月）', url: 'https://rokkosan.org/lesson/wp-content/uploads/2025/11/teikan260111flyer.pdf' },
      { label: '奈良教育大学 御前浜の生物種構成と沿岸環境（調査資料）', url: 'https://www.chikyu.ac.jp/USE/internal/meetings/061004/nara_edu_university.pdf' }
    ]
  },
  {
    id: 'kawaguchi',
    name: 'ユリカモメ',
    image: 'images/yurikamome.jpg',
    imageAlt: '飛ぶユリカモメ',
    x: 652, y: 318,
    tag: '野鳥',
    seasons: ['冬', '春'],
    text:
      '冬になると、夙川の河口にユリカモメがやってきます。赤いくちばしと足が特徴の、体長およそ40cmの渡り鳥です。' +
      'ロシアのカムチャツカ半島などの繁殖地から越冬のために日本へ渡り、春ごろまで海岸や河川で見られます。' +
      '波打ち際で餌を探したり、羽を休めたりする姿が観察できます。',
    sources: [
      { label: '神戸新聞NEXT「夙川河口にユリカモメ飛来」（2023年1月）', url: 'https://www.kobe-np.co.jp/news/hanshin/202301/0015949308.shtml' },
      { label: '六甲山を守る会 自然観察会案内（2026年1月）', url: 'https://rokkosan.org/lesson/wp-content/uploads/2025/11/teikan260111flyer.pdf' }
    ]
  },
  {
    name: '香露園浜',
    image: 'images/koroen.jpg',
    imageAlt: '香櫨園浜の遊歩道と砂浜',
    x: 445, y: 262,
    tag: '自然海岸',
    text:
      '御前浜と香櫨園浜は、阪神間に残る貴重な自然海岸です。この浜を次の世代へつなごうと、' +
      '2005年度から地域の住民・利用者・行政が協力して活動を続けてきました。' +
      '2009年度からは地域が主体となり、浜を「まもり・つかい・そだてる」里浜づくりが進められています。',
    sources: [
      { label: '第4回 関西元気な地域づくり発表会「御前浜・香櫨園浜 里浜づくり」活動', url: 'https://www.kkr.mlit.go.jp/plan/kansaigenki/symposium/090316_report/pdf/sec2_2_5.pdf' }
    ]
  },
  {
    name: '御前浜',
    image: 'images/omaehama.jpg',
    imageAlt: '御前浜の砂浜',
    x: 860, y: 400,
    tag: '渡り鳥・貝・カニ',
    text:
      '御前浜公園とその周辺は、多くの渡り鳥のほか、貝やカニの仲間、海浜植物など、さまざまな生きものを観察できる貴重な自然海浜です。' +
      '「御前浜」の名は平安時代から呼ばれ、北にある廣田神社の前に砂浜があったことに由来するといわれます。',
    sources: [
      { label: '西宮市 御前浜公園について', url: 'https://www.nishi.or.jp/access/koen/omaehama-kouen.html' },
      { label: '三菱地所ハウスネット 御前浜公園', url: 'https://www.mec-h.com/town/mh-nishinomiya/132' }
    ]
  },
  {
    name: 'ハマダイコン',
    image: 'images/hamadaikon.jpg',
    imageAlt: 'ハマダイコンの花',
    x: 1075, y: 505,
    tag: '海浜植物',
    seasons: ['春'],
    text:
      '4月ごろの御前浜では、紫がかったハマダイコンの花が咲きます。' +
      '花言葉は「ずっと待っています」で、飛来するシギやチドリを待っているようだと市の広報で紹介されています。' +
      '砂浜には、海浜植物のハマゴウも群生しています。',
    sources: [
      { label: '西宮市長 てくてく歳時記 令和5年4月', url: 'https://www.nishi.or.jp/shisei/mayor/tekuteku_backno/tekuteku-R0504.html' },
      { label: '六甲山を守る会 自然観察会案内（2026年1月）', url: 'https://rokkosan.org/lesson/wp-content/uploads/2025/11/teikan260111flyer.pdf' }
    ]
  },
  {
    name: '沖の浅場',
    x: 760, y: 560,
    tag: '海・水質',
    text:
      '御前浜はかつて、阪神間の富栄養化や埋め立てによる地形の変化で水質が悪化し、生きものの少ない海域になっていました。' +
      '地域の人たちと話し合い、「貝が夏場も生息し、水に触れて遊べる海」を目標に、' +
      'ヘドロのたまった海底へきれいな砂を入れて浅場を広げ、水がきれいになって生きものがすみつくかを確かめる実験が行われました。',
    sources: [
      { label: '兵庫県 自然共生型海岸づくり 事例（西宮御前浜）', url: 'https://www.kankyo.pref.hyogo.lg.jp/download_file/view/27006/20700' }
    ]
  },
  {
    name: '海底の酸欠',
    x: 900, y: 670,
    tag: '自然現象',
    seasons: ['夏'],
    text:
      '夏の海では、底に近い水の酸素が少なくなる「貧酸素水塊」という現象が起こることがあります。' +
      '御前浜の沖でも、水温・塩分・溶存酸素を表層と底層で測り、酸素の少ない水の広がりを調べる調査が行われました。' +
      '酸素が少ない場所では、底にすむ貝などの生きものに影響が出ます。',
    sources: [
      { label: '奈良教育大学 御前浜の生物種構成と沿岸環境（調査資料）', url: 'https://www.chikyu.ac.jp/USE/internal/meetings/061004/nara_edu_university.pdf' },
      { label: '総合科学ほか 御前浜 2007年7〜8月 調査結果報告', url: 'https://www.chikyu.ac.jp/USE/internal/meetings/071110/kasahara.pdf' }
    ]
  },
  {
    name: '対岸の公園',
    x: 1100, y: 880,
    tag: '暮らしと自然',
    text:
      '対岸の西宮浜からは、六甲の山なみを望むことができます。' +
      '市の広報（2023年4月）では、砂浜と近隣の住環境を守るため、御前浜公園と甲子園浜海浜公園でのバーベキューを禁止すると案内されています。' +
      '海辺を楽しむことと、生きものの暮らしを守ることの両立が、この浜の課題でもあります。',
    sources: [
      { label: '西宮市長 てくてく歳時記 令和5年4月', url: 'https://www.nishi.or.jp/shisei/mayor/tekuteku_backno/tekuteku-R0504.html' },
      { label: '六甲山を守る会 自然観察会案内（2026年1月）', url: 'https://rokkosan.org/lesson/wp-content/uploads/2025/11/teikan260111flyer.pdf' }
    ]
  }
];
