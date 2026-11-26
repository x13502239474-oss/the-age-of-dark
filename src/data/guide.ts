import { ViewId } from '../types/world';

export interface GuideTopic {
  id: string;
  label: string;
  reply: string;
  clue?: string;
}

export const WORLD_GUIDE = {
  name: '瑟拉 · 最后余烬的守望者',
  englishName: 'Sera, Watcher of the Dying Ember',
  title: '无名引路人 · 跨越纪元的守灰者',
  portrait: './art/hero-first-flame.jpg',
  intro:
    '「……又一位在灰烬中睁开眼睛的旅人吗。不必告知我你的名姓——在这火焰将熄的世界里，名字总是最先被风吹散的东西。」',
  backstory:
    '她并非罗德兰的防火女，也不属于洛斯里克的任何教派。传说在第一次传火的火星飘落人间时，她便已静坐于荒废的石阶旁，看尽太阳王朝倾颓、深渊蔓延、诸王背弃王座。她知晓循环的每一道裂痕，却无法替任何人拔出螺旋剑——她只能为迷途的旅人低声讲述这片世界曾如何燃烧。'
};

export function getGuideContextGreeting(
  view: ViewId,
  activeRealmId?: string | null,
  anorLondoIllusionBroken?: boolean
): string {
  if (view === 'home') {
    return '「初始之火已经微弱到连自己的影子都快照不见了。若你仍愿知晓诸王与众神曾如何坠落，便随火光踏入这片旧世界吧。」';
  }
  if (view === 'world-map') {
    return '「展现在你眼前的，是无数时代坍缩重叠后的残破疆域。每一簇微弱的篝火之下，都埋藏着一座早已失去君王的王国。你想先倾听哪一处的回声？」';
  }
  if (view === 'anor-londo') {
    if (anorLondoIllusionBroken) {
      return '「……你终究还是刺破了那场金色的梦。看看吧，这才是亚诺尔隆德在众神离去后的真正模样——没有太阳，没有慈悲，只有无尽的冷月与空殿。」';
    }
    return '「抬起头吧，旅人。这便是众神曾居于云端的亚诺尔隆德。多么耀眼的黄昏啊……只是，你难道不觉得，这轮夕阳静止得太久、也太寂静了吗？」';
  }
  if (view === 'chronicle') {
    return '「时间在这片大地上早已不再笔直流淌。但若沿着灰烬的纹路回溯，你仍能听见古龙时代的灰雾、第一次传火的悲鸣，以及诸王沉默离座的钟声。」';
  }
  if (view === 'characters') {
    return '「没有谁能从火焰与黑暗的夹缝中全身而退。无论高居云端的神王，还是泥沼中的奴隶骑士，最终都只是宿命剧场里燃烧过一阵的余烬。」';
  }
  if (view === 'lore') {
    return '「火带来差异，暗孕育人性，而恐惧催生了无尽循环。凝视这张交错的因果之网吧——一切悲剧的起点，其实早已写在最初的那一缕火光之中。」';
  }
  if (view === 'realm' && activeRealmId) {
    const realmLines: Record<string, string> = {
      kiln: '「你已站在一切循环的终点。脚下每一寸白灰，都曾是某位王者炙热的灵魂。」',
      firelink: '「疲惫时，便在这座圆形石庭稍作停留吧。五座王座正沉默地俯视着每一位归来的旅人。」',
      lothric: '「洛斯里克把传火筑成了高墙与律法，却忘了最锋利的怀疑，往往诞生在王宫最深处。」',
      'undead-settlement': '「听见铁笼在风中晃动的声音了吗？世人总是用囚禁与焚烧，来掩盖自己对不死诅咒的战栗。」',
      irithyll: '「伊鲁席尔的雪从不融化，正如冷月下那些早已失去归处的旧神遗民。」',
      'boreal-valley': '「跨过那座寒风呼啸的石桥之前，请记住——有些流放，一旦踏出便再无归途。」',
      'ringed-city': '「时间的尽头没有黄金与荣光，只有漫天灰沙，以及两位无名之辈为新世界流下的最后一滴血。」',
      abyss: '「别凝视浓雾太久，旅人。昔日狼骑士与整支法兰军团，皆曾以为自己的剑足够斩断深渊。」'
    };
    return realmLines[activeRealmId] || '「静下心来，倾听风吹过断壁残垣时的低语吧。」';
  }
  return WORLD_GUIDE.intro;
}

