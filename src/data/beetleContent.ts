export type TabId = 'overview' | 'philosophy' | 'sartre' | 'story' | 'subscribe';

export const IMAGES = {
  hero: {
    src: '/src/assets/images/hero_beetle_specimen_1796539919222.jpg',
    alt: '棲息在潮濕玄武岩與嫩綠蕨葉旁的墨綠虹彩獨角仙微距攝影',
    fig: 'Fig. 01',
    caption: '獨角仙（Trypoxylus dichotomus）棲於潮濕玄武岩。幾丁質外殼在側光下呈現深綠與玄黑的結構色。',
  },
  values: {
    src: '/src/assets/images/values_scarab_earth_1796539920749.jpg',
    alt: '清晨林霧中緩行於苔蘚與腐植土上的古銅黑色聖甲蟲',
    fig: 'Fig. 02',
    caption: '神聖蜣螂（Scarabaeus sacer）穿越晨霧苔蘚。不求喝采的勞動，是存在最安靜的賦義。',
  },
  morality: {
    src: '/src/assets/images/morality_stag_duel_1796539921720.jpg',
    alt: '兩隻對峙於古櫟樹苔蘚枝幹上的黑色鍬形蟲，展現弧形大顎與克制張力',
    fig: 'Fig. 03',
    caption: '扁鍬形蟲（Dorcus titanus）於古櫟樹幹上對峙。大顎的幾何結構為推擠與退讓而設，而非毀滅。',
  },
  sartre: {
    src: '/src/assets/images/sartre_paris_beetle_1796539924013.jpg',
    alt: '巴黎左岸咖啡館大理石桌緣的黑色步行蟲，旁有濃縮咖啡杯、圓框眼鏡與攤開的哲學書',
    fig: 'Fig. 04',
    caption: '左岸的凝視（1945 意象重構）。步行蟲停駐於大理石桌緣，介於「自在」的器物與「自為」的目光之間。',
  },
  story: {
    src: '/src/assets/images/story_rain_wing_1796539923448.jpg',
    alt: '雨後黃昏窗沿上微微掀開墨綠鞘翅、露出半透明琥珀內翅的吉丁蟲',
    fig: 'Fig. 05',
    caption: '日本吉丁蟲（Chrysochroa fulgidissima）於第三場雨後微啟鞘翅。飛翔之前，必先承擔裂開的風險。',
  },
} as const;

export interface PhilosophyPillar {
  id: 'values' | 'morality' | 'worldview';
  index: string;
  title: string;
  english: string;
  subtitle: string;
  summary: string;
  quote: string;
  quoteAuthor: string;
  image?: {
    src: string;
    alt: string;
    fig: string;
    caption: string;
  };
  accession: {
    number: string;
    species: string;
    latin: string;
    habitat: string;
    cycle: string;
    core: string;
  };
  paragraphs: string[];
  principles: {
    heading: string;
    body: string;
  }[];
}

