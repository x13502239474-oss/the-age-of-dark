import { RealmData } from '../types/world';

export const REALMS: RealmData[] = [
  {
    id: 'kiln',
    name: '初始火炉',
    englishName: 'Kiln of the First Flame',
    eraTag: '传火终焉 · DS1 & DS3',
    subtitle: '万火归一的灰烬荒原，亦是一切循环的起点与墓碑',
    mapX: 50,
    mapY: 16,
    accent: 'ember',
    soundProfile: 'first-flame',
    image: './art/realm-kiln.jpg',
    summary:
      '这里曾是初始之火于古树根系深处燃起的圣地。历经无数次传火后，天地早已被烈焰烧成灰白色的荒漠，诸国残骸如墓碑般向火炉倾倒。',
    geography:
      '在罗德兰时代，火炉深埋于王器祭坛之下，由被烧成黑曜石与白灰的宏伟廊柱环绕；到了洛斯里克末世，空间彻底坍缩，破碎的城堡尖塔与高墙在暗红蚀日下向中央倾斜，仿佛整个世界都在坠入最后一点余烬。',
    history:
      '葛温曾在此将自身灵魂投入将熄之火，以神明之躯续命火之时代。其后无数薪王与不死人步其后尘，燃烧自身、留下灰烬，直至灰烬本身都再难点燃熊熊烈火。',
    keyEvents: [
      '古龙时代终结前，初始之火于黑暗地底诞生',
      '太阳王葛温率领银骑士踏入火炉，完成第一次传火',
      '历代薪王的残魂于此融为一体，化作守护火炉的薪王化身',
      '无火余灰抵达蚀日之下，直面传火、灭火或篡火的终极抉择'
    ],
    relatedCharacters: ['gwyn', 'lords-of-cinder', 'solaire'],
    connectedRealms: ['firelink', 'lothric', 'ringed-city'],
    hiddenStoryTitle: '灰烬中的无名甲胄',
    hiddenStory:
      '若俯身细看火炉边缘堆积成丘的灰尘，仍能辨认出早已锈蚀的武器与王冠碎片。它们不属于任何一位被史书记载的伟大王者，而属于无数默默燃烧却连名字也未能留下的无名不死人。传火的史诗，实由沉默的骸骨筑成。',
    bonfire: {
      name: '初始火炉篝火',
      quote: '当最后一把螺旋剑插入灰堆，火焰不再咆哮，只在风中发出将死之人的轻叹。',
      loreReveal: '【原作考据】DS1与DS3的最终决战皆位于初始火炉，但DS3中的火炉已是无数时代空间扭曲叠加后的尽头，象征传火循环已逼近物理与形而上的双重崩溃。',
      hiddenClue: '你似乎听见远处钟声与风声交织——那是五座王座空置太久后的回响。'
    }
  },
  {
    id: 'firelink',
    name: '传火祭祀场',
    englishName: 'Firelink Shrine',
    eraTag: '轮回枢纽 · DS1 & DS3',
    subtitle: '不死人与余灰暂歇的荒废圣所，亦是宿命启程的十字路口',
    mapX: 46,
    mapY: 36,
    accent: 'ember',
    soundProfile: 'wind-ruins',
    image: './art/realm-firelink.jpg',
    summary:
      '石砌的圆形圣所敞开于灰暗苍穹之下。无论是在罗德兰的断壁残垣，还是洛斯里克的五座王座之间，祭祀场的篝火始终是旅人唯一可以喘息的孤岛。',
    geography:
      '罗德兰的祭祀场依山而建，向下通往小隆德与墓地，向上仰望不死教区与亚诺尔隆德；洛斯里克的祭祀场则与尘世隔绝，五座高耸的石制王座环绕中央螺旋剑篝火，墙外便是无尽的灰烬墓地。',
    history:
      '它并非某座王国的王宫，而是为“传火仪式”本身修建的祭坛。每一位受召而来的不死人或无火余灰，都在此聆听使命、告别同行者，最终踏上不再归来的道路。',
    keyEvents: [
      '传火圣女与防火女世代守护祭祀场篝火，维系不死人的归处',
      '钟声敲响，唤醒沉睡于墓中的历代薪王与无火余灰',
      '五座王座重新迎来薪王柴薪，通往初始火炉的仪式再度开启'
    ],
    relatedCharacters: ['oscar', 'lords-of-cinder', 'lothric-prince'],
    connectedRealms: ['kiln', 'lothric', 'undead-settlement'],
    hiddenStoryTitle: '无火祭祀场的倒影',
    hiddenStory:
      '在洛斯里克高墙之外的幽暗山谷深处，竟存在一座与祭祀场完全相同却彻底陷入漆黑的废墟。没有火焰，没有防火女，只有漆黑天空下独自守望的英雄古达——那是火已熄灭的过去，或是注定到来的未来。',
    bonfire: {
      name: '祭祀场螺旋剑',
      quote: '一切归途都通向此处，而此处却不属于任何活人的国度。',
      loreReveal: '【时代呼应】从DS1残破敞开的石庭，到DS3被王座环抱的封闭圣堂，传火已从神明留下的孤注一掷，演变为一套冰冷而制度化的国家祭典。',
      hiddenClue: '凝视中央的王座，你会发现最高那座王座的铭文仍未完全磨损。'
    }
  },
  {
    id: 'lothric',
    name: '洛斯里克王国',
    englishName: 'Kingdom of Lothric',
    eraTag: '末世王城 · DS3',
    subtitle: '以传火为立国之本的峻峭王都，最终却在王子的沉默中荒废',
    mapX: 30,
    mapY: 42,
    accent: 'gold',
    soundProfile: 'wind-ruins',
    image: './art/realm-lothric.jpg',
    summary:
      '高耸入云的哥特式城塞突兀地拔地而起，高墙之下是绵延的灰雾与祈祷的游魂。洛斯里克倾尽数代血脉，只为培育出最完美的薪王，却迎来了彻底的背弃。',
    geography:
      '王国呈垂直阶梯状向上延伸：最底层是被割裂的高墙与不死聚落，中层是骑士驻守的城堡与大书库，最高处则是俯瞰整片灰暗大地的双王子圣堂。',
    history:
      '洛斯里克王室以“骑士、祭司、贤者”三柱治国，更将传火视为神圣国策。然而当最受期待的幼子洛斯里克目睹传火背后的残酷真相，拒绝登上王座，整座王国随火焰一同陷入停滞与腐朽。',
    keyEvents: [
      '洛斯里克王室为追求完美薪王血脉，步入近乎疯狂的仪式与实验',
      '兄长洛里安讨伐恶魔王子，却自愿与病弱的弟弟分担诅咒',
      '冷冽谷舞娘受沙力万指派，封锁高墙通往王城的必经之路',
      '双王子在圣堂顶端静候火焰熄灭，拒绝成为新的柴薪'
    ],
    relatedCharacters: ['lothric-prince', 'lorian-prince', 'dancer'],
    connectedRealms: ['firelink', 'undead-settlement', 'kiln'],
    hiddenStoryTitle: '大书库的蜡池与贤者低语',
    hiddenStory:
      '大书库的学者们曾将头颅浸入滚烫白蜡，以抵御书页中溢出的诅咒与异界低语。正是某位叛逆的贤者，在年幼的洛斯里克耳边种下了对传火循环的怀疑——让一个为火而生的王朝，亲手选择走向黑暗。',
    bonfire: {
      name: '洛斯里克高墙篝火',
      quote: '高墙之上，骑士们仍在巡逻，却早已忘记自己究竟在守护哪一位君王。',
      loreReveal: '【原创解读】洛斯里克并非被外敌攻破，而是死于自身最虔诚的信仰。当“传火”从牺牲沦为血统培育的机器，它的崩塌便已注定。',
      hiddenClue: '高墙尽头的冷冽谷波尔多与舞娘，皆曾是远方冰城流放而来的旧日贵族。'
    }
  },
  {
    id: 'anor-londo',
    name: '亚诺尔隆德',
    englishName: 'Anor Londo',
    eraTag: '众神王城 · DS1 & DS3',
    subtitle: '曾沐浴永恒黄金落日的神明之都，终在漫长寒夜中化为冰冷空壳',
    mapX: 67,
    mapY: 28,
    accent: 'gold',
    soundProfile: 'cathedral-echo',
    image: './art/anor-londo-panorama.jpg',
    isFeaturedAnorLondo: true,
    summary:
      '矗立于云海群峰之巅的众神王城。巍峨的飞扶壁、辽阔的仪式长阶与辉煌大教堂，见证了太阳王朝最灿烂的荣光，也埋藏着神明时代最深沉的谎言。',
    geography:
      '在DS1的时代，它被永不落幕的苍白黄金夕阳笼罩，雄伟却空无一人；到了DS3的纪元，昔日神殿已沉入伊鲁席尔的寒霜黑夜，大教堂被黑暗淤泥吞噬，唯余苍白石阶诉说昔日威仪。',
    history:
      '太阳王葛温击败古龙后，在此建立众神居所。然而随着初始之火衰微、葛温离城传火，诸神相继远走，只余幼子葛温德林以幻象维系着金色的黄昏。数个时代后，噬神者艾尔德利奇占据了这座神明圣殿。',
    keyEvents: [
      '葛温在此建立太阳王朝，银骑士守护高耸的大教堂与长阶',
      '长子因与古龙结盟被剥夺神籍，雕像遭摧毁，名字自史册抹去',
      '猎龙者翁斯坦与刽子手斯摩镇守王城正殿，守护公主的幻象',
      '暗月神葛温德林被教宗沙力万囚禁，最终遭艾尔德利奇吞噬'
    ],
    relatedCharacters: ['gwyn', 'nameless-king', 'aldrich', 'solaire'],
    connectedRealms: ['irithyll', 'boreal-valley', 'kiln'],
    hiddenStoryTitle: '破碎的黄昏幻象',
    hiddenStory:
      '亚诺尔隆德那令人目眩的金色落日，不过是留守的暗月神编织的一场温柔骗局。一旦真相被刺破，阳光瞬间消散，王城便显露出它早已冰冷、空寂、被诸神抛弃的真实夜色。',
    bonfire: {
      name: '暗月灵庙篝火',
      quote: '黄金会褪色，神明会离去，唯有空荡大殿中的回声仍忠实于昔日的誓言。',
      loreReveal: '【重点探索场景】你可以进入完整的“亚诺尔隆德全景探索模式”，亲自穿行于城墙、大阶梯、正殿与暗月灵庙之间，揭开幻象背后的秘密。',
      hiddenClue: '点击“踏入亚诺尔隆德完整探索”以进入专属交互场景。'
    }
  },
  {
    id: 'undead-settlement',
    name: '不死聚落',
    englishName: 'Undead Settlement',
    eraTag: '流放之地 · DS3',
    subtitle: '悬于高墙之下的灰暗村落，收容着被世人驱逐的诅咒之民',
    mapX: 22,
    mapY: 57,
    accent: 'ash',
    soundProfile: 'wind-ruins',
    image: './art/realm-undead-settlement.jpg',
    summary:
      '当洛斯里克的高墙从大地升起，通往外界的大桥随之断裂，山脚下这座破败的聚落便成了不死人最后的归宿——也是将他们送往幽邃教堂的屠宰场与囚笼。',
    geography:
      '歪斜的木石屋舍紧贴悬崖峭壁，铁笼悬垂于半空，浓烟从焚烧尸骸的广场缓缓升起。远方古老的石桥与瞭望塔仍矗立在雾中，巨人射手在塔顶默默守护着白桦树。',
    history:
      '聚落居民世代承担着埋葬与运送不死人的职责。随着诅咒蔓延与幽邃教派渗透，生者与死者的界限彻底模糊，居民陷入诡异的狂热祭祀，甚至将畸变巨树奉为神明。',
    keyEvents: [
      '洛斯里克高墙抬升，聚落与王城之间的通道彻底断绝',
      '不死人被成批装入铁笼，沿活祭品之路送往幽邃教堂',
      '游魂穴屋中，累积者们以脊椎骨筑起扭曲的血亲祭坛'
    ],
    relatedCharacters: ['oscar', 'aldrich'],
    connectedRealms: ['lothric', 'firelink', 'abyss'],
    hiddenStoryTitle: '高塔上的巨人与白桦树',
    hiddenStory:
      '伫立于箭塔顶端的古巨人曾向每一位旅人射出巨箭，但只要你手中握着嫩白树枝，他便会放下弓弦，低声称你为朋友。在这片充满恐惧与献祭的土地上，笨拙的善意反而显得格外苍凉。',
    bonfire: {
      name: '悬崖地下室篝火',
      quote: '铁笼在风中轻轻摇晃，里面装着不再死去、却也早已不再活着的人。',
      loreReveal: '【世界观联系】不死聚落延续了DS1“北方不死院”与“不死镇”的悲剧母题：人类对不死诅咒的恐惧，总在驱逐与囚禁中酿成更深的畸变。',
      hiddenClue: '穿过活祭品之路的沼泽，便能听见法兰不死队永不停歇的剑戟交鸣。'
    }
  },
  {
    id: 'irithyll',
    name: '伊鲁席尔',
    englishName: 'Irithyll of the Boreal Valley',
    eraTag: '月下孤城 · DS3',
    subtitle: '笼罩在苍白冷月与细雪中的典雅古城，神明余裔最后的栖所',
    mapX: 74,
    mapY: 46,
    accent: 'frost',
    soundProfile: 'boreal-frost',
    image: './art/realm-boreal-valley.jpg',
    summary:
      '跨过被结界封锁的石桥，映入眼帘的是整片世界最为凄美的奇迹——尖塔林立的月光之城。然而在静谧的雪夜之下，暴君教宗沙力万正以冰冷铁腕统治着旧日神族的遗民。',
    geography:
      '城池依冰谷悬崖而建，洁白石雕廊柱、拱桥与教堂在永恒的银蓝月色下泛着寒光。沿着城市最高处的回廊向上，便能直抵被黑夜吞没的亚诺尔隆德。',
    history:
      '伊鲁席尔本是旧神血脉与暗月骑士团守护的圣城。直到出身绘画世界的野心家沙力万篡夺教宗之位，勾结噬神者艾尔德利奇，将暗月神囚禁于旧殿，并把不服从的王族流放为狂暴的征战骑士。',
    keyEvents: [
      '沙力万在罪业之都见识到永不熄灭的罪业之火，从此野心彻底燃烧',
      '教宗篡夺伊鲁席尔统治权，建立外征骑士制度流放旧神后裔',
      '暗月骑士团几近覆灭，唯有高塔上的幽儿希卡仍在孤独祈祷'
    ],
    relatedCharacters: ['dancer', 'aldrich', 'gwyn'],
    connectedRealms: ['anor-londo', 'boreal-valley', 'abyss'],
    hiddenStoryTitle: '幽灵般的月夜巡游',
    hiddenStory:
      '在伊鲁席尔空寂的石板街道上，偶尔会浮现出一对并肩缓行的半透明虚影——那是尚未堕落为野兽之前的舞娘与外征骑士。哪怕记忆与形体早已支离破碎，他们仍本能地沿着故乡的月光街道漫步。',
    bonfire: {
      name: '伊鲁席尔街道篝火',
      quote: '无论你去往何方，只要仰望同一轮冷月，便永远无法真正离开伊鲁席尔。',
      loreReveal: '【美学对照】伊鲁席尔的冰蓝月色，与初始火炉的橙红余烬形成最冷峻的视觉对位，象征神明荣光冷却后的苍白残影。',
      hiddenClue: '沿大教堂后方的升降机向上，昔日太阳王城的残骸正静静等待着你。'
    }
  },
  {
    id: 'boreal-valley',
    name: '冷冽谷',
    englishName: 'The Boreal Valley Gorge',
    eraTag: '寒霜峡谷 · DS3',
    subtitle: '风雪呼啸的深谷隘口与罪业深渊的入口，流放与诅咒的边缘',
    mapX: 60,
    mapY: 57,
    accent: 'frost',
    soundProfile: 'boreal-frost',
    image: './art/realm-boreal-valley.jpg',
    summary:
      '在伊鲁席尔优雅尖塔的脚下，是深不见底的寒霜裂谷与地下监牢。冰冷的雾气锁住了石桥与断崖，也埋藏着教宗的秘密、罪业之火的余孽与无数被遗忘的囚徒。',
    geography:
      '险峻的冰雪峡谷串联起卡萨斯地下墓地、伊鲁席尔大桥与阴森的地下监牢。冷风穿过巨型冰柱与残破哨塔，发出如铁链拖曳般的低鸣。',
    history:
      '冷冽谷曾是通往神明故地的天然屏障，任何没有携带“小人偶”的旅人都将被无形结界拒之门外。而深谷之下的监牢，则关押着触怒教宗的异端、古龙追随者与被遗弃的巨人。',
    keyEvents: [
      '沙力万赐予流放骑士“教宗眼戒”，令他们在异乡逐渐化作只知杀戮的野兽',
      '地下监牢的狱卒以烙铁折磨囚徒，维系着令人窒息的恐惧秩序',
      '沿着峡谷最深处前行，可抵达巨人尤姆曾经守护的罪业之都'
    ],
    relatedCharacters: ['dancer', 'lords-of-cinder', 'nameless-king'],
    connectedRealms: ['irithyll', 'anor-londo', 'abyss'],
    hiddenStoryTitle: '望向古龙顶的石雕',
    hiddenStory:
      '在地下监牢一处面向绝壁的石台边，静坐着一具面朝远方群峰的枯萎古龙信徒遗骸。若模仿他的姿势静默冥想，风雪便会带你跨越空间，抵达那座被神明抹去姓名的古龙之顶。',
    bonfire: {
      name: '冷冽谷大桥篝火',
      quote: '寒风吹散了火焰的温度，却吹不散刻在骨髓里的流放之痛。',
      loreReveal: '【地理关联】冷冽谷既是伊鲁席尔的门户，也是通往罪业之都与古龙顶（无名王者所在）的隐秘中转站。',
      hiddenClue: '桥面上的冰霜裂痕，仍残留着沙力万野兽扑袭时的爪印。'
    }
  },
  {
    id: 'ringed-city',
    name: '环印城',
    englishName: 'The Ringed City',
    eraTag: '世界尽头 · DS3',
    subtitle: '神明赐予矮人王的黄金牢笼，亦是黑暗之魂沉睡的终焉之地',
    mapX: 83,
    mapY: 74,
    accent: 'gold',
    soundProfile: 'wind-ruins',
    image: './art/realm-ringed-city.jpg',
    summary:
      '矗立在时间与空间彻底崩塌的“世界尽头”。昔日太阳王葛温将这座宏伟城邦赐予最初的人类矮人王，名为恩赐，实为封印——把黑暗之魂永远隔绝在火之时代之外。',
    geography:
      '层层叠叠的古老巨石城墙被暗沉藤蔓覆盖，深陷泥沼的神殿与高塔向无尽虚空倾斜。而在公主费莲诺尔的圣殿之外，是一望无际、掩埋了所有王国与时代的苍白灰烬荒漠。',
    history:
      '古龙战争结束后，矮人族因掌握黑暗之魂而被神族忌惮。葛温将幼女费莲诺尔留在此地沉睡，以她的梦境冻结环印城的时间。当梦境破碎，数千年的时光瞬间倾泻，整座城邦刹那化作风沙与废墟。',
    keyEvents: [
      '葛温赐予矮人王环印城，并以“火之封印”束缚环印骑士与黑暗之魂',
      '费莲诺尔怀抱破裂之卵陷入永恒沉睡，维系城邦最后的虚幻宁静',
      '奴隶骑士盖尔跨越漫长岁月抵达灰烬荒漠，吞噬干涸的黑暗之魂血脉',
      '在世界彻底归于灰白之时，两位无名之辈为“黑暗之魂的颜料”展开终焉之战'
    ],
    relatedCharacters: ['gael', 'gwyn', 'artorias'],
    connectedRealms: ['kiln', 'abyss'],
    hiddenStoryTitle: '没有名字的终局之战',
    hiddenStory:
      '当所有神明、王者与国家都化作脚下细沙，留在时间尽头的既非神王也非救世主，而是一名卑微的奴隶骑士与一名无火余灰。他们不为延续旧世界而战，只为给尚未诞生的寒冷画中世界带回一滴真正的“黑暗”。',
    bonfire: {
      name: '费莲诺尔寝宫篝火',
      quote: '触碰那枚干裂的壳吧——唯有打破凝固的梦境，才能看见世界真正的尽头。',
      loreReveal: '【DS1与DS3的最终闭环】环印城揭露了自DS1起便深埋的秘密：人类之暗曾与神明并肩讨伐古龙，却在胜利后遭到了长达数个纪元的篡史与放逐。',
      hiddenClue: '风沙深处，一袭破烂的暗红披风正缓缓站起。'
    }
  },
  {
    id: 'abyss',
    name: '深渊区域',
    englishName: 'The Abyss & Farron',
    eraTag: '原初之暗 · DS1 & DS3',
    subtitle: '人性失控后涌出的无底暗潮，吞噬王国、骑士与一切秩序',
    mapX: 34,
    mapY: 77,
    accent: 'abyss',
    soundProfile: 'abyss-void',
    image: './art/realm-abyss.jpg',
    summary:
      '黑暗本是与火相伴的宁静深影，却因神明的恐惧、封印与人类贪欲的扭曲而化作狂暴的深渊。从乌拉席露的惨剧到法兰要塞的毒沼，深渊的侵蚀从未真正停止。',
    geography:
      '破碎的古代巨石碑林缓缓沉入紫黑色浓雾之中，失去形体的人性幻影如幽火般在虚无中游荡。而在地面之上，法兰不死队的要塞早已在岁月中腐化为弥漫瘴气的幽暗森林。',
    history:
      '在罗德兰的远古年代，乌拉席露的居民受蛊惑掘开原初矮人马努斯之墓，释放了狂暴深渊。狼骑士亚尔特留斯孤身入暗却终遭吞噬；数个时代后，仰慕他的法兰不死队立誓镇压深渊，却同样在永无止境的污染中陷入自相残杀。',
    keyEvents: [
      '乌拉席露掘开马努斯之墓，失控的人性化作深渊吞没整座古国',
      '亚尔特留斯与深渊签订契约，以断臂与理智为代价守护灰狼希夫',
      '小隆德四王坠入黑暗，整座水城被迫灌水封印',
      '法兰不死队共饮狼血成为薪王，最终却因深渊侵蚀在灵庙中永恒厮杀'
    ],
    relatedCharacters: ['artorias', 'abyss-watchers', 'gael'],
    connectedRealms: ['undead-settlement', 'boreal-valley', 'ringed-city'],
    hiddenStoryTitle: '深渊并非最初的黑暗',
    hiddenStory:
      '温和的黑暗本应是火熄之后庇护人类的静谧港湾，正如绘画少女所期盼的那样。可当神明以火之环强行压抑黑暗、人类又在绝望中任由执念发酵，宁静的暗影便腐化为吞噬理智的狂渊。',
    bonfire: {
      name: '深渊监视者灵庙篝火',
      quote: '狼血仍在滚烫，而他们早已分不清剑锋所指究竟是深渊，还是曾经的同袍。',
      loreReveal: '【悲剧传承】DS1亚尔特留斯的孤勇，在DS3演变为法兰不死队整支军团的集体宿命——凡凝视深渊者，终将与深渊同葬。',
      hiddenClue: '倾听浓雾中的剑鸣，那里回荡着昔日狼骑士的招式。'
    }
  }
];