export function getGuideTopics(
  view: ViewId,
  activeRealmId?: string | null,
  anorLondoIllusionBroken?: boolean
): GuideTopic[] {
  const baseTopics: GuideTopic[] = [
    {
      id: 'who-are-you',
      label: '你是谁？为何守望此地？',
      reply:
        '「我只是一名被时代遗漏的守灰者。当太阳王点燃第一缕薪火时，我曾远远见过那片刺痛双眼的金光；如今它只剩指尖一点余温，我便坐在这里，替再无法开口的亡者记住他们的故事。」'
    },
    {
      id: 'ds1-ds3-link',
      label: '罗德兰与洛斯里克之间，发生了什么？',
      reply:
        '「其间相隔了不知多少次传火与王朝覆灭。名字被遗忘，神殿被掩埋，可世界从未真正逃离葛温留下的循环。到了洛斯里克时代，火焰衰弱到连空间都在向火炉坍缩——于是旧日的亚诺尔隆德、乌拉席露的余孽与无数王国废墟，全都堆叠在了同一片苍穹之下。」'
    },
    {
      id: 'hidden-secret',
      label: '这片世界里，是否藏着未被言明的秘密？',
      reply:
        '「当然。去往亚诺尔隆德，凝视那轮永不西沉的金色夕阳——若你敢亲手击碎它，便会看见诸神离去后最真实也最冰冷的夜色。此外，每个地点的篝火旁，也都残留着唯有静心触碰才能听见的余烬低语。」',
      clue: '线索：在【亚诺尔隆德】场景中点击“击碎黄昏幻象”，或点击各地点的交互式篝火。'
    }
  ];

  if (view === 'anor-londo') {
    return [
      {
        id: 'al-illusion',
        label: anorLondoIllusionBroken ? '幻象既已破碎，神明时代还剩什么？' : '这轮金色夕阳为何如此诡异？',
        reply: anorLondoIllusionBroken
          ? '「只剩一座空置的父亲衣冠冢、一位独自坚守至死而被吞噬的暗月幼子，以及再也回不去的太阳神话。然而，也正因幻象破碎，旅人才能真正看清传火背后的代价。」'
          : '「因为真正的太阳早已随葛温在火炉中燃尽了。你眼前的温暖金光，不过是留守王城的幼子葛温德林以思念编织的幻梦——只要你触碰真相，整座王城便会瞬间坠入冰冷的暗月之夜。」',
        clue: anorLondoIllusionBroken
          ? '你已揭开亚诺尔隆德的隐藏真相，现在可探索暗月灵庙中的秘密档案。'
          : '提示：尝试点击场景右上角的「击碎黄昏幻象」按钮。'
      },
      {
        id: 'al-duo',
        label: '讲讲守护正殿的翁斯坦与斯摩。',
        reply:
          '「金狮猎龙者曾是葛温最信赖的四骑士之首，而刽子手斯摩则因残酷嗜骨被排斥在骑士之外。多么讽刺啊——当诸神远走、真正的翁斯坦也踏上寻找太阳长子的漫长旅途后，死守空荡大殿直至最后一刻的，竟是那位最不受神族待见的刽子手。」'
      },
      ...baseTopics.slice(0, 1)
    ];
  }

  if (view === 'realm' && activeRealmId === 'ringed-city') {
    return [
      {
        id: 'rc-gael',
        label: '为什么时间尽头只剩下盖尔？',
        reply:
          '「因为神明执着于旧火，王者沉溺于王座，唯独那位微不足道的奴隶骑士，怀着给大小姐带回新世界颜料的笨拙执念，硬生生走穿了整部历史的废墟。世界始于高傲的神王，却终结于卑微的奴隶，这或许是黑暗之魂最温柔的讽刺。」'
      },
      ...baseTopics
    ];
  }

  return baseTopics;
}