export const PHILOSOPHY_PILLARS: PhilosophyPillar[] = [
  {
    id: 'values',
    index: '01',
    title: '價值觀',
    english: 'Values · The Weight of Chitin',
    subtitle: '蟄伏於無名泥土，以自身行動鑄造重量',
    summary:
      '甲蟲用生命中八成以上的時間在漆黑腐植土中沉默進食，只為換取盛夏幾十日的破土。牠們從不追問「誰看見了我的光澤」，因為價值不在掌聲裡，而在承受重量的姿態之中。',
    quote: '「不是先有一套高貴的價值等待我們去符合；而是當我們俯身推起泥球的那一刻，方向才第一次誕生。」',
    quoteAuthor: '鞘翅誌 · 價值論筆記',
    image: IMAGES.values,
    accession: {
      number: 'ACC. 2026.01.SC',
      species: '聖甲蟲（神聖蜣螂）',
      latin: 'Scarabaeus sacer',
      habitat: '地中海沿岸沙地與林緣腐植層',
      cycle: '幼期隱伏 10–14 個月 · 成蟲活動 1–2 季',
      core: '不依附他者評價的自我賦義',
    },
    paragraphs: [
      '人類習慣將「可見的繁華」誤認為價值本身，彷彿沒有被命名、沒有被定價的時光便毫無意義。然而若我們把視線降至地表三公分，會看見鞘翅目三億年來始終如一的答案：真正的重量往往在看不見的地方完成。',
      '古埃及人曾將推糞的聖甲蟲奉為太陽神凱布利的化身，並非因為牠們高踞雲端，而是因為牠們把世界最被厭棄的殘渣，轉化為孕育下一代的溫室。當世俗以「潔淨」或「成功」劃分尊卑時，甲蟲的價值觀提醒我們：尊嚴來自轉化，而非逃避污濁。',
      '對現代人而言，甲蟲的虹彩亦是一個精妙的隱喻。吉丁蟲與金龜子外殼上的金屬光澤並非塗抹上去的顏料，而是微米級多層薄膜對光線的干涉與折射——即使標本歷經百年，只要結構仍在，光便不會褪色。價值亦然：外在的粉飾終會剝落，唯有內在的結構能留住時間。',
    ],
    principles: [
      {
        heading: '耐受沉默的密度',
        body: '大多數人急於在破蛹前展示成果，但幼蟲期的黑暗並非浪費，而是將平凡的落葉壓縮為飛行肌肉的必要時間。',
      },
      {
        heading: '拒絕廉價的同質審美',
        body: '鞘翅目擁有超過四十萬個已命名物種，從極微小的羽翅甲到重如掌石的大力士兜蟲，沒有一種甲蟲企圖模仿蝴蝶的輕盈。',
      },
      {
        heading: '以結構色取代塗層',
        body: '真正的原則是長在骨血與紋理裡的幾何，不隨風向與季節更替而褪色。',
      },
    ],
  },
  {
    id: 'morality',
    index: '02',
    title: '道德',
    english: 'Morality · Ethics Between Mandibles',
    subtitle: '力量之所以高貴，在於它懂得何時停止',
    summary:
      '鍬形蟲與獨角仙擁有足以舉起自身數十倍重量的角與大顎，卻極少在同類競逐中取對方性命。在沒有成文法典的樹幹上，克制本身就是最古老的倫理。',
    quote: '「當你舉起足以摧毀對手的武器，卻只選擇將他輕輕移離樹液口——那一瞬間，力量便升格為道德。」',
    quoteAuthor: '鞘翅誌 · 林間倫理觀察',
    image: IMAGES.morality,
    accession: {
      number: 'ACC. 2026.02.DR',
      species: '台灣扁鍬形蟲',
      latin: 'Dorcus titanus sika',
      habitat: '中低海拔闊葉林、青剛櫟與光臘樹幹',
      cycle: '幼蟲期 8–12 個月 · 成蟲壽命可達 2 年',
      core: '克制的力量與無藉口的責任',
    },
    paragraphs: [
      '我們常誤以為自然界只有赤裸的弱肉強食，卻忽略了儀式化競爭在演化史上的深刻意義。盛夏夜晚的青剛櫟樹幹上，兩隻雄性鍬形蟲為了一道樹液裂口正面相對：牠們彼此以觸角丈量距離、以大顎卡榫角力，勝者將敗者舉起並推落枝頭，隨即轉身離開，絕不追殺。',
      '這並非源於某位神祇頒布的誡命，而是一種內在於存在的節制。若每次爭奪都以徹底毀滅收場，整個族群的未來便會在勝利的同時枯萎。道德從來不是弱者的自我安慰，而是強者面對自身破壞力時，仍願意留出餘地的清醒。',
      '將此映照回沙特的倫理學，我們更能看見人類處境的嚴峻：甲蟲憑藉演化刻寫的節制而行動，人類卻沒有預設的本能護欄。我們每一次選擇誠實或欺瞞、每一次在群體壓力下選擇沉默或發聲，都在替「人應該是什麼樣子」投下一票。道德的重量，在於你無法把責任推給天性或環境。',
    ],
    principles: [
      {
        heading: '勝而不滅的邊界',
        body: '競爭的目的是確立位置，而非抹除他者的存在。能控制收手的瞬間，才算真正擁有力量。',
      },
      {
        heading: '不以本能作為藉口',
        body: '對人而言，「大家都是這樣」或「這就是我的性格」都是逃避道德判斷的軟弱推託。',
      },
      {
        heading: '為每一次選擇立法',
        body: '你的每一個微小舉動都在示範一種世界秩序；若你厭惡冷漠的森林，自己便不能先成為寒霜。',
      },
    ],
  },
  {
    id: 'worldview',
    index: '03',
    title: '世界觀',
    english: 'Worldview · Geometry of Decay & Rebirth',
    subtitle: '在完全變態的裂縫裡，世界從不是靜止的成品',
    summary:
      '一棵倒塌的朽木，對人類而言是終結；對甲蟲而言，卻是橫跨三個世代的聖殿。甲蟲的世界觀不相信線性的衰老，而相信「徹底溶解後的再造」。',
    quote: '「蛹不是休息的房間，而是將昨日的自己完全化為液體、重新向虛無索取形狀的熔爐。」',
    quoteAuthor: '鞘翅誌 · 變態論札記',
    accession: {
      number: 'ACC. 2026.03.CH',
      species: '完全變態鞘翅目群像',
      latin: 'Coleoptera · Holometabola',
      habitat: '從極地苔原至熱帶雨林樹冠層',
      cycle: '卵 → 幼蟲 → 蛹 → 成蟲（四相循環）',
      core: '腐朽即養分，虛無即重塑的起點',
    },
    paragraphs: [
      '地球上每四種已知動物裡，就有一種是甲蟲。據說生物學家霍爾丹曾被問及從自然研究中領悟了造物主的何種特質，他微笑答道：「他對甲蟲有著過度的偏愛。」這份繁盛背後的秘密，藏在一種近乎哲學的身體結構——前翅硬化為保護性的「鞘翅」（Elytra），讓牠們既能鑽入最狹窄潮濕的泥縫，又能在必要時掀開護甲、展開膜質後翅飛向夜空。',
      '更令人震懾的是牠們對「時間與自我」的理解。完全變態並非單純的長大，而是一次徹底的自我瓦解：當幼蟲築起土室化蛹時，體內大部分舊器官會被酵素溶解為富含營養的原始液態，唯有少數「成蟲盤」細胞記得未來的藍圖。為了長出翅膀，牠必須先放棄爬行的身體。',
      '因此，在甲蟲的世界觀裡，沒有絕對的廢墟。落葉腐敗為黑土、枯樹滋養出菌絲、夜晚銜接著露水。當我們因失去舊身份而陷入焦慮時，不妨回望地底那間安靜的蛹室——瓦解從來不是生命的對立面，而是新形態入場前的唯一儀式。',
    ],
    principles: [
      {
        heading: '護甲與飛翼的共生',
        body: '堅硬的外殼不是為了將自己永遠鎖在裡面，而是為了在穿越荊棘時，保護那對尚未展開的透明內翅。',
      },
      {
        heading: '腐朽是另一種建構',
        body: '森林若沒有分解者，便會被自己的過去活埋。學會消化失敗與遺憾，生命才能騰出呼吸的空間。',
      },
      {
        heading: '微觀即宏觀',
        body: '一滴雨水足以映照整片雲層，一段腐木足以容納完整的生老病死；世界的尺度取決於凝視的深度。',
      },
    ],
  },
];

