import { CharacterData } from '../types/world';

export const CHARACTERS: CharacterData[] = [
  {
    id: 'gwyn',
    name: '太阳王葛温',
    englishName: 'Gwyn, Lord of Cinder',
    title: '初代太阳王 · 首位薪王',
    era: '太阳王朝 · DS1 & DS3 回响',
    accent: 'ember',
    layoutStyle: 'monolith',
    image: './art/char-gwyn.jpg',
    epigraph: '「他以雷霆撕裂古龙的永恒，却终究无法撕裂自己对黑夜的恐惧。」',
    identity: '初始之火的最初王魂持有者、亚诺尔隆德的缔造者、众神之王，亦是第一位将自身投入火炉的薪王。',
    journey:
      '葛温曾以万道雷枪终结古龙时代，建立辉煌的太阳王朝。然而当初始之火开始衰微、黑暗之魂悄然苏醒，这位畏惧“黑暗时代”的神王分赐王魂予后世，只身率领银骑士踏入初始火炉，以自身为柴强行延续火之时代。',
    keyEvents: [
      '率众神与银骑士讨伐不朽古龙，建立亚诺尔隆德',
      '将环印城赐予人类矮人王并暗中刻下火之封印',
      '因畏惧火焰熄灭而焚身传火，化作失去理智的焦枯薪王'
    ],
    relationships: [
      { targetId: 'nameless-king', name: '无名王者', relation: '被剥夺神籍的太阳长子' },
      { targetId: 'artorias', name: '亚尔特留斯', relation: '麾下四骑士之一' },
      { targetId: 'lords-of-cinder', name: '历代薪王', relation: '传火宿命的开创者' }
    ],
    legacy:
      '他不是单纯的英雄，也非简单的暴君。他的伟大与恐惧共同铸就了整个黑暗之魂世界的轮回悲剧——当终战响起三声低沉琴音时，世人所面对的不过是一位燃尽一切的垂暮老王。',
    literaryPortrait:
      '王冠早已在漫长烈焰中失去光泽，灰白长须垂落在焦黑的王袍之上。曾经令天空震颤的阳光之雷，如今只剩剑锋上一点摇曳欲熄的余烬。他不再记得自己的名字，不再记得亚诺尔隆德的夕阳，只剩下刻入骨髓的执念：绝不让这最后一缕火光熄灭。',
    realmId: 'kiln'
  },
  {
    id: 'artorias',
    name: '深渊漫步者 · 亚尔特留斯',
    englishName: 'Knight Artorias the Abysswalker',
    title: '王下四骑士 · 孤狼骑士',
    era: '乌拉席露灾变 · DS1 传说 / DS3 法兰传承',
    accent: 'abyss',
    layoutStyle: 'tall-portrait',
    image: './art/char-artorias.jpg',
    epigraph: '「世人传颂他斩断深渊的丰功伟绩，却无人知晓他最后只来得及救下一匹幼狼。」',
    identity: '太阳王葛温麾下四骑士之一，以坚定意志与大剑剑术闻名，与灰狼希夫并肩作战的悲剧骑士。',
    journey:
      '当狂暴深渊吞没古国乌拉席露，亚尔特留斯孤身踏入暗潮。他在与深渊之父的搏杀中左臂粉碎、理智崩塌，却在彻底被侵蚀前的最后一刻，用大盾为年幼的灰狼希夫筑起守护结界。',
    keyEvents: [
      '与深渊生灵订立契约，习得漫步深渊之秘术',
      '孤身前往乌拉席露阻击深渊蔓延，力竭败北并遭黑暗吞噬',
      '后世误将其功绩归于他名下，法兰不死队以他的剑术与狼血立誓'
    ],
    relationships: [
      { targetId: 'gwyn', name: '太阳王葛温', relation: '誓死效忠的君王' },
      { targetId: 'abyss-watchers', name: '法兰不死队', relation: '跨越数个时代的追随者与继承者' }
    ],
    legacy:
      '黑暗之魂史上最动人的骑士悲剧。他的失败被史书粉饰为胜利，而真正的崇高恰恰藏在他明知必败却仍挥剑挡在希夫身前的瞬间。',
    literaryPortrait:
      '残破的钴蓝披风浸满紫黑淤泥，断折的左臂无力垂落，唯有右手紧握的大剑仍在黑暗中嘶鸣。哪怕神智早已被狂渊撕碎，那具残破甲胄中依然回荡着骑士最后的骄傲与哀鸣。',
    realmId: 'abyss'
  },
  {
    id: 'solaire',
    name: '阿斯托拉的索拉尔',
    englishName: 'Solaire of Astora',
    title: '太阳战士 · 追光旅人',
    era: '罗德兰巡礼 · DS1',
    accent: 'gold',
    layoutStyle: 'split-cathedral',
    image: './art/char-solaire.jpg',
    epigraph: '「如果我也能如此耀眼就好了……就像那轮高悬云端的太阳。」',
    identity: '来自阿斯托拉的虔诚太阳战士，自愿成为不死人踏入罗德兰，只为寻找“属于自己的太阳”。',
    journey:
      '在这片充满背叛、疯狂与绝望的土地上，索拉尔以近乎天真的坦诚与温暖一次次伸出援手。然而随着旅程深入地下黑暗，他越是渴望光明，越容易被虚假的光芒吞噬。',
    keyEvents: [
      '在城外不死镇高台眺望苍白阳光，赠予旅人白标记蜡石',
      '于亚诺尔隆德的篝火旁短暂喘息，与旅人并肩迎战双王卫',
      '在废都伊扎里斯面临被太阳虫寄生而陷入疯狂的宿命分岔'
    ],
    relationships: [
      { targetId: 'gwyn', name: '太阳王葛温', relation: '所崇敬的太阳信仰源头' },
      { targetId: 'oscar', name: '奥斯卡', relation: '同出身阿斯托拉的不死骑士' }
    ],
    legacy:
      '他是黑暗之魂世界中最温暖的灯火。没有传奇神力，没有显赫王血，却凭借纯粹的善意与坚持，成为无数旅人在至暗时刻仍愿前行的理由。',
    literaryPortrait:
      '陈旧的铁桶头盔掩不住话语中的热忱，手绘在战袍胸前的太阳早已斑驳褪色。当整座世界都在缓慢冷却，唯独这个孤独的骑士仍站在断壁残垣之间，向灰蒙蒙的天空张开双臂。',
    realmId: 'anor-londo'
  },
  {
    id: 'oscar',
    name: '阿斯托拉的奥斯卡',
    englishName: 'Oscar, Knight of Astora',
    title: '引路骑士 · 命运交付者',
    era: '北方不死院 · DS1',
    accent: 'ash',
    layoutStyle: 'tall-portrait',
    image: './art/char-oscar.jpg',
    epigraph: '「我的使命到此为止了……但愿你能替我看看，传火预言的尽头究竟是什么。」',
    identity: '出身阿斯托拉骑士家族的贵族不死人，亲手将钥匙投入监牢、开启旅人命运的引路者。',
    journey:
      '奥斯卡怀着家族世代相传的“不死人朝圣预言”前往北方不死院解救同类，却在面对不死院恶魔时身受重伤。弥留之际，他将元素瓶与巡礼使命托付给素不相识的旅人，随即在活尸化中静静落幕。',
    keyEvents: [
      '打破北方不死院屋顶，将监牢钥匙投向被囚禁的不死人',
      '将珍贵的原素瓶与“敲响苏醒之钟”的古老预言托付后继者',
      '最终在最初相遇的废墟中失去理智，成为旅人必须亲手告别的第一位旧友'
    ],
    relationships: [
      { targetId: 'solaire', name: '索拉尔', relation: '同出阿斯托拉的骑士同乡' }
    ],
    legacy:
      '他出场仅数分钟，却奠定了整个黑暗之魂的叙事基调：英雄并非天生注定，而是在前人倒下后，接过一瓶尚存余温的原素瓶继续前行的人。',
    literaryPortrait:
      '伤痕累累的精钢板甲靠在潮湿石墙边，火光照亮他早已疲惫却依旧端正的骑士礼姿。他没能亲眼看见亚诺尔隆德的太阳，却把走向那片天空的钥匙，放进了另一双陌生的手心。',
    realmId: 'firelink'
  },
  {
    id: 'nameless-king',
    name: '无名王者',
    englishName: 'The Nameless King',
    title: '被除名的太阳长子 · 战神与风暴之主',
    era: '古龙之顶 · DS1 传说 / DS3 现身',
    accent: 'gold',
    layoutStyle: 'wide-banner',
    image: './art/anor-londo-panorama.jpg',
    epigraph: '「神明抹去了他的名字、击碎了他的雕像，却抹不掉天空中的雷霆与风暴。」',
    identity: '太阳王葛温的长子、昔日的战争之神。因与世仇古龙结盟而被剥夺神籍，从一切史册中彻底除名。',
    journey:
      '曾继承父亲雷光之力的战神，却选择背弃太阳王朝的秩序，与风暴古龙缔结生死盟约。历经数个纪元，当众神皆已凋零，唯独这位无名放逐者仍立于云海之上的古龙顶，等待真正的战士敲响大钟。',
    keyEvents: [
      '因愚行（与古龙结盟）被葛温逐出亚诺尔隆德，雕像尽遭毁弃',
      '留在尘世的太阳祭坛残垣，成为后世太阳战士祈祷的圣地',
      '在古龙顶与风暴龙并肩迎战无火余灰，亲手吸收倒下挚友的灵魂完成最终之战'
    ],
    relationships: [
      { targetId: 'gwyn', name: '太阳王葛温', relation: '决裂的父亲与神王' },
      { targetId: 'solaire', name: '索拉尔', relation: '太阳战士誓约的遥远追随者' }
    ],
    legacy:
      '连接DS1千年谜团与DS3史诗终章的关键人物。他放弃了神明之名，却以最堂堂正正的战士姿态活到了世界尽头。',
    literaryPortrait:
      '银白长发在狂雷与浓雾中狂舞，残破的黄金战冠紧扣额际。猎龙剑枪划破铅灰云层的那一刻，古老神明时代最后一份纯粹而暴烈的威严，在天地间轰然苏醒。',
    realmId: 'anor-londo'
  },
  {
    id: 'lothric-prince',
    name: '洛斯里克王子',
    englishName: 'Prince Lothric, Younger Prince',
    title: '被诅咒的幼子 · 拒绝传火的薪王',
    era: '洛斯里克末世 · DS3',
    accent: 'gold',
    layoutStyle: 'split-cathedral',
    image: './art/realm-lothric.jpg',
    epigraph: '「这便是我们的宿命吗？那便让我们一同在此化作灰烬，静看火焰熄灭吧。」',
    identity: '洛斯里克王室为培育“完美薪王”而诞下的幼子，生而体弱多病，却被强加了拯救火之时代的沉重宿命。',
    journey:
      '在冰冷的王室礼教与大书库贤者的秘密启迪下，洛斯里克看穿了传火循环的虚妄。他拒绝踏上王座，宁愿与深受诅咒的兄长洛里安相守在荒废圣堂之内，静候火焰彻底熄灭。',
    keyEvents: [
      '诞生时便身负虚弱诅咒，被视为洛斯里克传火大业的唯一希望',
      '受叛逆贤者影响，彻底看破并唾弃延续火之时代的宿命',
      '于王城顶端圣堂与兄长灵魂相连，直面奉命讨伐薪王的无火余灰'
    ],
    relationships: [
      { targetId: 'lorian-prince', name: '洛里安王子', relation: '甘愿为其分担诅咒的至亲长兄' },
      { targetId: 'lords-of-cinder', name: '历代薪王', relation: '拒绝履约的新任指定薪王' }
    ],
    legacy:
      '他是整个火之时代最清醒的叛逆者——并非因为软弱而逃避，而是以柔弱之躯，冷冷否定了持续数千年的荒诞祭典。',
    literaryPortrait:
      '苍白纤细的手指紧扣在兄长焦黑的肩甲之上，淡金微光自破旧祭袍间缓缓流淌。他的声音轻柔而倦怠，却比整座洛斯里克高墙的铁钟更具分量。',
    realmId: 'lothric'
  },
  {
    id: 'lorian-prince',
    name: '洛里安王子',
    englishName: 'Lorian, Elder Prince',
    title: '弑魔长兄 · 无声守护者',
    era: '洛斯里克末世 · DS3',
    accent: 'ember',
    layoutStyle: 'tall-portrait',
    image: './art/realm-kiln.jpg',
    epigraph: '「他放弃了双腿、声音与王者的荣光，只为在漫长黑夜里背起弟弟的命运。」',
    identity: '洛斯里克王室长子，曾单枪匹马讨伐恶魔王子、令巨剑永燃烈焰的传奇骑士。',
    journey:
      '本拥有令诸国敬畏的武勇与前程，却在目睹幼弟洛斯里克遭受诅咒折磨时，毫不犹豫地选择与弟弟分担诅咒。从此他无法站立、无法言语，唯有跪伏于圣堂石阶，为弟弟挥出燃烧的最后一剑。',
    keyEvents: [
      '单身讨伐恶魔王子，手中特大剑自此缠绕永不熄灭的混沌火焰',
      '主动分担弟弟的血脉诅咒，失去行走能力与声音',
      '在兄弟圣堂中一次次倒下，又在弟弟的奇迹中重新苏醒继续守护'
    ],
    relationships: [
      { targetId: 'lothric-prince', name: '洛斯里克王子', relation: '以灵魂相连、誓死守护的幼弟' }
    ],
    legacy:
      '在充满算计与牺牲的洛斯里克王朝里，洛里安那近乎笨拙的兄长之爱，成为冰冷王座下唯一滚烫的人性微光。',
    literaryPortrait:
      '漆黑的冠冕低垂在阴影里，烈焰大剑划过冰冷石砖，激起一串悲壮的火星。纵使双膝再无法直立，他依然以匍匐之躯筑起了整座王国最不可逾越的高墙。',
    realmId: 'lothric'
  },
  {
    id: 'dancer',
    name: '冷冽谷舞娘',
    englishName: 'Dancer of the Boreal Valley',
    title: '旧神遗裔 · 流放外征骑士',
    era: '伊鲁席尔至洛斯里克 · DS3',
    accent: 'frost',
    layoutStyle: 'tall-portrait',
    image: './art/realm-boreal-valley.jpg',
    epigraph: '「曾经在月光下翩然起舞的神族后裔，如今只剩铁甲下压抑的低鸣与双剑灰火。」',
    identity: '原本是拥有旧神血脉的伊鲁席尔王族女性，后被教宗沙力万贬为舞娘，最终赐予诅咒眼戒流放为外征骑士。',
    journey:
      '沙力万篡夺伊鲁席尔后，强迫旧神后裔戴上漆黑眼戒远赴异乡。随着时间推移，理智在诅咒中一点点瓦解，她高挑优雅的身躯扭曲为兽般的低伏姿态，奉命封锁洛斯里克高墙教堂。',
    keyEvents: [
      '作为伊鲁席尔旧王族后裔，沦为暴君沙力万的阶下囚与舞者',
      '受赐教宗左眼戒指，被流放至洛斯里克高墙担任外征骑士',
      '在熊熊燃烧的祭司圣堂中，以诡异而凄美的剑舞迎战无火余灰'
    ],
    relationships: [
      { targetId: 'aldrich', name: '艾尔德利奇', relation: '同属沙力万阴谋体系下的冷冽谷阴影' }
    ],
    legacy:
      '她以近乎催眠般的慢拍步履与双刀火光，诠释了优雅与畸变并存的黑暗奇幻美学，亦是旧神血脉惨遭凌辱的缩影。',
    literaryPortrait:
      '半透明的银白头纱在火星与灰烟间轻盈飘曳，修长的银蓝铠甲悄无声息地滑过地板。火焰与暗灰的双弯剑交错起舞，每一步都像是在为早已沦陷的月光故乡献上最后的挽歌。',
    realmId: 'irithyll'
  },
  {
    id: 'abyss-watchers',
    name: '法兰不死队',
    englishName: 'Abyss Watchers · Farron’s Undead Legion',
    title: '深渊监视者 · 共饮狼血的薪王军团',
    era: '法兰要塞 · DS3',
    accent: 'abyss',
    layoutStyle: 'wide-banner',
    image: './art/realm-abyss.jpg',
    epigraph: '「哪怕整座王国仅存一丝深渊的征兆，不死队也会将其连根拔起——直至剑锋指向彼此。」',
    identity: '仰慕狼骑士亚尔特留斯的精锐不死人军团，以共饮狼血共享同一灵魂的方式成为薪王。',
    journey:
      '法兰不死队曾立下铁血誓言，誓要守望并剿灭世间一切深渊污染。然而当他们作为薪王被钟声唤醒、返回腐朽的法兰灵庙时，深渊早已悄然渗透进狼血之中。他们被迫在灵庙里永无休止地斩杀彼此，只为不让被污染的同袍踏出大门一步。',
    keyEvents: [
      '承袭亚尔特留斯遗志，组建不死军团并共饮狼血',
      '以整支军团的聚合灵魂共同点燃初始之火，成为集体薪王',
      '苏醒后因深渊反噬陷入无尽内战，唯有红眼感染者与清醒者永恒厮杀'
    ],
    relationships: [
      { targetId: 'artorias', name: '亚尔特留斯', relation: '军团的精神图腾与剑术源头' },
      { targetId: 'lords-of-cinder', name: '历代薪王', relation: '五座王座之一的守护军团' }
    ],
    legacy:
      '他们是最悲壮的传承者：没有向深渊屈服，而是用永不停歇的自相残杀，把最后一丝污染死死锁在了灵庙石门之内。',
    literaryPortrait:
      '尖顶黑帽下双眸燃起赤红余烬，大剑与短刀在泥泞血泊中行礼致意。当最后一位倒下的同袍将狼血汇入唯一站立者的长剑，整支军团的骄傲化作一道划破黑暗的炽烈火弧。',
    realmId: 'abyss'
  },
  {
    id: 'aldrich',
    name: '噬神者 · 艾尔德利奇',
    englishName: 'Aldrich, Devourer of Gods',
    title: '幽邃圣者 · 吞噬旧神的薪王',
    era: '幽邃教堂至亚诺尔隆德 · DS3',
    accent: 'abyss',
    layoutStyle: 'split-cathedral',
    image: './art/anor-londo-darkmoon.jpg',
    epigraph: '「他并非因美德登上王座，而是因吞噬了太多血肉，庞大到足以充当柴薪。」',
    identity: '曾是伊鲁席尔出身的幽邃圣职者，因嗜食人肉而膨胀腐化为漆黑淤泥，以纯粹力量被迫成为薪王。',
    journey:
      '在成为薪王之前，艾尔德利奇便预见了火之时代终将结束、世界将迎来“深海时代”的异象。苏醒后，他在教宗沙力万的协助下占据亚诺尔隆德大教堂，缓缓吞噬暗月神葛温德林，意图以神明之力迎接未知的深海纪元。',
    keyEvents: [
      '因食人成癖膨胀为黑泥怪物，被幽邃教堂强行推上薪王之位',
      '预见“深海时代”的来临，决意吞噬神明以做好准备',
      '占据亚诺尔隆德正殿，吞噬暗月神葛温德林并窃取其神迹与梦境'
    ],
    relationships: [
      { targetId: 'gwyn', name: '葛温王朝', relation: '玷污其王城、吞噬其幼子的亵渎者' },
      { targetId: 'lords-of-cinder', name: '历代薪王', relation: '最令人战栗的异类薪王' }
    ],
    legacy:
      '他的存在彻底击碎了“薪王必为圣洁英雄”的幻想：当传火的柴薪耗尽，世人甚至不惜将嗜血怪物塞入火炉，只为换取片刻喘息。',
    literaryPortrait:
      '大教堂光洁的地面早已被翻涌的黑泥淹没。残破的旧神躯壳在污浊浪潮上方缓缓升起，手中凝聚出被扭曲的暗月箭雨——那是对整个神明时代最冰冷的讽刺。',
    realmId: 'anor-londo'
  },
  {
    id: 'lords-of-cinder',
    name: '历代薪王与薪王化身',
    englishName: 'Lords of Cinder & Soul of Cinder',
    title: '传火的聚合体 · 焚身者的挽歌',
    era: '横跨 DS1 与 DS3 的所有纪元',
    accent: 'ember',
    layoutStyle: 'monolith',
    image: './art/realm-firelink.jpg',
    epigraph: '「五座空荡的王座，以及火炉深处那具由无数灵魂熔铸而成的无名甲胄。」',
    identity: '泛指历代以自身灵魂延续初始之火的王者，以及最终在初始火炉中融合历代薪王记忆与技艺的“薪王化身”。',
    journey:
      '自太阳王葛温以降，巨人尤姆、法兰不死队、放逐者鲁道斯、噬神者艾尔德利奇，乃至无数未留名姓的不死人，皆曾踏入烈焰。他们的灰烬与执念最终在火炉尽头汇聚为一体，化作守护初始之火的最后试炼。',
    keyEvents: [
      '历代强者跨越漫长纪元，前赴后继地投入初始火炉延续火之时代',
      '洛斯里克末世钟声敲响，五座王座呼唤昔日薪王归位',
      '初始火炉之中，薪王化身依次展现骑士、法师、咒术师与初代薪王葛温的战姿'
    ],
    relationships: [
      { targetId: 'gwyn', name: '太阳王葛温', relation: '第一位薪王，亦是薪王化身的最终回响' },
      { targetId: 'abyss-watchers', name: '法兰不死队', relation: '五位指定薪王之一' },
      { targetId: 'aldrich', name: '艾尔德利奇', relation: '五位指定薪王之一' }
    ],
    legacy:
      '他们是一整部传火史诗的纪念碑，也是被困在烈焰中的永恒囚徒。当薪王化身拔出螺旋剑迎战时，你对抗的不是某一个人，而是整部黑暗之魂的历史本身。',
    literaryPortrait:
      '烧灼变形的骑士铠甲布满龟裂火纹，仿佛随时会在风中崩散为灰。它没有面容，没有言语，唯有挥剑时划出的每一道弧光，都在无声诉说着千百年来无数旅人的牺牲与执着。',
    realmId: 'firelink'
  },
  {
    id: 'gael',
    name: '奴隶骑士盖尔',
    englishName: 'Slave Knight Gael',
    title: '灰烬尽头的拾血者 · 黑暗之魂的终章',
    era: '绘画世界至环印城尽头 · DS3',
    accent: 'ember',
    layoutStyle: 'monolith',
    image: './art/realm-ringed-city.jpg',
    epigraph: '「把它交给我吧……你的那个，黑暗之魂。为了大小姐的绘画。」',
    identity: '曾被当作炮灰驱使的卑微奴隶骑士，亦是为绘画少女寻找“黑暗之魂颜料”而跨越世界尽头的老骑士。',
    journey:
      '当所有神明与王者都在衰败中陨落，微不足道的奴隶骑士盖尔却踏上了最漫长的苦旅。他穿越时间尽头抵达环印城，却发现矮人王体内的黑暗之魂早已干涸。为了替大小姐带回真正的颜料，他吞噬了所有矮人王的残血，明知自己必将陷入疯狂，仍留下线索引导无火余灰前来斩杀自己。',
    keyEvents: [
      '将绘画世界碎片交给无火余灰，托付其焚烧腐朽的旧画',
      '一路为旅人留下血字与路标，独自先行抵达世界尽头的环印城',
      '吞噬矮人王干涸的黑暗之魂，在灰烬荒漠中以彻底失控之躯完成最后的宿命决战'
    ],
    relationships: [
      { targetId: 'gwyn', name: '太阳王葛温', relation: '跨越数千年的宿命两极：首位神王与末代奴隶' },
      { targetId: 'artorias', name: '亚尔特留斯', relation: '同样以凡人之躯直面黑暗之魂的孤勇骑士' }
    ],
    legacy:
      '黑暗之魂全系列最具诗意的终局：一切始于四位神明夺取王魂，却终结于一位无名奴隶骑士以生命换来的一滴“黑暗之魂颜料”，为一个寒冷、宁静的新世界点亮希望。',
    literaryPortrait:
      '残破的暗红兜帽在漫天灰沙中猎猎作响，崩口的大剑拖过无数王国化成的尘埃。当鲜红与漆黑的雷霆自他裂开的胸膛倾泻而出，整部火之时代终于迎来了最惨烈、也最温柔的落幕。',
    realmId: 'ringed-city'
  }
];
