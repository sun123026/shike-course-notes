window.COURSE_NOTES_DATA = {
  courses: [
    {
      id: "class-notes",
      name: "人工智能应用",
      shortName: "AI 应用",
      color: "#4e8173",
      pale: "#dbe5de",
      target: 3
    }
  ],
  notes: [
    {
      id: "github-tutorial",
      courseId: "class-notes",
      chapter: "01 · GitHub",
      title: "GitHub 的使用教学",
      summary: "从仓库、提交和分支开始，理解 GitHub 如何保存版本、管理协作并发布网页。",
      date: "12 月 07 日",
      readTime: "8 分钟",
      progress: 0,
      tags: ["GitHub", "版本管理", "GitHub Pages"],
      sections: [
        {
          id: "github-what",
          title: "GitHub 是什么",
          html: "<p>GitHub 是用于托管代码、文档和其他项目文件的平台。它基于 Git 记录文件每一次修改，因此可以查看历史版本、比较改动，也能让多人围绕同一个项目协作。</p><p>对个人学习而言，它可以同时承担三种角色：<strong>文件仓库</strong>、<strong>版本记录</strong>和<strong>成果发布平台</strong>。</p>"
        },
        {
          id: "github-concepts",
          title: "必须掌握的五个概念",
          html: "<table class=\"article-table\"><thead><tr><th>概念</th><th>作用</th><th>简单理解</th></tr></thead><tbody><tr><td>Repository 仓库</td><td>存放一个项目的全部文件</td><td>项目文件夹</td></tr><tr><td>Commit 提交</td><td>保存一次带说明的版本快照</td><td>存档点</td></tr><tr><td>Branch 分支</td><td>在不影响主版本的情况下修改</td><td>平行工作线</td></tr><tr><td>Pull Request</td><td>请求检查并合并分支修改</td><td>合并申请</td></tr><tr><td>GitHub Pages</td><td>把仓库里的静态网页发布到公网</td><td>免费网页托管</td></tr></tbody></table><div class=\"article-callout\">提交信息应该说明改了什么。例如“新增人工智能二级标题”比“update”更便于日后追踪。</div>"
        },
        {
          id: "github-workflow",
          title: "基本使用流程",
          html: "<h3>网页操作</h3><ol><li>点击 <code>New repository</code> 创建仓库。</li><li>选择公开或私有，并决定是否初始化 README。</li><li>通过 <code>Add file</code> 上传或新建文件。</li><li>提交修改后，在提交记录中查看差异。</li><li>需要协作时创建分支并发起 Pull Request。</li></ol><h3>本地 Git 流程</h3><div class=\"article-code\" data-code=\"git status\ngit add .\ngit commit -m &quot;Update course notes&quot;\ngit push origin main\"><div class=\"article-code-head\"><span>terminal</span><button type=\"button\">复制代码</button></div><pre><code><span class=\"co\"># 查看文件变化</span>\ngit status\n\n<span class=\"co\"># 暂存并提交修改</span>\ngit add .\ngit commit -m <span class=\"str\">\"Update course notes\"</span>\n\n<span class=\"co\"># 推送到远程仓库</span>\ngit push origin main</code></pre></div>"
        },
        {
          id: "github-pages",
          title: "GitHub Pages 与自动部署",
          html: "<p>GitHub Pages 可以把 HTML、CSS、JavaScript 和静态资源发布成网站。对于无需后端数据库的课程笔记，Pages 是简单且稳定的发布方式。</p><ul><li><strong>静态文件：</strong>首页、样式、脚本和笔记数据。</li><li><strong>Actions：</strong>读取仓库内容并执行构建、上传和发布。</li><li><strong>公开网址：</strong>通常为 <code>用户名.github.io/仓库名</code>。</li></ul><p>每次修改推送到设定分支后，Actions 会自动生成新版本。部署完成后，应检查首页、内部链接、脚本和图片是否正常。</p>"
        }
      ],
      quiz: {
        question: "Commit 与直接覆盖文件相比有什么优势？",
        answer: "Commit 会形成带说明、可追踪和可恢复的版本快照，能比较修改历史并回到旧版本。"
      }
    },
    {
      id: "ai-application-guide",
      courseId: "class-notes",
      chapter: "02 · 人工智能",
      title: "人工智能应用笔记",
      summary: "系统理解 AI 能做什么、如何写提示词、怎样嵌入工作流程，以及如何核验结果与控制风险。",
      date: "12 月 07 日",
      readTime: "18 分钟",
      progress: 0,
      tags: ["人工智能", "生成式 AI", "提示词", "应用方法"],
      sections: [
        {
          id: "ai-basics",
          title: "人工智能在做什么",
          html: "<p>传统程序依靠开发者预先写好的明确规则处理输入；人工智能则从大量数据中学习规律，并对新输入作出判断或生成结果。生成式 AI 进一步能够产生文字、表格、图片和代码，但它本质上是在根据上下文预测最可能合适的内容。</p><p>因此，AI 擅长<strong>快速产生候选答案</strong>，并不天然保证答案真实、完整或适合当前情境。正确认识这种差异，是使用 AI 的起点。</p><div class=\"article-callout\">把 AI 看作一位速度很快、知识面很广但不熟悉你全部背景的协作者。任务要说清楚，结果也必须检查。</div>"
        },
        {
          id: "ai-capabilities",
          title: "AI 的主要能力与适用场景",
          html: "<table class=\"article-table\"><thead><tr><th>场景</th><th>适合交给 AI 的任务</th><th>需要人判断的部分</th></tr></thead><tbody><tr><td>学习理解</td><td>解释概念、举例、出题、整理知识框架</td><td>是否真正理解、解释是否准确</td></tr><tr><td>资料整理</td><td>摘要、分类、提取关键词、比较观点</td><td>是否忠于原文、来源是否可靠</td></tr><tr><td>写作表达</td><td>列提纲、改写语气、检查逻辑和错别字</td><td>事实、立场和最终表达是否合适</td></tr><tr><td>编程开发</td><td>生成代码、解释报错、补测试、重构</td><td>安全性、边界条件、实际运行结果</td></tr><tr><td>创意发散</td><td>提供标题、方案、视觉方向和变体</td><td>原创性、品牌一致性和版权风险</td></tr><tr><td>数据分析</td><td>提出指标、编写查询、解释趋势</td><td>数据质量、因果判断和业务背景</td></tr></tbody></table><p>越是开放、模糊的任务，越需要人来定义目标和验收标准；越是高频、结构化的任务，越容易取得稳定收益。</p>"
        },
        {
          id: "ai-prompt",
          title: "提示词的五要素",
          html: "<p>好的提示词不是堆砌形容词，而是减少歧义。可以按 <strong>角色、任务、背景、限制、格式</strong> 五个部分组织。</p><ol><li><strong>角色：</strong>希望 AI 以什么身份工作，例如“你是一名课程助教”。</li><li><strong>任务：</strong>具体要完成什么，例如“把这页内容整理成三篇笔记”。</li><li><strong>背景：</strong>面向谁、用于什么场景、已有材料是什么。</li><li><strong>限制：</strong>哪些词不能出现、长度多少、必须保留什么。</li><li><strong>格式：</strong>使用标题、表格、清单、JSON 还是代码。</li></ol><div class=\"article-callout\">示范：你是课程笔记编辑。请基于以下原始记录，整理成三篇独立笔记；第二篇需详细说明应用场景、提示词结构和风险检查，并用 Markdown 输出。</div><p>如果结果不理想，不要只说“再写好一点”。应当指出具体缺口，例如“第二部分增加提示词示例”“删除重复表述”“保留专业术语”。</p>"
        },
        {
          id: "ai-workflow",
          title: "把 AI 放进完整工作流程",
          html: "<ol><li><strong>定义目标：</strong>先写清楚最终交付物，而不是只写“帮我做一下”。</li><li><strong>收集材料：</strong>提供课程原文、示例、限制条件和已有成果，减少 AI 猜测。</li><li><strong>拆分任务：</strong>复杂工作拆成整理、生成、检查、修改几个阶段。</li><li><strong>生成初稿：</strong>先追求结构完整，再逐段提高质量。</li><li><strong>主动核验：</strong>检查事实、来源、代码运行、链接和隐私信息。</li><li><strong>保存版本：</strong>记录提示词与修改过程，方便复现和继续迭代。</li></ol><p>在网页制作中，可以提供页面目标、内容结构、视觉风格、技术要求与验收条件。AI 生成后，还要实际打开页面，检查桌面端、手机端、按钮交互和资源加载。</p>"
        },
        {
          id: "ai-risk",
          title: "结果核验与风险控制",
          html: "<table class=\"article-table\"><thead><tr><th>风险</th><th>表现</th><th>应对方法</th></tr></thead><tbody><tr><td>事实错误</td><td>名称、时间、引用或结论看似合理但并不正确</td><td>回到可靠来源逐项核对</td></tr><tr><td>信息过时</td><td>使用了已失效的规则、版本或价格</td><td>检查发布日期并查询最新资料</td></tr><tr><td>逻辑遗漏</td><td>结构完整但缺少关键条件或反例</td><td>要求列出假设、边界和反方观点</td></tr><tr><td>代码风险</td><td>能够展示但无法运行，或存在安全问题</td><td>实际测试并检查输入验证与权限</td></tr><tr><td>隐私泄露</td><td>上传了账号、密码、个人信息或内部文件</td><td>先脱敏，只提供完成任务所需信息</td></tr><tr><td>版权与偏见</td><td>未经授权复制内容，或输出带有刻板印象</td><td>检查来源、授权和表达是否公平</td></tr></tbody></table><p><strong>最终责任人始终是使用者。</strong> AI 可以提高速度，但不能替代对事实、伦理和实际后果的判断。</p>"
        },
        {
          id: "ai-case",
          title: "综合案例：从分散记录到课程网站",
          html: "<p>本次实践从一个简短主题清单出发，最终形成可公开访问的课程网站。整个过程体现了 AI 协作的典型步骤：</p><ol><li>辨认原始主题：GitHub、人工智能应用、Skills。</li><li>拆分三篇独立笔记，并明确第二篇需要更详细。</li><li>生成页面结构、笔记正文、复习卡片和交互逻辑。</li><li>检查页面在电脑和手机上的排版。</li><li>修复细节，例如标题换行、按钮重复触发和错误资源引用。</li><li>通过 GitHub Pages 发布，验证首页与数据文件能够正常访问。</li></ol><p>这个案例说明：AI 的价值不只在“生成一段文字”，而在于协助完成<strong>理解需求、拆分任务、制作成果、发现问题、验证交付</strong>的完整闭环。</p>"
        }
      ],
      quiz: {
        question: "为什么“给 AI 一个清楚的目标”比直接说“帮我写好一点”更有效？",
        answer: "清楚的目标包含交付内容、对象、背景、限制和格式，能减少歧义，也提供可验证的完成标准。"
      }
    },
    {
      id: "skills",
      courseId: "class-notes",
      chapter: "03 · Skills",
      title: "Skills",
      summary: "把工具操作、AI 协作、内容表达和部署验收连接起来，形成可迁移的综合能力。",
      date: "12 月 07 日",
      readTime: "5 分钟",
      progress: 0,
      tags: ["Skills", "学习方法", "复盘"],
      sections: [
        {
          id: "skills-map",
          title: "能力地图",
          html: "<table class=\"article-table\"><thead><tr><th>Skill</th><th>具体能力</th><th>如何证明</th></tr></thead><tbody><tr><td>信息整理</td><td>提取重点、分类、建立层级</td><td>能生成结构清楚的笔记</td></tr><tr><td>GitHub 操作</td><td>仓库、提交、分支、协作</td><td>能追踪文件版本和修改记录</td></tr><tr><td>网页基础</td><td>HTML、CSS、JavaScript 分工</td><td>能完成响应式静态网站</td></tr><tr><td>自动部署</td><td>Actions、Pages、线上验收</td><td>能通过公开网址访问成果</td></tr><tr><td>AI 协作</td><td>任务描述、迭代、核验</td><td>能把模糊需求转成可检查成果</td></tr><tr><td>问题排查</td><td>定位错误、复现问题、逐项验证</td><td>能说明问题原因与修复方式</td></tr></tbody></table>"
        },
        {
          id: "skills-method",
          title: "形成 Skill 的方法",
          html: "<ol><li><strong>做一个真实成果：</strong>能力需要通过作品体现。</li><li><strong>记录过程：</strong>保存关键步骤、错误和解决方法。</li><li><strong>主动复盘：</strong>区分“会照着做”和“能独立完成”。</li><li><strong>改变条件：</strong>换内容、换设备或加入新限制重新实践。</li><li><strong>持续维护：</strong>更新内容、检查链接并优化表达。</li></ol><div class=\"article-callout\">真正的 Skill 不是记住某一次点击的位置，而是理解目标、工具和验证方法之间的关系。</div>"
        },
        {
          id: "skills-check",
          title: "自检清单",
          html: "<ul><li>我能独立创建仓库并完成一次提交。</li><li>我能解释 HTML、CSS 和 JavaScript 各自负责什么。</li><li>我能把复杂任务拆成 AI 可以执行的小步骤。</li><li>我会核对 AI 输出中的事实、代码和隐私风险。</li><li>我能发布网页并检查桌面端与手机端效果。</li><li>我能根据问题现象定位原因，而不是盲目重试。</li></ul>"
        }
      ],
      quiz: {
        question: "怎样判断自己真正掌握了这次使用的工具？",
        answer: "能够在内容或条件变化后独立完成同类任务，并能解释关键步骤、排查常见问题、验证最终成果。"
      }
    }
  ],
  reviewCards: [
    {
      noteId: "github-tutorial",
      question: "Repository 与 Commit 分别是什么？",
      answer: "Repository 是项目文件集合；Commit 是一次带说明、可追踪的版本快照。",
      note: "清晰提交信息能帮助以后理解每一次修改。"
    },
    {
      noteId: "github-tutorial",
      question: "GitHub Pages 怎样发布静态网页？",
      answer: "从仓库读取静态文件，通过 GitHub Actions 构建并由 Pages 发布。",
      note: "部署后要检查页面、链接、脚本和移动端效果。"
    },
    {
      noteId: "ai-application-guide",
      question: "AI 提示词通常包含哪五个部分？",
      answer: "角色、任务、背景、限制和输出格式。",
      note: "清楚的要求能减少歧义，并提供验收标准。"
    },
    {
      noteId: "ai-application-guide",
      question: "AI 输出至少要从哪些方面核验？",
      answer: "事实准确性、信息时效、逻辑完整性、代码执行、隐私和版权。",
      note: "AI 负责提供候选结果，最终责任仍由使用者承担。"
    },
    {
      noteId: "ai-application-guide",
      question: "把 AI 用于复杂任务的正确流程是什么？",
      answer: "定义目标、提供材料、拆分任务、生成初稿、主动核验、保存版本并迭代。",
      note: "AI 应嵌入完整工作流，而不是只看一次生成结果。"
    },
    {
      noteId: "skills",
      question: "怎样证明自己已经形成一项 Skill？",
      answer: "能在条件变化后独立完成同类任务，并解释流程、排查问题、验证成果。",
      note: "真实作品、过程记录和主动复盘都是重要证据。"
    }
  ]
};