export interface MetamorphosisStage {
  id: string;
  order: string;
  name: string;
  latin: string;
  duration: string;
  biology: string;
  philosophy: string;
  angle: number;
}

export const METAMORPHOSIS_STAGES: MetamorphosisStage[] = [
  {
    id: 'egg',
    order: '01',
    name: '卵 · 沉默的拋入',
    latin: 'Ovum',
    duration: '約 10–21 日',
    biology: '母蟲以產卵管將乳白色微卵埋入濕潤朽木或腐植土深處，避開烈日與掠食者的目光。',
    philosophy: '海德格與沙特稱之為「被拋性」：我們從未投票決定自己降生的土壤，卻必須從這片土壤開始呼吸。',
    angle: -90,
  },
  {
    id: 'larva',
    order: '02',
    name: '幼蟲 · 黑暗中的積累',
    latin: 'Larva',
    duration: '約 8–24 個月',
    biology: '無翼、近盲，日夜啃食腐木與落葉，歷經數次蛻皮，將粗糙的纖維轉化為飽滿的能量。',
    philosophy: '生命最漫長的段落往往缺乏戲劇性。不靠掌聲維持的日常勞動，決定了未來能否撐起堅硬的甲殼。',
    angle: 0,
  },
  {
    id: 'pupa',
    order: '03',
    name: '蛹 · 虛無的熔爐',
    latin: 'Pupa',
    duration: '約 3–6 週',
    biology: '在光滑的土室中停止進食，舊組織高度溶解重組，角、複眼與折疊的翅芽在靜止中顯形。',
    philosophy: '最激進的存在主義時刻：唯有敢於否定「過去的我」，人與蟲才可能突破既定本質，長出未曾見過的形狀。',
    angle: 90,
  },
  {
    id: 'imago',
    order: '04',
    name: '成蟲 · 掀殼與抉擇',
    latin: 'Imago',
    duration: '約 2–12 個月',
    biology: '羽化後待幾丁質硬化定色，破土而出，在風雨、樹液與星光之間展開短暫而熾烈的地上旅程。',
    philosophy: '自由並不保證永恆，反而因為生命有盡頭，每一次振翅的方向才顯得無比莊嚴。',
    angle: 180,
  },
];

