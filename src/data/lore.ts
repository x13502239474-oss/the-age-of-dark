import { LoreNode } from '../types/world';

export const LORE_NODES: LoreNode[] = [
  {
    id: 'first-flame',
    name: '初始之火',
    englishName: 'The First Flame',
    category: 'force',
    accent: 'ember',
    x: 50,
    y: 16,
    summary: '打破古龙时代灰寂混沌的最初源火，赋予世界“差异”——光与暗、生与死、热与冷。',
    deepLore:
      '初始之火并非永恒不灭的能源，它的诞生天然伴随着衰弱与熄灭的宿命。每一次传火都只是用强大的灵魂强行延迟黑暗的到来。',
    ds1ToDs3Evolution:
      '在DS1中，传火尚能引爆照亮整个火炉的烈焰；到了DS3，火焰已衰竭到几乎无力点燃灰烬，连空间与时间都因反复透支而坍缩。',
    connections: [
      { targetId: 'linking-cycle', label: '催生' },
      { targetId: 'soul-immortality', label: '孕育' },
      { targetId: 'gods', label: '赐予光之王魂' },
      { targetId: 'dark-soul', label: '伴生阴影' }
    ]
  },
  {
    id: 'soul-immortality',
    name: '灵魂与不朽',
    englishName: 'Souls & Immortality',
    category: 'concept',
    accent: 'gold',
    x: 24,
    y: 28,
    summary: '一切力量、记忆与理智的载体；当灵魂消散，生灵便只剩空洞躯壳。',
    deepLore:
      '古龙拥有超越生死的“石鳞不朽”，而火之时代的生灵则依靠灵魂维系存在。不死诅咒带来的并非真正的永生，而是记忆与自我在反复死亡中不断流失的活尸化折磨。',
    ds1ToDs3Evolution:
      '从DS1对“人性”与灵魂的渴求，到DS3无火余灰依靠“余火”暂获生机，灵魂的枯竭折射出整个宇宙生命力的彻底透支。',
    connections: [
      { targetId: 'undead', label: '维系理智' },
      { targetId: 'ancient-dragons', label: '对立于石鳞不朽' },
      { targetId: 'lords-of-cinder', label: '作为柴薪燃烧' }
    ]
  },
  {
    id: 'gods',
    name: '神族',
    englishName: 'The Gods of Anor Londo',
    category: 'faction',
    accent: 'gold',
    x: 76,
    y: 26,
    summary: '承接太阳王葛温与光之王魂的云端统治者，曾以雷霆与奇迹主宰尘世秩序。',
    deepLore:
      '神族并非全知全能的造物主，他们同样诞生于初始之火，会衰老、会恐惧、也会在火熄之时失去神力。亚诺尔隆德的幻象正是神族衰弱后的无奈遮掩。',
    ds1ToDs3Evolution:
      'DS1时众神多已远走他乡；到了DS3，连留守的暗月神葛温德林也被艾尔德利奇吞噬，神族王朝正式沦为历史遗迹。',
    connections: [
      { targetId: 'ancient-dragons', label: '讨伐并取代' },
      { targetId: 'humans', label: '赐予火之封印' },
      { targetId: 'linking-cycle', label: '强行维系' }
    ]
  },
  {
    id: 'ancient-dragons',
    name: '古龙',
    englishName: 'Everlasting Dragons',
    category: 'faction',
    accent: 'ash',
    x: 86,
    y: 50,
    summary: '太初灰雾中无生无死的不朽巨兽，在葛温的雷枪与白龙希斯的背叛下几近灭绝。',
    deepLore:
      '古龙象征着“火诞生之前”的永恒静默。哪怕在王朝更迭数千年后，仍有无数凡人与被除名的太阳长子渴望褪去脆弱血肉，通过古龙之道重返永恒。',
    ds1ToDs3Evolution:
      'DS1的灰烬湖尚存沉睡古龙；DS3的古龙顶则汇集了无数朝圣者与无名王者，诉说着对超越火暗轮回的古老向往。',
    connections: [
      { targetId: 'gods', label: '被击败于讨龙战争' },
      { targetId: 'soul-immortality', label: '超越灵魂循环' }
    ]
  },
  {
    id: 'linking-cycle',
    name: '传火循环',
    englishName: 'Cycle of Linking the Fire',
    category: 'concept',
    accent: 'ember',
    x: 50,
    y: 44,
    summary: '以伟大灵魂投入火炉强行延续火之时代的漫长轮回，也是困住世界数千年的宿命枷锁。',
    deepLore:
      '葛温点燃第一次传火后，“传火”从孤注一掷的牺牲异化为宗教预言与国家机器。然而每一次续火都让下一次燃烧更加短暂，终至世界化为灰烬。',
    ds1ToDs3Evolution:
      'DS1仍将传火包装为“被选中的不死人”的荣耀使命；DS3则彻底撕去光环，直白展现薪王拒绝归位、余灰被迫收割柴薪的苍凉真相。',
    connections: [
      { targetId: 'lords-of-cinder', label: '要求献祭' },
      { targetId: 'undead', label: '驱使朝圣' },
      { targetId: 'first-flame', label: '延缓熄灭' }
    ]
  },
  {
    id: 'lords-of-cinder',
    name: '薪王',
    englishName: 'Lords of Cinder',
    category: 'faction',
    accent: 'ember',
    x: 70,
    y: 66,
    summary: '曾以自身庞大灵魂成功延续初始之火的王者，燃尽后化作王座上的焦骨与余烬。',
    deepLore:
      '成为薪王并非永恒荣光，而是永无止境的灼烧煎熬。当洛斯里克王子拒绝履约，钟声甚至将早已死去的历代薪王从墓中强行拖回人间。',
    ds1ToDs3Evolution:
      'DS1中“薪王”仅指太阳王葛温一人；DS3中它演变为横跨数个时代的沉重头衔，最终所有薪王的残魂汇为火炉中的薪王化身。',
    connections: [
      { targetId: 'linking-cycle', label: '以身续火' },
      { targetId: 'undead', label: '由无火余灰追猎' }
    ]
  },
  {
    id: 'undead',
    name: '不死人与余灰',
    englishName: 'The Undead & Unkindled Ash',
    category: 'faction',
    accent: 'ash',
    x: 30,
    y: 56,
    summary: '身负黑暗印记、死而复生的受诅咒人类；在洛斯里克时代，连传火失败者亦化作“无火余灰”苏醒。',
    deepLore:
      '不死人每一次死亡都会被篝火拉回现世，直至丧失执念与目标沦为无智活尸。唯有怀抱微小却顽强使命感者，方能在漫长苦旅中保持清醒。',
    ds1ToDs3Evolution:
      'DS1主角是背负预言的“被选中的不死人”；DS3主角则更为卑微——连成为柴薪都不配的“无火余灰”，却最终握住了决定世界终局的钥匙。',
    connections: [
      { targetId: 'humans', label: '源于人类血脉' },
      { targetId: 'dark-soul', label: '内藏黑暗印记' },
      { targetId: 'linking-cycle', label: '被卷入轮回' }
    ]
  },
  {
    id: 'humans',
    name: '人类',
    englishName: 'Mankind & Pygmies',
    category: 'faction',
    accent: 'ash',
    x: 16,
    y: 74,
    summary: '原初矮人的后裔，体内流淌着分裂后的黑暗之魂碎片（人性），本应继承火熄之后的黑暗时代。',
    deepLore:
      '神明以“火之环”封印了人类体内的深暗力量，赋予他们脆弱短暂的肉身表象，却在火焰衰弱时导致黑暗印记浮现、不死诅咒爆发。',
    ds1ToDs3Evolution:
      '从DS1被教导畏惧黑暗的凡人，到DS3环印城揭开矮人王与环印骑士的尘封真相，人类终于看清自己与黑暗的本源羁绊。',
    connections: [
      { targetId: 'dark-soul', label: '血脉传承' },
      { targetId: 'undead', label: '诅咒显现' },
      { targetId: 'gods', label: '受其封印与牧养' }
    ]
  },
  {
    id: 'dark-soul',
    name: '黑暗之魂',
    englishName: 'The Dark Soul',
    category: 'force',
    accent: 'abyss',
    x: 44,
    y: 84,
    summary: '第四枚、也是最神秘的王魂。它不因火焰衰微而枯竭，反而在群星暗淡之时愈发深邃。',
    deepLore:
      '与其他三枚王魂不同，最初的矮人将黑暗之魂分享给后裔，化作无数份人性。它既能孕育温和平静的黑暗画卷，也会在受压迫与失控时狂暴化作深渊。',
    ds1ToDs3Evolution:
      'DS1仅在开场略微提及无名矮人与黑暗之魂；DS3《环印城》终于让它成为整部史诗的最终核心——奴隶骑士盖尔以生命凝炼出“黑暗之魂的颜料”。',
    connections: [
      { targetId: 'abyss', label: '失控畸变' },
      { targetId: 'humans', label: '分化为人性' },
      { targetId: 'first-flame', label: '互为光影两面' }
    ]
  },
  {
    id: 'abyss',
    name: '深渊',
    englishName: 'The Abyss',
    category: 'force',
    accent: 'abyss',
    x: 72,
    y: 86,
    summary: '人性失控、黑暗被扭曲压抑后爆发的无底暗潮，吞噬乌拉席露、小隆德与无数骑士的理智。',
    deepLore:
      '深渊并非黑暗的本来面目，而是人性在极度痛苦、贪婪与封印挤压下诞生的狂暴漩涡。一旦释放，连最坚定的神族骑士亦难以抵挡其侵蚀。',
    ds1ToDs3Evolution:
      '从DS1乌拉席露的马努斯深渊，到DS3法兰要塞的深渊监视者与幽邃教堂的深海预言，深渊如幽灵般贯穿每一个末世。',
    connections: [
      { targetId: 'dark-soul', label: '源于其失控狂化' },
      { targetId: 'lords-of-cinder', label: '侵蚀法兰不死队' }
    ]
  }
];
