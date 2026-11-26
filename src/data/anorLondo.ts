export interface AnorLondoZone {
  id: string;
  name: string;
  englishName: string;
  x: number; // % position on panorama
  y: number;
  eraNote: string;
  subtitle: string;
  description: string;
  gwynDynastyDetail: string;
  architecturalNote: string;
  secretHint?: string;
}

export const ANOR_LONDO_ZONES: AnorLondoZone[] = [
  {
    id: 'grand-staircase',
    name: '太阳王仪式长阶',
    englishName: 'The Grand Ceremonial Staircase',
    x: 49,
    y: 72,
    eraNote: 'DS1 辉煌通道 → DS3 寒霜旧阶',
    subtitle: '凡人与神明之间的垂直距离，由百级苍白巨石砌成',
    description:
      '昔日朝圣者与银骑士沿此阶梯拾级而上，两侧高耸的石柱映照着仿佛永不西沉的金色夕阳。而在洛斯里克时代，寒雪覆盖了断裂的石板，曾经守护此地的银骑士早已化作无言的旧日幽魂。',
    gwynDynastyDetail:
      '葛温王朝极度重视仪式的威严感：宽阔的阶梯既为巨人骑士与神族仪仗而建，也在无形中宣告着神明居高临下的神圣秩序。',
    architecturalNote: '哥特式飞扶壁与巨型石阶轴线严格对称，形成极具压迫感的纵深透视。'
  },
  {
    id: 'cathedral-nave',
    name: '王城大教堂正殿',
    englishName: 'The Grand Cathedral Nave',
    x: 50,
    y: 44,
    eraNote: '双狮守护之地 → 噬神者巢穴',
    subtitle: '翁斯坦与斯摩曾并肩守卫的黄金圣堂，最终被深海淤泥玷污',
    description:
      '穿过厚重的青铜大门，挑高数十米的肋架拱顶与彩绘长窗构成亚诺尔隆德最宏伟的内景。这里曾是考验“被选中的不死人”的最终殿堂；数个时代之后，腐烂的黑泥吞没了洁白大理石地面，噬神者艾尔德利奇正于祭坛深处吞噬着旧神残躯。',
    gwynDynastyDetail:
      '太阳王离城传火后，这座正殿成为王朝权威的最后象征。当它被幽邃淤泥占据，也宣告了神明时代彻彻底底的尊严扫地。',
    architecturalNote: '两排巨型石柱分隔出庄严的中殿，上方长窗曾倾泻苍白金光，如今只余冷月斜照。'
  },
  {
    id: 'ornstein-smough-hall',
    name: '猎龙者与刽子手之厅',
    englishName: 'Hall of Dragonslayer & Executioner',
    x: 64,
    y: 52,
    eraNote: '四骑士之首的坚守',
    subtitle: '金狮枪雷与巨锤重击交织的试炼，亦是忠诚与孤独的挽歌',
    description:
      '猎龙者翁斯坦，葛温麾下四骑士之首，以雷枪贯穿古龙鳞甲；刽子手斯摩，虽以残酷嗜骨闻名而无缘骑士之列，却在诸神皆已远去后，成为最后一位真正死守大教堂的守卫。两人性格迥异，却在空荡的王城里共同守卫着一场注定揭晓的幻梦。',
    gwynDynastyDetail:
      '【原作考据】DS3装备文本揭示，真实的翁斯坦在某个时代离开了大教堂，去寻找被除名的太阳长子；留在王城守到最后一刻的，是孤独而执拗的斯摩，以及幻象编织的雷枪骑士。',
    architecturalNote: '中殿两侧的高台与巨柱为战斗留下开阔空间，也成为神殿中回音最悠长之处。'
  },
  {
    id: 'sun-princess-chamber',
    name: '太阳公主寝殿',
    englishName: 'Chamber of the Sun Princess',
    x: 50,
    y: 25,
    eraNote: '永恒黄昏的幻象核心',
    subtitle: '温柔阳光与丰饶祝福的源头，却是一触即碎的空虚梦境',
    description:
      '登上正殿二层升降机，穿过柔和光晕，便能瞻仰太阳公主葛温艾薇雅的慈悲圣容，并受赐承载王魂的“王器”。然而一切温暖皆非真实——真正的公主早已随众神离开亚诺尔隆德，留在此处的只是暗月神以思念与责任编织的幻影。',
    gwynDynastyDetail:
      '这一幻象是葛温王朝衰落后最精妙也最悲哀的政治遗产：唯有让不死人相信神明依旧庇佑人间，传火的使命才得以继续。',
    architecturalNote: '穹顶拱廊将阳光聚焦于中心软榻，营造出近乎宗教圣像画的剧场感。',
    secretHint: '试着在右侧触发“击碎幻象”，亲眼见证亚诺尔隆德卸下金色伪装后的真实面貌。'
  },
  {
    id: 'darkmoon-tomb',
    name: '暗月灵庙与隐藏回廊',
    englishName: 'Darkmoon Tomb & Rotating Spire',
    x: 29,
    y: 59,
    eraNote: '被藏匿的幼子与无声誓约',
    subtitle: '藏于旋转高塔底部的冷清灵庙，供奉着葛温空置的衣冠冢',
    description:
      '顺着可旋转的巨型螺旋石塔降至最深处，便抵达冷冽寂静的暗月灵庙。身为葛温幼子的葛温德林，因生于月之魔力而被视作异类，却在所有兄姐离去后，独自留在空城中以幻象维系父亲的王朝，并统领暗月之剑裁决背弃神明的罪人。',
    gwynDynastyDetail:
      '灵庙深处并无葛温的遗骨，只有一座空荡的石棺——因为太阳王早已在初始火炉中燃尽自己。葛温德林守护的，从来只是一座空坟与一个逝去的时代。',
    architecturalNote: '狭长幽深的石廊尽头矗立着苍白雕像，墙面暗藏唯有戴上暗月祭司戒指方能开启的幻影之壁。',
    secretHint: '在幻象破碎后的暗月状态下，可解锁关于“失落长子”与“艾尔德利奇之梦”的隐藏档案。'
  }
];