export interface SartreConcept {
  id: string;
  index: string;
  title: string;
  french: string;
  tagline: string;
  beetleMetaphor: string;
  quoteFr: string;
  quoteZh: string;
  source: string;
  analysis: string[];
  dilemma: {
    prompt: string;
    badFaith: string;
    authentic: string;
  };
}

export const SARTRE_CONCEPTS: SartreConcept[] = [
  {
    id: 'existence',
    index: '01',
    title: '存在先於本質',
    french: 'L’existence précède l’essence',
    tagline: '先破土，再為自己的硬殼命名',
    beetleMetaphor: '標本箱裡的標籤 vs. 活在泥地裡的步履',
    quoteFr: '« L’homme n’est rien d’autre que ce qu’il se fait. »',
    quoteZh: '「人除了自己所造就的那樣之外，什麼也不是。」',
    source: '尚-保羅·沙特，《存在主義是一種人道主義》，1946',
    analysis: [
      '在自然史博物館裡，一隻被蟲針固定的甲蟲擁有清晰的「本質」：科屬、產地、體長、編號。它不再移動，因此可以被一句話徹底定義。沙特稱這種充實、封閉、等同於自身的狀態為「自在存在」（être-en-soi）。',
      '然而活著的意識完全相反。人類是「自為存在」（être-pour-soi）——我們像一隻還沒乾透定色的初羽化甲蟲，沒有任何神聖工匠提前替我們寫好使用說明書。我們先被拋進這個世界，然後在一次次顫抖的選擇裡，慢慢硬化出自己的輪廓。',
      '這正是焦慮（Angoisse）的來源，也是尊嚴的起點：沒有人能替你飛翔，也沒有任何出身能永遠囚禁你。',
    ],
    dilemma: {
      prompt: '當別人對你說：「你生來就適合待在安穩的泥土裡，何必去碰風雨？」',
      badFaith: '「沒辦法，我的個性本來就膽小，這是我無法改變的命運。」（把自己當成一塊靜止的石頭）',
      authentic: '「我此刻選擇留下或起飛，都是我自己的決定；即使跌落，那也是屬於我的軌跡。」',
    },
  },
  {
    id: 'bad-faith',
    index: '02',
    title: '自欺與硬殼',
    french: 'La Mauvaise Foi',
    tagline: '把用來保護生命的甲殼，變成躲避自由的牢籠',
    beetleMetaphor: '拒絕掀開鞘翅的飛行者',
    quoteFr: '« Nous sommes condamnés à être libres. »',
    quoteZh: '「我們被判處了自由。」',
    source: '尚-保羅·沙特，《存在與虛無》，1943',
    analysis: [
      '沙特在《存在與虛無》中描寫過一位過於完美的咖啡館侍者：他的鞠躬角度、端盤姿勢、微笑節奏都精準得像一具發條人偶。他太努力地「扮演」一名侍者，以至於假裝自己就只是一名侍者——藉此逃避「我隨時可以辭職、隨時可以成為別人」的沉重自由。',
      '這就是「自欺」（Mauvaise Foi）：我們明明擁有可以掀開的鞘翅與透明內翅，卻告訴自己「我只是一層厚重的硬殼，我飛不起來」。職稱、頭銜、家庭角色、過去的創傷，全都能被我們打磨成光亮而令人窒息的外骨骼。',
      '真正的勇氣，不是砸碎保護自己的殼，而是清醒地知道：殼是你穿戴的護具，而不是你的全部。',
    ],
    dilemma: {
      prompt: '當一份不再熱愛的角色給你帶來體面與掌聲時：',
      badFaith: '「所有人都在期待我繼續扮演下去，我根本沒有選擇的餘地。」',
      authentic: '「我承認我暫時選擇了安穩與掌聲，但我清楚自己隨時保有改寫劇本的權利。」',
    },
  },
  {
    id: 'gaze',
    index: '03',
    title: '凝視與他人',
    french: 'Le Regard & Autrui',
    tagline: '在顯微鏡與目光底下，誰定義了美醜？',
    beetleMetaphor: '咖啡館桌緣突然被客人發現的步行蟲',
    quoteFr: '« L’enfer, c’est les autres. »',
    quoteZh: '「他人即地獄。」',
    source: '尚-保羅·沙特，《密室》，1944',
    analysis: [
      '當一隻黑色步行蟲獨自爬過深夜的森林時，它既不「噁心」，也不「迷人」；它只是純粹地行進。但當它踏上巴黎咖啡館的白大理石桌，一雙人類的眼睛突然鎖定它——瞬間，它被凍結成一個「闖入者」或「怪物」。',
      '沙特說「他人即地獄」，並非叫人厭世孤立，而是揭示了一種尖銳的現象學真相：只要我們完全透過他人的目光來認識自己，我們就會被那道目光釘成標本。如同卡夫卡《變形記》裡的葛雷果·薩姆沙，真正殺死他的不是背上的甲殼，而是家人眼中逐漸冷卻的厭惡與羞恥。',
      '要走出密室，不是消滅他人，而是不再把定義自我價值的鑰匙，拱手交給別人的眼神。',
    ],
    dilemma: {
      prompt: '當你走進房間，感覺眾人的目光都在悄悄評分你的外貌與成就：',
      badFaith: '立刻縮起觸角，照著他們最喜歡的標本姿勢擺好身體，只求不被議論。',
      authentic: '看見對方的目光只是眾多視角之一，回望世界，繼續完成自己的步履。',
    },
  },
  {
    id: 'nausea',
    index: '04',
    title: '噁心與偶然性',
    french: 'La Nausée & Contingence',
    tagline: '當一切標籤剝落，直面甲殼冰冷而真實的紋理',
    beetleMetaphor: '失去名字之後的栗樹根與幾丁質',
    quoteFr: '« L’essentiel, c’est la contingence. »',
    quoteZh: '「最本質的東西，就是偶然性。」',
    source: '尚-保羅·沙特，《噁心》，1938',
    analysis: [
      '在小說《噁心》裡，主角洛根丁盯著公園裡的栗樹根，突然發現「樹根」「黑色」「木頭」這些詞彙全部從物體表面滑落了。眼前剩下的是一種無可名狀、多餘、毫無理由卻又無比濃稠的存在——他感到一陣暈眩。',
      '微距鏡頭下的甲蟲常常帶給人同樣的震撼：六條帶刺的跗節、由數千個六角形小眼構成的複眼、微微開合的口器。它不需要符合人類的審美，也不為取悅誰而演化；它就在那裡，帶著三億年荒誕而莊嚴的偶然性。',
      '當我們撐過最初的暈眩，反而會獲得一種奇異的解放：正因為世界沒有強加給我們的預設劇本，我們才得以像藝術家一樣，在空白的土壤上刻下屬於自己的紋路。',
    ],
    dilemma: {
      prompt: '在某個凌晨突然覺得日復一日的詞彙與目標都失去意義時：',
      badFaith: '用無止盡的喧囂與消費填滿空白，假裝那道裂縫從未出現。',
      authentic: '靜靜停下來觸摸這份空白——唯有在意義歸零的地方，真正屬於你的創造才能開始。',
    },
  },
];

