/* =========================================================================
 * 马克思主义者的传承 · 数据
 * 资料来源：中文马克思主义文库（Marxists Internet Archive 中文站）
 *   https://www.marxists.org/chinese/
 * 说明：人物生卒、师承关系、思想流派依据通行思想史与文库馆藏整理。
 * ========================================================================= */

window.MARX_DATA = (function () {
  "use strict";

  /* ---------------------------- 思想流派 ---------------------------- */
  const branches = {
    origin:       { name: "思想源头",     color: "#8d99ae", desc: "古典哲学、政治经济学与空想社会主义" },
    classical:    { name: "经典马克思主义", color: "#d4af37", desc: "马克思、恩格斯创立的历史唯物主义与科学社会主义" },
    secondIntl:   { name: "第二国际",     color: "#7d8fb3", desc: "第二国际时期的社会民主党与正统/修正论争" },
    leninism:     { name: "列宁主义",     color: "#c1121f", desc: "帝国主义时代的无产阶级革命理论与实践" },
    trotskyism:   { name: "托洛茨基主义", color: "#e07a5f", desc: "不断革命论与国际主义" },
    maoism:       { name: "毛泽东思想",   color: "#e5383b", desc: "马克思主义中国化的理论与实践" },
    western:      { name: "西方马克思主义", color: "#6d9dc5", desc: "卢卡奇、葛兰西、科尔施开启的批判性重释" },
    frankfurt:    { name: "法兰克福学派", color: "#9b5de5", desc: "批判理论与社会批判" },
    structuralism:{ name: "结构主义马克思主义", color: "#2a9d8f", desc: "阿尔都塞对《资本论》的科学主义重读" },
    french:       { name: "法国存在主义/日常生活", color: "#f77f00", desc: "萨特、列斐伏尔的主体与日常生活批判" },
    british:      { name: "英国马克思主义史学", color: "#457b9d", desc: "自下而上的历史学与文化研究" },
    thirdWorld:   { name: "第三世界民族解放", color: "#f4a261", desc: "殖民地半殖民地的革命与解放" }
  };

  /* ---------------------------- 时代分期 ---------------------------- */
  const epochs = [
    { id: 0, name: "启蒙源头",   era: "18世纪末—1840年代" },
    { id: 1, name: "奠基",       era: "1840年代—1895" },
    { id: 2, name: "第二国际时代", era: "1889—1914" },
    { id: 3, name: "革命与分裂", era: "1914—1930年代" },
    { id: 4, name: "冷战与当代", era: "1940年代—今" }
  ];

  /* ---------------------------- 传承图谱节点 ---------------------------- */
  const nodes = [
    // —— 思想源头（epoch 0）
    { id: "hegel",     name: "黑格尔",        years: "1770–1831", country: "DE", branch: "origin", epoch: 0,
      role: "辩证法",   desc: "德国古典哲学集大成者，其辩证方法经批判改造成为马克思主义哲学的重要来源。",
      works: ["《精神现象学》", "《逻辑学》"], url: "https://www.marxists.org/chinese/index.html" },
    { id: "feuerbach", name: "费尔巴哈",      years: "1804–1872", country: "DE", branch: "origin", epoch: 0,
      role: "唯物主义", desc: "青年黑格尔派，以人本学唯物主义恢复了唯物主义的权威，深刻影响了青年马克思。",
      works: ["《基督教的本质》"], url: "https://www.marxists.org/chinese/index.html" },
    { id: "smith",     name: "亚当·斯密",     years: "1723–1790", country: "GB", branch: "origin", epoch: 0,
      role: "古典政治经济学", desc: "古典政治经济学奠基人，马克思劳动价值论与剩余价值学说的理论先驱。",
      works: ["《国富论》"], url: "https://www.marxists.org/chinese/index.html" },
    { id: "ricardo",   name: "大卫·李嘉图",   years: "1772–1823", country: "GB", branch: "origin", epoch: 0,
      role: "古典政治经济学", desc: "将劳动价值论推向古典经济学顶峰，是马克思经济学说的直接来源之一。",
      works: ["《政治经济学及赋税原理》"], url: "https://www.marxists.org/chinese/index.html" },
    { id: "utopian",   name: "空想社会主义者", years: "圣西门·傅立叶·欧文", country: "FR", branch: "origin", epoch: 0,
      role: "空想社会主义", desc: "对资本主义的尖锐批判与未来社会设想，成为科学社会主义的直接思想材料。",
      works: ["圣西门、傅立叶、欧文著作"], url: "https://www.marxists.org/chinese/index.html" },

    // —— 经典马克思主义（epoch 1）
    { id: "marx",      name: "卡尔·马克思",   years: "1818–1883", country: "DE", branch: "classical", epoch: 1,
      role: "奠基人",   desc: "马克思主义创始人。唯物史观与剩余价值学说的创立者，揭示了人类社会发展的客观规律。",
      works: ["《共产党宣言》", "《资本论》", "《1844年经济学哲学手稿》"],
      url: "https://www.marxists.org/chinese/marx/index.htm" },
    { id: "engels",    name: "弗里德里希·恩格斯", years: "1820–1895", country: "DE", branch: "classical", epoch: 1,
      role: "奠基人",   desc: "马克思主义共同创始人。系统阐述自然辩证法与家庭、私有制和国家的起源。",
      works: ["《反杜林论》", "《自然辩证法》", "《家庭、私有制和国家的起源》"],
      url: "https://www.marxists.org/chinese/engels/index.htm" },

    // —— 第二国际（epoch 2）
    { id: "kautsky",   name: "卡尔·考茨基",   years: "1854–1938", country: "DE", branch: "secondIntl", epoch: 2,
      role: "正统马克思主义理论家", desc: "第二国际理论权威，后成为中派代表，与列宁就无产阶级专政展开论战。",
      works: ["《卡尔·马克思的经济学说》", "《无产阶级专政》"],
      url: "https://www.marxists.org/chinese/kautsky/index.htm" },
    { id: "bernstein", name: "爱德华·伯恩施坦", years: "1850–1932", country: "DE", branch: "secondIntl", epoch: 2,
      role: "修正主义", desc: "提出“运动就是一切，目的是没有的”，开启修正主义思潮，主张渐进改良。",
      works: ["《社会主义的前提和社会民主党的任务》"],
      url: "https://www.marxists.org/chinese/bernstein/index.htm" },
    { id: "plekhanov", name: "普列汉诺夫",     years: "1856–1918", country: "RU", branch: "secondIntl", epoch: 2,
      role: "俄国马克思主义之父", desc: "把马克思主义传入俄国，后转向孟什维克，对列宁思想有重要影响。",
      works: ["《论一元论历史观之发展》", "《社会主义与政治斗争》"],
      url: "https://www.marxists.org/chinese/plekhanov/index.htm" },
    { id: "bebel",     name: "奥古斯特·倍倍尔", years: "1840–1913", country: "DE", branch: "secondIntl", epoch: 2,
      role: "德国社会民主党领袖", desc: "德国社民党主要创建者，领导德国工人运动数十年，恩格斯晚年挚友。",
      works: ["《妇女与社会主义》"], url: "https://www.marxists.org/chinese/index.html" },
    { id: "wliebknecht", name: "威廉·李卜克内西", years: "1826–1900", country: "DE", branch: "secondIntl", epoch: 2,
      role: "德国工人运动先驱", desc: "德国社民党共同创始人，第一国际成员，与倍倍尔并肩战斗。",
      works: ["《不要任何妥协》"], url: "https://www.marxists.org/chinese/index.html" },
    { id: "lafargue",  name: "保尔·拉法格",   years: "1842–1911", country: "FR", branch: "secondIntl", epoch: 2,
      role: "法国工人运动领袖", desc: "马克思女婿，法国工人党创建者，将马克思主义传播到法国。",
      works: ["《懒惰权》", "《财产及其起源》"], url: "https://www.marxists.org/chinese/index.html" },
    { id: "luxemburg", name: "罗莎·卢森堡",   years: "1871–1919", country: "PL", branch: "secondIntl", epoch: 2,
      role: "革命理论家", desc: "波兰裔德国革命家，对帝国主义与资本积累有独创研究，批判改良主义与列宁的建党原则。",
      works: ["《资本积累论》", "《社会改良还是革命？》"],
      url: "https://www.marxists.org/chinese/luxemburg/index.htm" },
    { id: "lenin",     name: "弗拉基米尔·列宁", years: "1870–1924", country: "RU", branch: "leninism", epoch: 2,
      role: "十月革命领袖", desc: "帝国主义时代马克思主义的发展者，创建布尔什维克党，领导十月革命与苏维埃政权。",
      works: ["《帝国主义是资本主义的最高阶段》", "《国家与革命》", "《怎么办？》"],
      url: "https://www.marxists.org/chinese/lenin/index.htm" },

    // —— 革命与分裂（epoch 3）
    { id: "trotsky",   name: "列夫·托洛茨基", years: "1879–1940", country: "RU", branch: "trotskyism", epoch: 3,
      role: "不断革命论", desc: "十月革命与红军缔造者之一，提出不断革命论，后流亡并创立第四国际。",
      works: ["《不断革命》", "《被背叛的革命》", "《俄国革命史》"],
      url: "https://www.marxists.org/chinese/trotsky/index.htm" },
    { id: "stalin",    name: "约瑟夫·斯大林", years: "1878–1953", country: "RU", branch: "leninism", epoch: 3,
      role: "苏联领导人", desc: "领导苏联工业化与反法西斯战争，其“一国社会主义”与肃反深刻影响国际共运。",
      works: ["《论列宁主义基础》", "《苏联社会主义经济问题》"],
      url: "https://www.marxists.org/chinese/stalin/index.htm" },
    { id: "bukharin",  name: "尼古拉·布哈林", years: "1888–1938", country: "RU", branch: "leninism", epoch: 3,
      role: "理论家",   desc: "布尔什维克主要理论家，新经济政策阐释者，后在大清洗中遇害。",
      works: ["《共产主义ABC》", "《帝国主义与资本积累》"],
      url: "https://www.marxists.org/chinese/bukharin/index.htm" },
    { id: "zinoviev",  name: "格里戈里·季诺维也夫", years: "1883–1936", country: "RU", branch: "leninism", epoch: 3,
      role: "共产国际主席", desc: "共产国际首任主席，与加米涅夫反对十月起义，后遭清洗。",
      works: ["《列宁主义》"], url: "https://www.marxists.org/chinese/index.html" },
    { id: "lukacs",    name: "卢卡奇",        years: "1885–1971", country: "HU", branch: "western", epoch: 3,
      role: "西方马克思主义奠基人", desc: "以《历史与阶级意识》重新发现马克思辩证法与物化批判，影响深远。",
      works: ["《历史与阶级意识》", "《青年黑格尔》"],
      url: "https://www.marxists.org/chinese/lukacs/index.htm" },
    { id: "gramsci",   name: "安东尼奥·葛兰西", years: "1891–1937", country: "IT", branch: "western", epoch: 3,
      role: "文化霸权理论", desc: "意大利共产党创始人，提出文化霸权、有机知识分子等概念。",
      works: ["《狱中札记》"], url: "https://www.marxists.org/chinese/gramsci/index.htm" },
    { id: "korsch",    name: "卡尔·科尔施",   years: "1886–1961", country: "DE", branch: "western", epoch: 3,
      role: "西方马克思主义", desc: "与卢卡奇并称西方马克思主义奠基人，强调理论与实践的统一。",
      works: ["《马克思主义和哲学》"], url: "https://www.marxists.org/chinese/index.html" },
    { id: "lidazhao",  name: "李大钊",        years: "1889–1927", country: "CN", branch: "leninism", epoch: 3,
      role: "马克思主义在中国的最早传播者", desc: "中国最早的马克思主义者之一，中国共产党的主要创始人之一。",
      works: ["《我的马克思主义观》", "《布尔什维主义的胜利》"],
      url: "https://www.marxists.org/chinese/index.html" },
    { id: "chenduxiu", name: "陈独秀",        years: "1879–1942", country: "CN", branch: "leninism", epoch: 3,
      role: "中国共产党主要创始人", desc: "新文化运动领袖，中国共产党首任总书记，晚年转向托洛茨基主义。",
      works: ["《独秀文存》", "《谈政治》"], url: "https://www.marxists.org/chinese/index.html" },

    // —— 冷战与当代（epoch 4）
    { id: "mao",       name: "毛泽东",        years: "1893–1976", country: "CN", branch: "maoism", epoch: 4,
      role: "毛泽东思想创立者", desc: "将马克思主义同中国革命实际相结合，领导新民主主义革命与社会主义建设。",
      works: ["《矛盾论》", "《实践论》", "《新民主主义论》"],
      url: "https://www.marxists.org/chinese/mao/index.htm" },
    { id: "deng",      name: "邓小平",        years: "1904–1997", country: "CN", branch: "maoism", epoch: 4,
      role: "改革开放总设计师", desc: "提出建设有中国特色社会主义理论，开创改革开放新时期。",
      works: ["《邓小平文选》"], url: "https://www.marxists.org/chinese/index.html" },
    { id: "horkheimer", name: "马克斯·霍克海默", years: "1895–1973", country: "DE", branch: "frankfurt", epoch: 4,
      role: "批判理论", desc: "法兰克福学派创始人，社会研究所所长，奠定批判理论纲领。",
      works: ["《传统理论与批判理论》", "《启蒙辩证法》"],
      url: "https://www.marxists.org/chinese/index.html" },
    { id: "adorno",    name: "特奥多·阿多诺", years: "1903–1969", country: "DE", branch: "frankfurt", epoch: 4,
      role: "批判理论", desc: "批判理论代表人物，对文化工业与工具理性作出经典诊断。",
      works: ["《启蒙辩证法》", "《否定的辩证法》"],
      url: "https://www.marxists.org/chinese/index.html" },
    { id: "marcuse",   name: "赫伯特·马尔库塞", years: "1898–1979", country: "DE", branch: "frankfurt", epoch: 4,
      role: "批判理论", desc: "融合马克思与弗洛伊德，批判“单向度”的发达工业社会，成为新左派思想导师。",
      works: ["《单向度的人》", "《爱欲与文明》"],
      url: "https://www.marxists.org/chinese/index.html" },
    { id: "benjamin",  name: "瓦尔特·本雅明", years: "1892–1940", country: "DE", branch: "frankfurt", epoch: 4,
      role: "文化批判", desc: "以机械复制时代、拱廊街计划等研究融合马克思主义与美学，影响深远。",
      works: ["《机械复制时代的艺术作品》", "《历史哲学论纲》"],
      url: "https://www.marxists.org/chinese/index.html" },
    { id: "habermas",  name: "尤尔根·哈贝马斯", years: "1929–2026", country: "DE", branch: "frankfurt", epoch: 4,
      role: "批判理论第二代", desc: "德国哲学家、社会学家，法兰克福学派第二代核心；以交往行为理论重构批判理论，2026年3月14日逝世于施塔恩贝格，享年96岁。",
      works: ["《公共领域的结构转型》", "《交往行为理论》"],
      url: "https://www.marxists.org/chinese/index.html" },
    { id: "bloch",     name: "恩斯特·布洛赫", years: "1885–1977", country: "DE", branch: "frankfurt", epoch: 4,
      role: "希望哲学", desc: "以“希望”为核心重构乌托邦哲学，影响法兰克福学派与神学。",
      works: ["《希望的原理》"], url: "https://www.marxists.org/chinese/index.html" },
    { id: "althusser", name: "路易·阿尔都塞", years: "1918–1990", country: "FR", branch: "structuralism", epoch: 4,
      role: "结构主义马克思主义", desc: "以症候阅读法重读《资本论》，提出意识形态国家机器等概念。",
      works: ["《保卫马克思》", "《读〈资本论〉》"],
      url: "https://www.marxists.org/chinese/althusser/index.htm" },
    { id: "poulantzas", name: "尼科斯·普兰查斯", years: "1936–1979", country: "GR", branch: "structuralism", epoch: 4,
      role: "国家理论", desc: "阿尔都塞学派代表，发展资本主义国家与阶级理论。",
      works: ["《政治权力与社会阶级》"], url: "https://www.marxists.org/chinese/index.html" },
    { id: "sartre",    name: "让-保罗·萨特",  years: "1905–1980", country: "FR", branch: "french", epoch: 4,
      role: "存在主义马克思主义", desc: "试图用存在主义补充马克思主义，强调个体主体性与历史总体化。",
      works: ["《辩证理性批判》", "《存在主义是一种人道主义》"],
      url: "https://www.marxists.org/chinese/index.html" },
    { id: "lefebvre",  name: "亨利·列斐伏尔", years: "1901–1991", country: "FR", branch: "french", epoch: 4,
      role: "日常生活批判", desc: "开启日常生活批判与城市空间研究，提出“空间的生产”。",
      works: ["《日常生活批判》", "《空间的生产》"],
      url: "https://www.marxists.org/chinese/index.html" },
    { id: "thompson",  name: "E.P.汤普森",    years: "1924–1993", country: "GB", branch: "british", epoch: 4,
      role: "英国马克思主义史学", desc: "“自下而上的历史”倡导者，研究英国工人阶级的形成。",
      works: ["《英国工人阶级的形成》"], url: "https://www.marxists.org/chinese/index.html" },
    { id: "hobsbawm",  name: "埃里克·霍布斯鲍姆", years: "1917–2012", country: "GB", branch: "british", epoch: 4,
      role: "马克思主义史学家", desc: "以“漫长的19世纪”系列与“传统的发明”闻名，兼具马克思主义立场。",
      works: ["《革命的年代》", "《极端的年代》"], url: "https://www.marxists.org/chinese/index.html" },
    { id: "cannon",    name: "詹姆斯·坎农",   years: "1890–1974", country: "US", branch: "trotskyism", epoch: 4,
      role: "美国托派领袖", desc: "美国社会主义工人党创建者，第四国际在美国的主要代表。",
      works: ["《美国托洛茨基主义史》"], url: "https://www.marxists.org/chinese/index.html" },
    { id: "mandel",    name: "欧内斯特·曼德尔", years: "1923–1995", country: "BE", branch: "trotskyism", epoch: 4,
      role: "托派理论家", desc: "第四国际重要理论家，研究晚期资本主义与经济长波。",
      works: ["《晚期资本主义》", "《马克思主义经济学理论》"],
      url: "https://www.marxists.org/chinese/mandel/index.htm" },
    { id: "zhengchaolin", name: "郑超麟",      years: "1901–1998", country: "CN", branch: "trotskyism", epoch: 4,
      role: "中国托派", desc: "中国托洛茨基主义代表，长期从事马克思主义翻译与理论工作。",
      works: ["《郑超麟回忆录》"], url: "https://www.marxists.org/chinese/index.html" },
    { id: "mariategui", name: "何塞·卡洛斯·马里亚特吉", years: "1894–1930", country: "PE", branch: "thirdWorld", epoch: 4,
      role: "拉美马克思主义", desc: "秘鲁共产党创始人，将马克思主义与印第安传统结合，提出拉美独特道路。",
      works: ["《关于秘鲁国情的七篇论文》"],
      url: "https://www.marxists.org/chinese/mariategui/index.htm" },
    { id: "hochiminh", name: "胡志明",        years: "1890–1969", country: "VN", branch: "thirdWorld", epoch: 4,
      role: "越南革命领袖", desc: "越南共产党创始人，领导越南独立与抗法、抗美战争。",
      works: ["《狱中日记》"], url: "https://www.marxists.org/chinese/index.html" },
    { id: "castro",    name: "菲德尔·卡斯特罗", years: "1926–2016", country: "CU", branch: "thirdWorld", epoch: 4,
      role: "古巴革命领袖", desc: "领导古巴革命，在拉美实践社会主义，深刻影响第三世界解放运动。",
      works: ["《历史将宣判我无罪》"], url: "https://www.marxists.org/chinese/index.html" },
    { id: "guevara",   name: "切·格瓦拉",     years: "1928–1967", country: "AR", branch: "thirdWorld", epoch: 4,
      role: "游击战理论", desc: "古巴革命核心人物，提出游击中心主义，投身拉美与非洲革命。",
      works: ["《游击战》", "《玻利维亚日记》"], url: "https://www.marxists.org/chinese/index.html" }
  ];

  /* ---------------------------- 传承图谱边（师承/思想影响） ---------------------------- */
  const edges = [
    // 源头 → 经典
    { source: "hegel",     target: "marx",    label: "辩证法" },
    { source: "feuerbach", target: "marx",    label: "唯物主义" },
    { source: "smith",     target: "marx",    label: "古典经济学" },
    { source: "ricardo",   target: "marx",    label: "劳动价值论" },
    { source: "utopian",   target: "marx",    label: "空想社会主义" },
    { source: "utopian",   target: "engels",  label: "空想社会主义" },
    { source: "marx",      target: "engels",  label: "终身合作", mutual: true },

    // 经典 → 第二国际
    { source: "marx",      target: "kautsky",    label: "理论正统" },
    { source: "marx",      target: "bernstein",  label: "（后转向修正）" },
    { source: "marx",      target: "plekhanov",  label: "传播到俄国" },
    { source: "engels",    target: "bebel",      label: "德国工人运动" },
    { source: "engels",    target: "wliebknecht",label: "德国工人运动" },
    { source: "marx",      target: "lafargue",   label: "女婿·传播法国" },
    { source: "marx",      target: "luxemburg",  label: "革命传统" },
    { source: "engels",    target: "luxemburg",  label: "革命传统" },
    { source: "marx",      target: "lenin",      label: "继承与发展" },
    { source: "plekhanov", target: "lenin",      label: "俄国先导" },

    // 列宁主义谱系
    { source: "lenin",     target: "trotsky",    label: "布尔什维克" },
    { source: "lenin",     target: "stalin",     label: "布尔什维克" },
    { source: "lenin",     target: "bukharin",   label: "理论家" },
    { source: "lenin",     target: "zinoviev",   label: "共产国际" },

    // 西方马克思主义
    { source: "marx",      target: "lukacs",     label: "重新发现辩证法" },
    { source: "luxemburg", target: "lukacs",     label: "物化·革命主体" },
    { source: "marx",      target: "gramsci",    label: "实践哲学" },
    { source: "marx",      target: "korsch",     label: "理论与实践统一" },
    { source: "lukacs",    target: "horkheimer", label: "批判理论源头" },
    { source: "lukacs",    target: "adorno",     label: "物化批判" },
    { source: "lukacs",    target: "bloch",      label: "乌托邦·希望" },
    { source: "horkheimer", target: "adorno",    label: "社会研究所" },
    { source: "horkheimer", target: "marcuse",   label: "社会研究所" },
    { source: "horkheimer", target: "benjamin",  label: "研究所同人" },
    { source: "adorno",    target: "habermas",   label: "学生" },
    { source: "lukacs",    target: "sartre",     label: "总体性影响" },
    { source: "marx",      target: "sartre",     label: "存在主义补充" },
    { source: "marx",      target: "lefebvre",   label: "日常生活" },
    { source: "marx",      target: "althusser",  label: "科学重读《资本论》" },
    { source: "gramsci",   target: "althusser",  label: "意识形态理论" },
    { source: "althusser", target: "poulantzas", label: "学生·国家理论" },
    { source: "gramsci",   target: "poulantzas", label: "霸权与阶级" },

    // 英国马克思主义史学
    { source: "marx",      target: "thompson",   label: "历史唯物主义" },
    { source: "gramsci",   target: "thompson",   label: "文化·阶级意识" },
    { source: "marx",      target: "hobsbawm",   label: "历史唯物主义" },

    // 托洛茨基主义
    { source: "trotsky",   target: "cannon",     label: "第四国际·美国" },
    { source: "trotsky",   target: "mandel",     label: "第四国际·理论" },
    { source: "trotsky",   target: "zhengchaolin", label: "中国托派" },
    { source: "trotsky",   target: "chenduxiu",  label: "晚年转向" },

    // 中国马克思主义
    { source: "lenin",     target: "lidazhao",   label: "十月革命·传播" },
    { source: "lenin",     target: "chenduxiu",  label: "传播与建党" },
    { source: "lidazhao",  target: "mao",        label: "启蒙与影响" },
    { source: "chenduxiu", target: "mao",        label: "建党·影响" },
    { source: "stalin",    target: "mao",        label: "三十年代影响" },
    { source: "mao",       target: "deng",       label: "继承与发展" },

    // 第三世界民族解放
    { source: "lenin",     target: "mariategui", label: "反帝革命" },
    { source: "marx",      target: "mariategui", label: "本土化" },
    { source: "mariategui", target: "guevara",   label: "拉美革命传统" },
    { source: "lenin",     target: "hochiminh",  label: "殖民地革命" },
    { source: "mao",       target: "hochiminh",  label: "人民战争" },
    { source: "lenin",     target: "castro",     label: "反帝革命" },
    { source: "mao",       target: "castro",     label: "游击战影响" },
    { source: "guevara",   target: "castro",     label: "并肩革命", mutual: true }
  ];

  /* ---------------------------- 各国马克思主义者名录 ---------------------------- */
  const countries = [
    {
      id: "DE", name: "德国", code: "DE",
      figures: [
        { name: "卡尔·马克思", years: "1818–1883", school: "经典马克思主义", desc: "马克思主义创始人，唯物史观与剩余价值学说创立者。", works: ["《资本论》", "《共产党宣言》"] },
        { name: "弗里德里希·恩格斯", years: "1820–1895", school: "经典马克思主义", desc: "马克思主义共同创始人，自然辩证法与马克思主义哲学的系统化者。", works: ["《反杜林论》", "《自然辩证法》"] },
        { name: "奥古斯特·倍倍尔", years: "1840–1913", school: "第二国际", desc: "德国社会民主党创建者，德国工人运动领袖。", works: ["《妇女与社会主义》"] },
        { name: "威廉·李卜克内西", years: "1826–1900", school: "第二国际", desc: "德国社民党共同创始人，第一国际活动家。", works: ["《不要任何妥协》"] },
        { name: "卡尔·李卜克内西", years: "1871–1919", school: "斯巴达克同盟", desc: "反战革命家，与卢森堡创建斯巴达克同盟与德共。", works: ["反军国主义文章"] },
        { name: "罗莎·卢森堡", years: "1871–1919", school: "左翼激进派", desc: "革命理论家，资本积累与自发性群众运动理论。", works: ["《资本积累论》", "《社会改良还是革命？》"] },
        { name: "克拉拉·蔡特金", years: "1857–1933", school: "第二国际/共产国际", desc: "国际妇女运动领袖，“三八国际妇女节”倡导者。", works: ["妇女与革命论著"] },
        { name: "卡尔·考茨基", years: "1854–1938", school: "正统马克思主义", desc: "第二国际理论权威，后期转向中派主义。", works: ["《卡尔·马克思的经济学说》"] },
        { name: "爱德华·伯恩施坦", years: "1850–1932", school: "修正主义", desc: "修正主义思潮的代表，主张渐进改良的社会主义。", works: ["《社会主义的前提和社会民主党的任务》"] },
        { name: "恩斯特·台尔曼", years: "1886–1944", school: "德共", desc: "德国共产党领袖，反法西斯斗争中被纳粹杀害。", works: ["反法西斯斗争文献"] },
        { name: "卡尔·科尔施", years: "1886–1961", school: "西方马克思主义", desc: "西方马克思主义奠基人之一，强调理论与实践统一。", works: ["《马克思主义和哲学》"] },
        { name: "恩斯特·布洛赫", years: "1885–1977", school: "西方马克思主义", desc: "以“希望”为核心重建乌托邦哲学。", works: ["《希望的原理》"] },
        { name: "马克斯·霍克海默", years: "1895–1973", school: "法兰克福学派", desc: "法兰克福学派创始人，批判理论纲领制定者。", works: ["《传统理论与批判理论》"] },
        { name: "特奥多·阿多诺", years: "1903–1969", school: "法兰克福学派", desc: "文化工业与否定辩证法，批判理论代表。", works: ["《否定的辩证法》", "《启蒙辩证法》"] },
        { name: "赫伯特·马尔库塞", years: "1898–1979", school: "法兰克福学派", desc: "单向度社会批判与新左派思想导师。", works: ["《单向度的人》", "《爱欲与文明》"] },
        { name: "瓦尔特·本雅明", years: "1892–1940", school: "法兰克福学派", desc: "马克思主义美学与文化批判的先锋。", works: ["《机械复制时代的艺术作品》"] },
        { name: "尤尔根·哈贝马斯", years: "1929–2026", school: "法兰克福学派", desc: "法兰克福学派第二代核心，交往行为理论创立者，2026年3月14日逝世。", works: ["《公共领域的结构转型》", "《交往行为理论》"] }
      ]
    },
    {
      id: "RU", name: "俄国 / 苏联", code: "RU",
      figures: [
        { name: "格奥尔基·普列汉诺夫", years: "1856–1918", school: "第二国际/孟什维克", desc: "俄国马克思主义之父，历史唯物主义在俄国的传播者。", works: ["《论一元论历史观之发展》"] },
        { name: "弗拉基米尔·列宁", years: "1870–1924", school: "列宁主义", desc: "十月革命领袖，帝国主义时代马克思主义的发展者。", works: ["《帝国主义论》", "《国家与革命》"] },
        { name: "列夫·托洛茨基", years: "1879–1940", school: "托洛茨基主义", desc: "不断革命论，红军与第四国际创建者。", works: ["《不断革命》", "《被背叛的革命》"] },
        { name: "约瑟夫·斯大林", years: "1878–1953", school: "斯大林主义", desc: "苏联领导人，“一国社会主义”与工业化建设。", works: ["《论列宁主义基础》"] },
        { name: "尼古拉·布哈林", years: "1888–1938", school: "布尔什维克", desc: "新经济政策阐释者，布尔什维克主要理论家。", works: ["《共产主义ABC》"] },
        { name: "格里戈里·季诺维也夫", years: "1883–1936", school: "布尔什维克", desc: "共产国际首任主席。", works: ["《列宁主义》"] },
        { name: "马克西姆·高尔基", years: "1868–1936", school: "社会主义现实主义", desc: "无产阶级文学奠基人，《母亲》作者。", works: ["《母亲》", "《童年》"] }
      ]
    },
    {
      id: "CN", name: "中国", code: "CN",
      figures: [
        { name: "李大钊", years: "1889–1927", school: "早期马克思主义", desc: "马克思主义在中国的最早传播者，中共主要创始人。", works: ["《我的马克思主义观》"] },
        { name: "陈独秀", years: "1879–1942", school: "早期马克思主义/托派", desc: "新文化运动领袖，中共首任总书记。", works: ["《独秀文存》"] },
        { name: "陈望道", years: "1891–1977", school: "早期马克思主义", desc: "《共产党宣言》首个中文全译本译者。", works: ["《共产党宣言》译著"] },
        { name: "瞿秋白", years: "1899–1935", school: "中国共产党", desc: "早期中共领导人，马克思主义理论家与翻译家。", works: ["《多余的话》"] },
        { name: "毛泽东", years: "1893–1976", school: "毛泽东思想", desc: "马克思主义中国化的创立者，中国革命与建设领袖。", works: ["《矛盾论》", "《实践论》"] },
        { name: "周恩来", years: "1898–1976", school: "中国共产党", desc: "中国革命与外交的重要领导人。", works: ["《周恩来选集》"] },
        { name: "刘少奇", years: "1898–1969", school: "中国共产党", desc: "党的建设理论家，国家主席。", works: ["《论共产党员的修养》"] },
        { name: "邓小平", years: "1904–1997", school: "中国特色社会主义", desc: "改革开放总设计师，建设有中国特色社会主义理论。", works: ["《邓小平文选》"] },
        { name: "王明", years: "1904–1974", school: "中国共产党", desc: "中共早期领导人，曾推行“左”倾路线。", works: ["《为中共更加布尔什维克化而斗争》"] },
        { name: "郑超麟", years: "1901–1998", school: "托洛茨基主义", desc: "中国托派代表，马克思主义翻译家。", works: ["《郑超麟回忆录》"] },
        { name: "彭述之", years: "1895–1983", school: "托洛茨基主义", desc: "中国托派理论家，早年中共领导人。", works: ["托派理论文章"] },
        { name: "王凡西", years: "1907–2002", school: "托洛茨基主义", desc: "中国托派代表，长期从事理论翻译。", works: ["《双山回忆录》"] },
        { name: "范鸿劼", years: "1897–1927", school: "早期马克思主义", desc: "中国共产党早期领导人，马克思主义传播者。", works: ["早期理论文章"] }
      ]
    },
    {
      id: "IT", name: "意大利", code: "IT",
      figures: [
        { name: "安东尼奥·拉布里奥拉", years: "1843–1904", school: "意大利马克思主义", desc: "意大利马克思主义奠基人，哲学与历史唯物主义。", works: ["《历史唯物主义》"] },
        { name: "安东尼奥·葛兰西", years: "1891–1937", school: "西方马克思主义", desc: "文化霸权、有机知识分子与狱中札记。", works: ["《狱中札记》"] },
        { name: "阿马德奥·波尔迪加", years: "1889–1970", school: "极左派", desc: "意大利共产党创始人之一，反对议会主义的激进派。", works: ["左翼共产主义论著"] },
        { name: "帕尔米罗·陶里亚蒂", years: "1893–1964", school: "意共", desc: "意大利共产党总书记，提出“意大利道路”与多中心主义。", works: ["意共文献"] },
        { name: "托尼·内格里", years: "1933–2023", school: "自治主义马克思主义", desc: "“帝国”与“诸众”理论，意大利自治主义代表。", works: ["《帝国》", "《诸众》"] }
      ]
    },
    {
      id: "FR", name: "法国", code: "FR",
      figures: [
        { name: "保尔·拉法格", years: "1842–1911", school: "第二国际", desc: "马克思女婿，法国工人党创建者。", works: ["《懒惰权》", "《财产及其起源》"] },
        { name: "让·饶勒斯", years: "1859–1914", school: "改良社会主义", desc: "法国社会党领袖，和平主义与国际主义。", works: ["社会主义论著"] },
        { name: "路易·阿尔都塞", years: "1918–1990", school: "结构主义马克思主义", desc: "症候阅读法与意识形态国家机器理论。", works: ["《保卫马克思》", "《读〈资本论〉》"] },
        { name: "让-保罗·萨特", years: "1905–1980", school: "存在主义马克思主义", desc: "试图以存在主义补充马克思主义。", works: ["《辩证理性批判》"] },
        { name: "亨利·列斐伏尔", years: "1901–1991", school: "日常生活批判", desc: "日常生活批判与“空间的生产”。", works: ["《日常生活批判》", "《空间的生产》"] },
        { name: "尼科斯·普兰查斯", years: "1936–1979", school: "结构主义马克思主义", desc: "资本主义国家与阶级理论。", works: ["《政治权力与社会阶级》"] },
        { name: "埃蒂安·巴利巴尔", years: "1942–", school: "结构主义马克思主义", desc: "阿尔都塞合作者，研究历史唯物主义与种族、边界。", works: ["《读〈资本论〉》"] },
        { name: "居伊·德波", years: "1931–1994", school: "情境主义", desc: "景观社会批判，情境主义国际创始人。", works: ["《景观社会》"] },
        { name: "丹尼尔·本赛德", years: "1946–2010", school: "托洛茨基主义", desc: "法国新反资本主义党领袖，托派理论家。", works: ["《马克思主义使用说明书》"] }
      ]
    },
    {
      id: "GB", name: "英国", code: "GB",
      figures: [
        { name: "威廉·莫里斯", years: "1834–1896", school: "马克思主义/工艺美术", desc: "社会主义者与艺术家，将马克思主义与美学结合。", works: ["《乌有乡消息》"] },
        { name: "汤姆·曼", years: "1856–1941", school: "工团主义/社会主义", desc: "英国工人运动领袖，码头工人大罢工组织者。", works: ["工人运动文献"] },
        { name: "哈里·波立特", years: "1890–1960", school: "英共", desc: "英国共产党总书记，反法西斯与工人运动领袖。", works: ["英共文献"] },
        { name: "埃里克·霍布斯鲍姆", years: "1917–2012", school: "英国马克思主义史学", desc: "“漫长的19世纪”系列与“传统的发明”。", works: ["《革命的年代》", "《极端的年代》"] },
        { name: "E.P.汤普森", years: "1924–1993", school: "英国马克思主义史学", desc: "“自下而上的历史”与英国工人阶级研究。", works: ["《英国工人阶级的形成》"] },
        { name: "拉尔夫·密利本德", years: "1924–1994", school: "工具主义国家理论", desc: "《资本主义社会的国家》，新左派评论核心。", works: ["《资本主义社会的国家》"] },
        { name: "佩里·安德森", years: "1938–", school: "西方马克思主义", desc: "《新左派评论》主编，西方马克思主义史家。", works: ["《西方马克思主义探讨》"] },
        { name: "特里·伊格尔顿", years: "1943–", school: "马克思主义文论", desc: "马克思主义文学批评与意识形态理论。", works: ["《文学理论导论》", "《意识形态导论》"] },
        { name: "艾伦·梅克森斯·伍德", years: "1942–2016", school: "政治马克思主义", desc: "政治马克思主义代表，资本主义起源研究。", works: ["《资本主义的起源》"] }
      ]
    },
    {
      id: "US", name: "美国", code: "US",
      figures: [
        { name: "尤金·德布斯", years: "1855–1926", school: "社会党", desc: "美国社会主义运动领袖，多次竞选总统。", works: ["社会主义演说"] },
        { name: "W.E.B.杜波依斯", years: "1868–1963", school: "马克思主义/反种族主义", desc: "黑人解放运动先驱，晚年转向社会主义。", works: ["《黑人的灵魂》"] },
        { name: "威廉·Z·福斯特", years: "1881–1961", school: "美共", desc: "美国共产党主席，领导美国工人运动。", works: ["《美国共产党史》"] },
        { name: "詹姆斯·坎农", years: "1890–1974", school: "托洛茨基主义", desc: "美国托派领袖，社会主义工人党创建者。", works: ["《美国托洛茨基主义史》"] },
        { name: "大卫·哈维", years: "1935–", school: "马克思主义地理学", desc: "空间生产与资本的城市化，新自由主义批判。", works: ["《资本的城市化》", "《新自由主义简史》"] },
        { name: "埃里克·奥林·赖特", years: "1947–2019", school: "分析马克思主义", desc: "阶级分析与“真实乌托邦”理论。", works: ["《阶级》", "《真实的乌托邦》"] },
        { name: "迈克尔·布若威", years: "1947–2025", school: "马克思主义社会学", desc: "劳动过程理论与公共社会学。", works: ["《制造同意》"] }
      ]
    },
    {
      id: "HU", name: "匈牙利", code: "HU",
      figures: [
        { name: "卢卡奇·捷尔吉", years: "1885–1971", school: "西方马克思主义", desc: "西方马克思主义奠基人，物化与阶级意识理论。", works: ["《历史与阶级意识》", "《理性的毁灭》"] }
      ]
    },
    {
      id: "PL", name: "波兰", code: "PL",
      figures: [
        { name: "罗莎·卢森堡", years: "1871–1919", school: "左翼激进派", desc: "波兰裔革命家，资本积累与群众自发性理论。", works: ["《资本积累论》"] },
        { name: "莱谢克·科拉科夫斯基", years: "1927–2009", school: "马克思主义研究", desc: "《马克思主义的主要流派》，后转向批判。", works: ["《马克思主义的主要流派》"] }
      ]
    },
    {
      id: "AT", name: "奥地利", code: "AT",
      figures: [
        { name: "卡尔·伦纳", years: "1870–1950", school: "奥地利马克思主义", desc: "奥地利马克思主义代表，民族与国家理论。", works: ["《私法制度及其社会功能》"] },
        { name: "鲁道夫·希法亭", years: "1877–1941", school: "奥地利马克思主义", desc: "《金融资本》，帝国主义经济分析。", works: ["《金融资本》"] },
        { name: "奥托·鲍威尔", years: "1881–1938", school: "奥地利马克思主义", desc: "民族问题与资本主义危机理论。", works: ["《民族问题与社会民主党》"] }
      ]
    },
    {
      id: "NL", name: "荷兰", code: "NL",
      figures: [
        { name: "安东尼·潘涅库克", years: "1873–1960", school: "委员会共产主义", desc: "左翼共产主义代表，天文学家与理论家。", works: ["《工人委员会》"] },
        { name: "赫尔曼·高尔特", years: "1864–1927", school: "委员会共产主义", desc: "荷兰左翼共产主义诗人与理论家。", works: ["左翼共产主义论著"] }
      ]
    },
    {
      id: "BE", name: "比利时", code: "BE",
      figures: [
        { name: "欧内斯特·曼德尔", years: "1923–1995", school: "托洛茨基主义", desc: "第四国际理论家，晚期资本主义研究。", works: ["《晚期资本主义》", "《马克思主义经济学理论》"] }
      ]
    },
    {
      id: "GR", name: "希腊", code: "GR",
      figures: [
        { name: "尼科斯·普兰查斯", years: "1936–1979", school: "结构主义马克思主义", desc: "国家理论与阶级理论。", works: ["《政治权力与社会阶级》"] },
        { name: "科内利乌斯·卡斯托里亚迪斯", years: "1922–1997", school: "自主运动", desc: "《社会主义还是野蛮》团体，批判官僚化马克思主义。", works: ["《社会的想象制度》"] }
      ]
    },
    {
      id: "ES", name: "西班牙", code: "ES",
      figures: [
        { name: "多洛雷斯·伊巴鲁里", years: "1895–1989", school: "西共", desc: "“热情之花”，西班牙内战中的共产党领袖。", works: ["《唯一的道路》"] }
      ]
    },
    {
      id: "CU", name: "古巴", code: "CU",
      figures: [
        { name: "菲德尔·卡斯特罗", years: "1926–2016", school: "古巴革命", desc: "古巴革命领袖，拉美社会主义实践者。", works: ["《历史将宣判我无罪》"] },
        { name: "切·格瓦拉", years: "1928–1967", school: "游击中心主义", desc: "游击战理论家，第三世界革命象征。", works: ["《游击战》"] }
      ]
    },
    {
      id: "VN", name: "越南", code: "VN",
      figures: [
        { name: "胡志明", years: "1890–1969", school: "越南革命", desc: "越南共产党创始人，抗法抗美战争领袖。", works: ["《狱中日记》"] }
      ]
    },
    {
      id: "PE", name: "秘鲁", code: "PE",
      figures: [
        { name: "何塞·卡洛斯·马里亚特吉", years: "1894–1930", school: "拉美马克思主义", desc: "马克思主义与印第安传统结合，拉美独特道路。", works: ["《关于秘鲁国情的七篇论文》"] }
      ]
    },
    {
      id: "IN", name: "印度", code: "IN",
      figures: [
        { name: "M.N.罗易", years: "1887–1954", school: "共产国际", desc: "印度共产主义先驱，参与共产国际活动。", works: ["《印度政治的未来》"] }
      ]
    },
    {
      id: "JP", name: "日本", code: "JP",
      figures: [
        { name: "片山潜", years: "1859–1933", school: "社会主义", desc: "日本社会主义运动先驱，共产国际活动家。", works: ["社会主义论著"] },
        { name: "幸德秋水", years: "1871–1911", school: "社会主义", desc: "日本早期社会主义者，《共产党宣言》译者。", works: ["《社会主义神髓》"] },
        { name: "河上肇", years: "1879–1946", school: "马克思主义经济学", desc: "日本马克思主义经济学先驱，影响鲁迅等中国知识分子。", works: ["《贫乏物语》"] },
        { name: "宇野弘藏", years: "1897–1977", school: "宇野学派", desc: "以“三段论”重构《资本论》逻辑，形成宇野学派。", works: ["《经济原论》"] }
      ]
    },
    {
      id: "YU", name: "南斯拉夫", code: "YU",
      figures: [
        { name: "约瑟普·布罗兹·铁托", years: "1892–1980", school: "自治社会主义", desc: "南斯拉夫领导人，开辟不结盟与自治社会主义道路。", works: ["自治社会主义文献"] }
      ]
    },
    {
      id: "AL", name: "阿尔巴尼亚", code: "AL",
      figures: [
        { name: "恩维尔·霍查", years: "1908–1985", school: "霍查主义", desc: "阿尔巴尼亚领导人，奉行激进反修正主义路线。", works: ["《帝国主义与革命》"] }
      ]
    },
    {
      id: "DZ", name: "阿尔及利亚 / 马提尼克", code: "DZ",
      figures: [
        { name: "弗朗茨·法农", years: "1925–1961", school: "反殖民理论", desc: "反殖民革命理论家，暴力与去殖民化理论。", works: ["《全世界受苦的人》", "《黑皮肤，白面具》"] }
      ]
    },
    {
      id: "BR", name: "巴西", code: "BR",
      figures: [
        { name: "弗洛雷斯坦·费尔南德斯", years: "1920–1995", school: "马克思主义社会学", desc: "巴西马克思主义社会学奠基人，研究阶级与种族。", works: ["《黑人融入阶级社会》"] }
      ]
    },
    {
      id: "ZA", name: "南非", code: "ZA",
      figures: [
        { name: "乔·斯洛沃", years: "1926–1995", school: "南非共产党", desc: "南非共产党总书记，反种族隔离斗争领袖。", works: ["南非共文献"] }
      ]
    },
    {
      id: "AR", name: "阿根廷", code: "AR",
      figures: [
        { name: "切·格瓦拉", years: "1928–1967", school: "游击中心主义", desc: "阿根廷裔革命家，古巴革命与第三世界革命象征。", works: ["《游击战》", "《摩托日记》"] }
      ]
    }
  ];

  return {
    branches: branches,
    epochs: epochs,
    nodes: nodes,
    edges: edges,
    countries: countries,
    source: {
      title: "中文马克思主义文库",
      url: "https://www.marxists.org/chinese/",
      note: "本页面的人物、师承与流派资料，依据中文马克思主义文库（Marxists Internet Archive 中文站）馆藏及通行马克思主义思想史整理，仅作学习与展示之用。"
    }
  };
})();
