# 马克思主义者的传承 · 谱系与名录

> A Marxist lineage graph & by-country directory, compiled from the **Chinese Marxists Internet Archive**（中文马克思主义文库）.

一个纯静态的交互式网页项目：用一张**力导向传承图**展现马克思主义思想史上重要人物的师承与思想影响关系，并按**国家/地区**整理收录了 25+ 个国家的 100+ 位马克思主义者。

[在线预览（GitHub Pages）](https://shentonyan.github.io/marxist-genealogy/)

![传承谱系预览](docs/preview.png)

![生平年表（甘特图）](docs/preview-gantt.png)

![悬停聚焦：金色箭头与关系标签](docs/preview-hover.png)

---

## ✨ 功能特性

- **🧭 传承谱系图**（时代泳道 + 卡片节点，SVG 绘制）
  - 5 个时代分期：启蒙源头 → 奠基 → 第二国际 → 革命与分裂 → 冷战与当代
  - 45 位思想人物、60 条师承/思想影响连线
  - 12 个思想流派，按颜色区分（经典马克思主义、列宁主义、托洛茨基主义、毛泽东思想、西方马克思主义、法兰克福学派、结构主义、第三世界民族解放……）
  - 交互：拖拽平移、滚轮/按钮缩放、悬停聚焦（只保留相关人物与传承线）、点击查看人物详情
  - 箭头默认关闭（方向由"时代左→右"顺序表达，画面更干净），可用工具栏 `→` 按钮随时开启
  - 人物详情弹窗：生平简介、代表著作、思想渊源与影响后学、文库链接

- **📅 生平年表（甘特图）**
  - 以甘特图呈现 44 位谱系人物的生卒时间段，按出生年份排列
  - 柱体颜色对应思想流派，出生点以小圆点标记，悬停高亮、点击查看详情

- **🌐 各国马克思主义者名录**
  - 25+ 个国家/地区、100+ 位人物
  - 按人名、流派、著作关键词即时检索
  - 点击人物弹出详情

- **🎨 精美视觉**
  - 暗色 + 革命红 + 鎏金主题，庄重现代
  - 全站采用公文字体：小标宋标题 / 仿宋正文 / 黑体强调 / 楷体数字
  - 连线按思想源头流派着色，便于追踪传承来路
  - 五角星符号贯穿始终，响应式布局，移动端友好
  - 零外部依赖（无 CDN、无构建工具），纯原生 HTML/CSS/JS

---

## 📁 项目结构

```
marxist-genealogy/
├── index.html      # 页面骨架
├── styles.css      # 全部样式
├── app.js          # 力导向图、检索、弹窗等交互逻辑
├── data.js         # 全部数据（流派、谱系节点/边、国家名录）
└── README.md
```

---

## 🚀 本地运行

无需安装任何依赖，直接用浏览器打开 `index.html` 即可；或起一个静态服务器：

```bash
python -m http.server 8000
# 然后访问 http://localhost:8000
```

## 📦 部署到 GitHub Pages

```bash
gh repo create marxist-genealogy --public --source=. --push
gh api -X POST repos/{owner}/marxist-genealogy/pages \
  -f "source[branch]=main" -f "source[path]=/"
```

---

## ✅ 数据核验

全部 **97 位人物的生卒年**已与维基百科 / Wikidata 交叉核对（中文维基条目 → Wikidata P569/P570），结果 **97/97 一致，无年份错误**。

- 详细核验表（含 Wikidata QID）：[docs/verification.md](docs/verification.md)
- 核验方法：批量读取中文维基条目对应实体；中文维基无条目时改用英文维基检索，并以「出生年吻合」自动排除同名人物、学术论文与消歧义页。

## 📚 数据来源与说明

- 人物生卒、师承关系与思想流派，依据 [中文马克思主义文库](https://www.marxists.org/chinese/)（Marxists Internet Archive 中文站）馆藏，并结合通行马克思主义思想史整理。
- 人物详情中的链接指向文库对应作者页（如 [马克思](https://www.marxists.org/chinese/marx/index.htm)、[列宁](https://www.marxists.org/chinese/lenin/index.htm)），如遇变动请以文库为准。
- 本项目仅供学习与研究展示之用，不代表任何政治立场。

---

## ⚠️ 免责声明

本项目为个人整理的资料性展示，人物取舍与关系连线难免带有编者的主观取舍，并非权威学术定论；如需严谨引用，请查阅原始文献与学术专著。

## 许可证

数据与代码可自由用于学习、研究与教育用途。文中人物著作的版权归原作者及文库所有。