export const THINKER_COMPARISON = [
  {
    thinker: '法布爾（Jean-Henri Fabre）',
    work: '《昆蟲記》· 1879',
    lens: '自然史與敬畏',
    beetleImage: '執著滾動糞球的聖甲蟲，展現精密而神秘的本能秩序。',
    takeaway: '在最卑微的泥土裡，也能看見宇宙運作的耐心與詩意。',
  },
  {
    thinker: '卡夫卡（Franz Kafka）',
    work: '《變形記》· 1915',
    lens: '異化與孤獨',
    beetleImage: '一覺醒來化為巨蟲的推銷員，失去勞動價值後遭世界遺棄。',
    takeaway: '揭露現代社會如何用「有用性」衡量一個靈魂是否配得上愛。',
  },
  {
    thinker: '沙特（Jean-Paul Sartre）',
    work: '《存在與虛無》· 1943',
    lens: '自由與責任',
    beetleImage: '介於「自在」硬殼與「自為」意識之間的隱喻，提醒人拒絕被釘成標本。',
    takeaway: '即便身披重殼，選擇如何承擔、何時掀翅，永遠屬於你。',
  },
];

export interface StoryChapter {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  readTime: string;
  location: string;
  paragraphs: {
    text: string;
    note?: {
      ref: string;
      label: string;
      content: string;
    };
  }[];
}

