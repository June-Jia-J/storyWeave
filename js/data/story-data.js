/**
 * 剧情节点数据，与《游戏核心剧情设计》第 4、5 节一致。
 * 导出按 id 索引的节点表，供 story-engine 与 main 使用。
 */
(function (global) {
  var NODES = [
    {
      id: '01',
      title: '归乡·雾起',
      text: '林晓回到青石镇，发现灰雾笼罩，远处祠堂方向有一点灯火。多年未归，不知故人是否还在……',
      speaker: '旁白',
      background: 'scene_01_opening.png',
      next: '02'
    },
    {
      id: '02',
      title: '镇口·两人',
      text: '镇口遇见了苏婆婆，她冷着脸警告你“别信外人”；另一边，墨先生热情地搭讪，称“有法子驱雾”。两人态度对立，你该向谁打听？',
      speaker: '旁白',
      background: 'scene_02_first_encounter.png',
      next: '03'
    },
    {
      id: '03',
      title: '岔路·抉择',
      text: '苏婆婆要带你去祠堂“按老规矩来”；墨先生邀你去客栈，“先喝杯茶，再说驱雾的捷径”。两条路，只能选一条。',
      speaker: '旁白',
      background: 'scene_03_choice_crossroad.png',
      choiceKey: 'choice_03',
      choices: [
        { label: '相信苏婆婆，去祠堂', value: 'supopo', next: '04a' },
        { label: '跟随墨先生，去客栈', value: 'moxiansheng', next: '04b' }
      ]
    },
    {
      id: '04a',
      title: '祠堂·心念',
      text: '祠堂内，长明灯微弱。苏婆婆讲述心念之物的传说：旧信、断笛、铜铃。要驱雾，须将三物之意汇聚灯前，且不能假手于人。林晓得到第一件线索：旧信在镇西老宅。',
      speaker: '苏婆婆',
      background: 'scene_04a_path_a.png',
      next: '05'
    },
    {
      id: '04b',
      title: '客栈·捷径',
      text: '客栈中，墨先生以“更快驱雾”为诱，给出不同的线索：“先把一物交给我，我可代你聚念。”并赠你一枚铜钱“护身”。氛围暧昧，总让人觉得哪里不对。',
      speaker: '墨先生',
      background: 'scene_04b_path_b.png',
      next: '05'
    },
    {
      id: '05',
      title: '雾深·中段',
      text: '灰雾加剧，全镇人心惶惶。无论从祠堂还是客栈来，林晓都必须前往寻找第二件心念之物——断笛。雾中隐约听到故人的声音，或是回忆的闪回……',
      speaker: '旁白',
      background: 'scene_05_midpoint.png',
      next: '06'
    },
    {
      id: '06',
      title: '再择·交与担',
      text: '镇民或墨先生施压：有人提议“把东西交给能人换一时平安”。苏婆婆若在，会坚持“心念不可交”。林晓面临第二次抉择。',
      speaker: '旁白',
      background: 'scene_06_second_choice.png',
      choiceKey: 'choice_06',
      choices: [
        { label: '自己承担，不交心念之物', value: 'bear', next: '07a' },
        { label: '交出心念之物换一时安全', value: 'hand', next: '07b' }
      ]
    },
    {
      id: '07a',
      title: '承担·心魔',
      text: '林晓独自进入雾最深处，面对内心愧疚与执念的幻象。直面过去，才能汇聚真心。',
      speaker: '林晓',
      background: 'scene_07a_path_a2.png',
      next: '08'
    },
    {
      id: '07b',
      title: '交易·代价',
      text: '墨先生得物后露出另一面：雾暂时退却一角，但灯火更弱，镇子并未真正得救。林晓意识到“捷径”的代价。',
      speaker: '旁白',
      background: 'scene_07b_path_b2.png',
      next: '08'
    },
    {
      id: '08',
      title: '灯前·终决',
      text: '两线汇聚至长明灯前。林晓将心意汇聚，做出最终抉择。灯会重燃，还是长夜难明？',
      speaker: '旁白',
      background: 'scene_08_climax.png',
      next: null
    },
    {
      id: '09a',
      title: '结局·灯明',
      text: '灯火重燃，灰雾散去。林晓与镇中故人有一简短和解与释怀。心念若真，灯便长明。',
      speaker: '旁白',
      background: 'scene_09a_ending_a.png',
      next: null
    },
    {
      id: '09b',
      title: '结局·雾驻',
      text: '灯火未复，雾未散，镇子陷入更长夜。捷径与交换，终归要付出代价。',
      speaker: '旁白',
      background: 'scene_09b_ending_b.png',
      next: null
    }
  ];

  var byId = {};
  NODES.forEach(function (node) {
    byId[node.id] = node;
  });

  global.STORY_DATA = {
    nodes: NODES,
    byId: byId,
    startId: '01'
  };
})(typeof window !== 'undefined' ? window : this);
