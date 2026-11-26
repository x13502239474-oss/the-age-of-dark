import { ChronicleEvent } from '../types/world';

export const CHRONICLE_EVENTS: ChronicleEvent[] = [
  {
    id: 'age-of-ancients',
    era: '纪元零 · 太初灰雾',
    title: '古龙时代',
    englishTitle: 'Age of Ancients',
    gameLink: 'DS1',
    accent: 'ash',
    image: './art/realm-kiln.jpg',
    summary: '世界尚未有生与死、光与暗之分。唯有灰暗的迷雾、耸入天际的巨岩与不朽的古龙静默存在。',
    canonicalRecord:
      '【原作记载】在《黑暗之魂1》开场叙事中，太初世界是一片毫无差异的灰色荒原，被巨岩、古树与身披不朽石鳞的古龙主宰。',
    interpretationNote:
      '【推测与解读】古龙并非现代意义上的“活物”，它们更接近世界尚未被时间与差异撕裂前的永恒常态。',
    impact: '确立了魂系列宇宙最底层的哲学起点：一切繁荣、痛苦与悲剧，皆始于“混沌灰寂”被“差异”打破。',
    echoBetweenEras: '到了DS3的古龙顶与环印城尽头，当火焰彻底燃尽、万物化为灰白，世界仿佛正以残酷的讽刺重返太初之灰。',
    relatedCharacters: ['nameless-king', 'gwyn'],
    relatedRealmId: 'kiln'
  },
  {
    id: 'first-flame',
    era: '第一纪元 · 差异诞生',
    title: '初始之火诞生',
    englishTitle: 'Advent of the First Flame',
    gameLink: 'DS1 → DS3',
    accent: 'ember',
    image: './art/hero-first-flame.jpg',
    summary: '地底骤然燃起初始之火。随之而来的不是单纯的光明，而是“差异”本身——热与冷、生与死、光与暗。',
    canonicalRecord:
      '【原作记载】数名生灵从黑暗中被火吸引，在火中寻得四枚王魂：死之王尼特、混沌魔女伊扎里斯、太阳王葛温，以及被世人遗忘的矮人所得的“黑暗之魂”。',
    interpretationNote:
      '【合理推测】黑暗之魂与其他三枚王魂本质相异——火焰越盛，它越沉寂；火焰渐熄，它却越是壮大并分裂为无数人类的“人性”。',
    impact: '火之时代由此揭幕，四位王魂持有者联手向不朽古龙宣战，开启神明与凡人的历史。',
    echoBetweenEras: 'DS3最终决战的初始火炉，火焰已微弱到几乎只剩一簇炭火，与初生时的耀眼光辉形成触目惊心的对比。',
    relatedCharacters: ['gwyn', 'gael'],
    relatedRealmId: 'kiln'
  },
  {
    id: 'gwyn-sunlight',
    era: '第二纪元 · 讨龙建国',
    title: '葛温与太阳王朝',
    englishTitle: 'Gwyn & The Sunlight Dynasty',
    gameLink: 'DS1',
    accent: 'gold',
    image: './art/anor-londo-panorama.jpg',
    summary: '白龙希斯的背叛揭示了古龙鳞片的弱点。葛温以雷枪击碎石鳞，建立起俯瞰尘世的亚诺尔隆德。',
    canonicalRecord:
      '【原作记载】葛温率领银骑士与四骑士击败古龙，受封神王之位，分赐王魂碎片予白龙希斯与小隆德四王，并赐予人类矮人王环印城。',
    interpretationNote:
      '【DS3补完考据】DS3《环印城》揭示，在讨龙战争中人类环印骑士同样浴血奋战，但葛温因畏惧黑暗之魂，在战后为他们刻下火之封印并淡化了其功绩。',
    impact: '神族确立了以光、雷、奇迹与王权为核心的秩序，却也为日后神人与黑暗的深层裂痕埋下伏笔。',
    echoBetweenEras: '昔日雄伟的亚诺尔隆德在DS3中只剩残殿与冰冷月光，太阳王朝的荣耀沦为历史尘埃。',
    relatedCharacters: ['gwyn', 'nameless-king', 'solaire'],
    relatedRealmId: 'anor-londo'
  },
  {
    id: 'age-of-gods',
    era: '第三纪元 · 黄金余晖',
    title: '神明时代',
    englishTitle: 'The Age of Gods',
    gameLink: 'DS1',
    accent: 'gold',
    image: './art/anor-londo-darkmoon.jpg',
    summary: '在长达数不清的岁月里，众神居于云端王城，凡人国度仰望太阳与奇迹，仿佛光芒永不会熄灭。',
    canonicalRecord:
      '【原作记载】太阳长子因与古龙结盟而被剥夺神籍；混沌魔女试图以王魂再造初始之火却失控诞下混沌恶魔；渐渐地，初始之火开始显露衰微之兆。',
    interpretationNote:
      '【原创叙事补充】神明时代最辉煌的表象之下，裂纹早已蔓延——长子的放逐、恶魔的诞生、以及黑暗印记在人类身上的显现，都在宣告永恒不过是神族的妄念。',
    impact: '面对火焰渐熄的恐惧，葛温对黑暗之时代产生了刻骨的忌惮。',
    echoBetweenEras: 'DS3中的无名王者仍骑乘风暴龙守望古龙顶，成为那个遥远神明时代唯一仍在呼吸的活体残片。',
    relatedCharacters: ['nameless-king', 'gwyn', 'artorias'],
    relatedRealmId: 'anor-londo'
  },
  {
    id: 'first-linking',
    era: '第四纪元 · 焚神续火',
    title: '第一次传火',
    englishTitle: 'The First Linking of the Fire',
    gameLink: 'DS1 → DS3',
    accent: 'ember',
    image: './art/realm-kiln.jpg',
    summary: '当初始之火濒临熄灭，太阳王葛温告别王城与子女，孤身踏入火炉，以神王之魂作为柴薪强行延续火之时代。',
    canonicalRecord:
      '【原作记载】葛温将王魂分留诸方后投入火炉，自身被烈焰烧尽理智，化为守卫火炉的薪王；随行银骑士亦被烧成焦黑的黑骑士，从此游荡世间。',
    interpretationNote:
      '【核心主题】这是一场伟大却扭曲自然规律的牺牲。它违逆了“火熄暗生”的自然更替，将世界锁死在不断重演的传火循环之中。',
    impact: '“传火”从此成为贯穿整个世界的宿命枷锁，不死人被赋予收集王魂、前往火炉燃烧自身的使命。',
    echoBetweenEras: '在DS3最终战中，薪王化身第二阶段响起的正是葛温的战斗姿态与悲怆琴音——第一次传火的执念，从未真正离开火炉。',
    relatedCharacters: ['gwyn', 'lords-of-cinder', 'oscar'],
    relatedRealmId: 'kiln'
  },
  {
    id: 'abyss-spread',
    era: '第五纪元 · 暗潮涌动',
    title: '深渊蔓延',
    englishTitle: 'Spread of the Abyss',
    gameLink: 'DS1 → DS3',
    accent: 'abyss',
    image: './art/realm-abyss.jpg',
    summary: '乌拉席露的狂妄唤醒了失控的原始深渊，吞噬古国与狼骑士；黑暗的回声从此跨越千年，从未停歇。',
    canonicalRecord:
      '【原作记载】乌拉席露掘开马努斯之墓引发深渊灾变，四骑士之一亚尔特留斯孤身迎战却惨遭侵蚀；小隆德四王亦因渴求吸魂秘术而坠入黑暗。',
    interpretationNote:
      '【时代联系】虽经不死人斩杀马努斯，深渊碎片仍在后世不断重生，并催生出以狼血立誓、专司剿灭深渊的法兰不死队。',
    impact: '令世人将“黑暗”等同于扭曲与毁灭，加深了人类与神明对火之时代的病态依赖。',
    echoBetweenEras: 'DS3法兰要塞的深渊监视者们，戴着模仿亚尔特留斯的尖帽与狼徽，最终却仍重演了被深渊反噬的悲剧。',
    relatedCharacters: ['artorias', 'abyss-watchers'],
    relatedRealmId: 'abyss'
  },
  {
    id: 'rise-and-fall',
    era: '第六纪元 · 轮回兴衰',
    title: '王国兴衰',
    englishTitle: 'Rise and Fall of Kingdoms',
    gameLink: 'DS1 → DS3',
    accent: 'ash',
    image: './art/realm-undead-settlement.jpg',
    summary: '无数王国在同一片大地上崛起、传火、衰败、化为尘土。旧城的名字被遗忘，新的王旗又插在旧日灰烬之上。',
    canonicalRecord:
      '【原作记载】从罗德兰、多兰古雷格到卡萨斯、罪业之都与洛斯里克，历代强盛王国皆围绕火焰的兴衰而起伏。',
    interpretationNote:
      '【空间异变】由于传火循环被反复强行延续，时间与空间逐渐错位，不同时代的王国废墟开始向洛斯里克周边“汇聚漂移”。',
    impact: '世界不再拥有线性前进的历史，而沦为一场越烧越冷、越转越慢的疲惫轮回。',
    echoBetweenEras: 'DS3中，我们脚踏法兰毒沼却能拾得乌拉席露遗物，仰望伊鲁席尔却能看见亚诺尔隆德残殿——历史已堆叠成一座巨型坟场。',
    relatedCharacters: ['aldrich', 'dancer', 'lords-of-cinder'],
    relatedRealmId: 'irithyll'
  },
  {
    id: 'age-of-lothric',
    era: '第七纪元 · 制度传火',
    title: '洛斯里克时代',
    englishTitle: 'The Age of Lothric',
    gameLink: 'DS3',
    accent: 'gold',
    image: './art/realm-lothric.jpg',
    summary: '洛斯里克将传火彻底制度化，倾举国之力培育具备传火资质的王室血脉，却迎来了彻底的疲惫与反叛。',
    canonicalRecord:
      '【原作记载】王室通过漫长培育生下幼子洛斯里克，他生而病弱却被赋予成为薪王的唯一使命；长兄洛里安为保护弟弟，自愿分担其诅咒而失去双腿与声音。',
    interpretationNote:
      '【合理推测】当传火沦为冷酷的血统祭祀，洛斯里克在大书库贤者的启迪下，看透了无休止燃烧的荒谬。',
    impact: '高墙突兀升起，王国陷入封闭与衰败，骑士、祭司与学者各自沉沦于狂热或绝望。',
    echoBetweenEras: '与DS1时代不死人尚怀“寻得太阳或使命”的朴素信念相比，洛斯里克时代弥漫着对循环本身的彻底厌倦。',
    relatedCharacters: ['lothric-prince', 'lorian-prince', 'dancer'],
    relatedRealmId: 'lothric'
  },
  {
    id: 'lords-refuse',
    era: '第八纪元 · 钟声与背弃',
    title: '薪王拒绝传火',
    englishTitle: 'The Lords Abandon Their Thrones',
    gameLink: 'DS3',
    accent: 'ember',
    image: './art/realm-firelink.jpg',
    summary: '洛斯里克王子拒绝传火，末世钟声响彻天地。被迫苏醒的历代薪王们却同样离开王座，各自回到腐朽的故地。',
    canonicalRecord:
      '【原作记载】深渊监视者、巨人尤姆、噬神者艾尔德利奇与洛斯里克王子皆未归位；唯有矮小的放逐者鲁道斯仍枯坐王座，静候无火余灰归来。',
    interpretationNote:
      '【叙事意义】就连曾经亲身燃烧过的薪王们，也不愿再承受一次毫无尽头的烈焰煎熬——这本身就是对火之时代最有力的控诉。',
    impact: '传火祭祀场被迫唤醒连成为柴薪资格都没有的失败者——“无火余灰”，去猎杀昔日的英雄与暴君。',
    echoBetweenEras: '从DS1寻找四位远古王魂，到DS3追猎四位逃离王座的昔日薪王，传火之火已虚弱到必须反复焚烧旧炭。',
    relatedCharacters: ['lords-of-cinder', 'abyss-watchers', 'aldrich', 'lothric-prince'],
    relatedRealmId: 'firelink'
  },
  {
    id: 'age-of-ash',
    era: '终焉纪元 · 余烬散尽',
    title: '灰烬时代',
    englishTitle: 'The Age of Ash & Dark',
    gameLink: 'DS3',
    accent: 'abyss',
    image: './art/realm-ringed-city.jpg',
    summary: '当所有柴薪燃尽，火焰微弱到甚至无法照亮脚下灰堆。世界抵达时间尽头，迎来它迟到了数千年的真正命运。',
    canonicalRecord:
      '【原作记载】无火余灰击败薪王化身，面临数种终局：微弱续火、呼唤防火女熄灭火焰静待未来微光，或由游魂之王篡夺火焰；而在环印城尽头，黑暗之魂的血脉被绘入全新的寒冷画中世界。',
    interpretationNote:
      '【终极回响】无论选择灭火还是绘出新世界，黑暗之魂三部曲最终都在说同一件事：执着于永不落幕的白昼终将腐朽，唯有接纳终结，新的微光才可能在黑夜之后诞生。',
    impact: '漫长的火之时代画上句号，灰烬落定，黑暗与寂静重新归还于世。',
    echoBetweenEras: '从葛温点燃第一缕薪火，到盖尔在灰烬荒漠中倒下，横跨两个时代的史诗终于迎来了它苍凉而温柔的休止符。',
    relatedCharacters: ['gael', 'gwyn', 'lords-of-cinder'],
    relatedRealmId: 'ringed-city'
  }
];