export const STORY_CHAPTERS: StoryChapter[] = [
  {
    id: 'ch1',
    number: '第一幕',
    title: '土下的倒數',
    subtitle: 'Act I · Beneath the Cedar Roots',
    readTime: '約 3 分鐘',
    location: '台北陽明山 · 腐植土下十二公分',
    paragraphs: [
      {
        text: '在長出那層墨綠色的硬殼之前，七號標本並沒有名字，也沒有顏色。他在一棵傾倒的柳杉底下度過了四百零二個沒有晝夜的日子。世界是一堵潮濕、微酸、散發著菌絲氣味的牆，他所能做的唯一一件事，就是把前方的腐木咬碎、吞下，讓自己往前移動半公分。',
        note: {
          ref: '註 01',
          label: '黑暗中的時間感',
          content: '許多大型甲蟲幼蟲缺乏成像視覺，牠們以震動、濕度與溫度梯度感知季節的更迭。',
        },
      },
      {
        text: '偶爾，雨水會沿著老樹的裂縫滲下來，在泥土裡敲出低沉而遙遠的回音。隔壁朽木裡住著另一隻年長的幼蟲，總愛在雨停時用上顎輕輕磨擦木壁，傳來斷續的勸告：「別往表層鑽。上面有風，有把我們當成寶石釘在玻璃盒裡的巨人，還有會灼傷眼睛的白光。」',
      },
      {
        text: '他曾經相信這份安全感。泥土是誠實的，你不必選擇方向，不必擔心自己看起來是否醜陋，只要繼續咀嚼昨天剩下的木屑，就能安穩地活成一個沒有問題的句子。直到第三年春末，某種無法命名的騷動從他背部深處升起——不是飢餓，而是一種近乎疼痛的空白。',
        note: {
          ref: '註 02',
          label: '沙特式的焦慮',
          content: '沙特區分了「恐懼」（針對外在威脅）與「焦慮」（面對自身自由與未知可能性的暈眩）。',
        },
      },
      {
        text: '他停下進食，用黏液與細土把自己封進一間橢圓形的暗室。在徹底失去意識前的最後一秒，他明白了一件殘酷而溫柔的事：若想看見雨從哪裡落下，他必須先允許現在的自己完全溶解。',
      },
    ],
  },
  {
    id: 'ch2',
    number: '第二幕',
    title: '左岸窗沿的凝視',
    subtitle: 'Act II · The Gaze on the Window Ledge',
    readTime: '約 3 分鐘',
    location: '雨夜書房 · 潮濕的檜木窗台',
    paragraphs: [
      {
        text: '六週後的黃昏，第二場雷雨剛掃過山坡。他破土而出，跌跌撞撞地停在一間舊書房的濕木窗沿上。玻璃內側亮著一盞微黃的檯燈，桌面上攤開著一本發黃的法文譯本，頁邊用鉛筆密密麻麻寫著註解，旁邊放著一杯已經冷掉的黑咖啡。',
      },
      {
        text: '書桌前坐著一位失眠的年輕譯者。她揉著眼睛抬起頭，目光穿過掛滿水珠的玻璃，與窗外那隻墨綠帶金的吉丁蟲撞了個正著。那一瞬間，世界像被按下暫停鍵。在她的瞳孔裡，他第一次看見了自己——背甲在燈光下折射出冷冽的孔雀綠，六條細足緊緊扣住發黑的木紋。',
        note: {
          ref: '註 03',
          label: 'Le Regard · 凝視',
          content: '在《存在與虛無》中，他人的凝視使我們突然意識到自己「作為一個客體」而存在於世界之中。',
        },
      },
      {
        text: '譯者拿起手機，鏡頭對準玻璃，猶豫了三秒，卻又輕輕放下。她低聲自言自語：「你該不會也在逃避明天要交的稿子吧？至少你的殼長在外面，誰都看得見它的硬度；我們的殼卻長在心裡，連自己都打不開。」',
      },
      {
        text: '甲蟲聽不懂法文，也聽不懂人類對截稿日與房租的嘆息。但他感覺到了那道目光的轉變——它不再是想把他抓進瓶子的審視，也不是急著揮手驅趕的厭惡，而是兩個被拋進同一場夜雨的孤獨存在，隔著一層薄薄的玻璃，彼此確認了對方的重量。',
        note: {
          ref: '註 04',
          label: '承認與共在',
          content: '當凝視放下佔有與定義的企圖，孤獨便有機會轉化為倫理上的尊重。',
        },
      },
    ],
  },
  {
    id: 'ch3',
    number: '第三幕',
    title: '裂開鞘翅的黃昏',
    subtitle: 'Act III · Parting the Elytra',
    readTime: '約 3 分鐘',
    location: '暮色林緣 · 第三場雨之後',
    paragraphs: [
      {
        text: '第三場雨來得很輕，像有人在遠處的山谷裡慢慢翻動書頁。水滴順著窗玻璃滑落，在甲蟲背上碎成細小的銀點。如果他願意，他可以永遠收攏雙翅，像一枚精緻的祖母綠胸針停在屋簷下——安全、完整、無懈可擊，直到秋霜將他靜靜收走。',
      },
      {
        text: '但硬殼最深的秘密，就在於它正中央那道筆直的縫線。',
        note: {
          ref: '註 05',
          label: '翅縫（Elytral Suture）',
          content: '鞘翅在靜止時嚴密閉合形成裝甲，起飛前則必須沿中線分開並上舉，為膜質後翅騰出拍動空間。',
        },
      },
      {
        text: '他深深吸進一口帶著松針與濕土氣味的晚風，胸肌微微震顫。哢嚓一聲幾不可聞的輕響，原本完美無瑕的墨綠外甲沿著中線向兩側掀開了。藏在堅硬裝甲底下的，是一對薄得近乎脆弱、泛著琥珀微光的透明內翅。暴露在冷空氣裡的那一刻，他毫無防備；任何一陣突如其來的側風，都可能折斷它們。',
      },
      {
        text: '玻璃內的譯者屏住呼吸，看見那抹琥珀色的微光以高頻震動起來，接著猛然離開了潮濕的木沿，劃過昏藍的雨霧，朝著看不見盡頭的樹冠飛去。她轉回身，把桌上那句反覆塗改的句子劃掉，重新在稿紙上寫下：「我們不是為了擁有永不裂開的殼而活著；我們鍛造硬殼，是為了在某個下雨的黃昏，有勇氣把它打開。」',
      },
    ],
  },
];

export interface SubscriptionTier {
  id: string;
  name: string;
  english: string;
  tagline: string;
  monthlyPrice: number;
  annualPrice: number;
  oneTime?: boolean;
  recommended?: boolean;
  features: string[];
  deliveryNote: string;
}

export const SUBSCRIPTION_TIERS: SubscriptionTier[] = [
  {
    id: 'single',
    name: '單期贊助',
    english: 'Single Issue Patron',
    tagline: '支持本期刊物《卷十四 · 甲蟲與存在》，獲得完整數位典藏版。',
    monthlyPrice: 120,
    annualPrice: 120,
    oneTime: true,
    features: [
      '本期完整圖文 PDF（300 DPI 高解析）',
      '收錄 5 幅微距攝影原寸數位海報',
      '〈第三場雨後的硬殼〉作者創作後記',
      '一次付清，不自動續訂',
    ],
    deliveryNote: '付款完成後立即寄送至您的電子信箱',
  },
  {
    id: 'reader',
    name: '月度讀者',
    english: 'Digital Reader',
    tagline: '為喜愛深度閱讀的你，每月送上一篇自然史與存在主義長文。',
    monthlyPrice: 180,
    annualPrice: 1800,
    features: [
      '解鎖全站歷史檔案與沙特對讀筆記',
      '每月 2 篇獨家中文哲學長文與攝影集',
      '原創有聲朗讀版短篇小說',
      '隨時可於會員頁一鍵取消續訂',
    ],
    deliveryNote: '可選月付或年付（年付享 83 折，省 NT$ 360）',
  },
  {
    id: 'collector',
    name: '年度典藏',
    english: 'Archival Print + Digital',
    tagline: '包含全站數位權限與每季寄送的手工線裝實體季刊。',
    monthlyPrice: 360,
    annualPrice: 3600,
    recommended: true,
    features: [
      '包含「月度讀者」全部數位權益',
      '每年 4 期美術紙精印實體季刊（免運寄送）',
      '附贈限量燙金編號甲蟲標本圖鑑明信片',
      '受邀參加季末線上哲學讀書會與沙龍',
    ],
    deliveryNote: '台灣與港澳免運；海外讀者另含掛號郵資',
  },
  {
    id: 'conservatory',
    name: '標本室贊助人',
    english: 'Founding Conservatory',
    tagline: '深度支持獨立中文哲學出版，永久列名刊末致謝頁。',
    monthlyPrice: 5800,
    annualPrice: 5800,
    oneTime: true,
    features: [
      '終身享有全站數位內容與未來所有特刊',
      '典藏精裝盒裝版《鞘翅誌 2026 年鑑》',
      '署名刊登於年度實體刊末「標本室贊助人」名錄',
      '一對一編輯部選書清單與獨立攝影簽名版畫',
    ],
    deliveryNote: '終身單次贊助，限量 100 席',
  },
];

export const PAYMENT_METHODS = [
  { id: 'card', label: '信用卡 / 簽帳卡', hint: 'Visa · Mastercard · JCB' },
  { id: 'linepay', label: 'LINE Pay', hint: '快速掃碼或行動授權' },
  { id: 'applepay', label: 'Apple Pay', hint: 'Face ID / Touch ID 一鍵付款' },
  { id: 'transfer', label: '銀行轉帳', hint: '提供專屬虛擬帳號（24 小時內有效）' },
] as const;

export type PaymentMethodId = (typeof PAYMENT_METHODS)[number]['id'];
