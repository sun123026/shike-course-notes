window.COURSE_NOTES_DATA = {
  courses: [
    {
      id: "class-notes",
      name: "人工智能应用",
      shortName: "AI 应用",
      color: "#b87336",
      pale: "#f1e1cb",
      target: 1
    }
  ],
  notes: [
    {
      id: "github-ai-assignment-02",
      courseId: "class-notes",
      chapter: "作业二 · 课堂整理",
      title: "GitHub 使用与人工智能应用笔记",
      summary: "从 GitHub 基础操作到 AI 辅助学习，再到网站上传部署与 Skills 总结。",
      date: "12 月 07 日",
      readTime: "12 分钟",
      progress: 0,
      tags: ["GitHub", "人工智能", "作业二", "Skills"],
      sections: [
        {
          id: "github-basics",
          title: "GitHub 的使用教学",
          html: "<p>GitHub 是用于托管代码与文件的平台，也是版本管理和协作工具。它保存的不仅是最终文件，还包括每次修改的时间、内容和记录。</p><h3>核心概念</h3><ul><li><strong>仓库 Repository：</strong>一个项目的文件集合。</li><li><strong>提交 Commit：</strong>一次带有说明的版本快照。</li><li><strong>分支 Branch：</strong>从主版本分离出来进行修改的路线。</li><li><strong>Pull Request：</strong>请求把一条分支上的修改合并到主分支。</li><li><strong>GitHub Pages：</strong>把仓库中的静态网页发布到公开网址。</li></ul><h3>本次使用流程</h3><ol><li>建立公开仓库，用于存放课程网站。</li><li>上传 HTML、CSS、JavaScript、笔记数据和图片等资源。</li><li>把网站文件提交到 <code>main</code> 分支。</li><li>由 GitHub Actions 自动构建并发布 GitHub Pages。</li></ol><div class=\"article-callout\">提交信息应说明这次改了什么。例如“Update AI course note”比简单的“update”更容易以后追踪。</div>"
        },
        {
          id: "ai-application",
          title: "人工智能应用笔记",
          html: "<p>人工智能可以辅助检索、整理、写作、生成代码和检查结果，但最终答案仍需要使用者判断。高质量使用 AI 的关键，是提供清楚的任务、足够的背景和明确的输出要求。</p><h3>一个实用的提示结构</h3><ol><li><strong>目标：</strong>明确希望 AI 完成什么。</li><li><strong>背景：</strong>补充课程、对象、限制条件和已有材料。</li><li><strong>格式：</strong>说明需要表格、清单、文章还是代码。</li><li><strong>检查：</strong>核对事实、引用、代码和隐私信息。</li></ol><table class=\"article-table\"><thead><tr><th>应用场景</th><th>AI 可以做什么</th><th>仍然需要人完成</th></tr></thead><tbody><tr><td>课程学习</td><td>解释概念、生成例题、整理提纲</td><td>判断理解是否正确</td></tr><tr><td>网页制作</td><td>生成页面结构、样式与交互</td><td>确定需求并验收效果</td></tr><tr><td>资料整理</td><td>归纳长文、提取关键词</td><td>核对原文和来源</td></tr><tr><td>编程</td><td>编写代码、解释报错</td><td>测试边界与安全风险</td></tr></tbody></table><div class=\"article-callout\">不要把密码、访问令牌、个人隐私或未经公开的内部资料直接交给 AI。</div>"
        },
        {
          id: "assignment-deploy",
          title: "上传并部署完成（作业二）",
          html: "<p>作业二已经完成课程笔记网页整理、文件上传、GitHub Pages 部署与线上访问验证。当前成果是一个无需本地服务器即可访问的静态网站。</p><h3>部署过程</h3><ul><li>把课程笔记内容整理为结构化页面。</li><li>将网页文件上传到 GitHub 仓库的 <code>main</code> 分支。</li><li>使用 GitHub Actions 完成自动构建。</li><li>通过 GitHub Pages 生成公开网址。</li><li>检查首页、笔记和资源文件均能正常打开。</li></ul><table class=\"article-table\"><thead><tr><th>项目</th><th>结果</th></tr></thead><tbody><tr><td>作业</td><td>作业二</td></tr><tr><td>网站来源</td><td>sun123026/shike-course-notes</td></tr><tr><td>发布时间</td><td>2026 年 12 月 7 日</td></tr><tr><td>状态</td><td>已上传并部署完成</td></tr></tbody></table><p>公开网址：<strong>https://sun123026.github.io/shike-course-notes/</strong></p>"
        },
        {
          id: "skills-summary",
          title: "Skills 总结",
          html: "<p>这次作业把工具使用、内容整理和成果发布连成了一个完整流程，形成的 Skills 不只是会写代码，也包括知道如何让成果被稳定访问。</p><table class=\"article-table\"><thead><tr><th>能力</th><th>具体表现</th></tr></thead><tbody><tr><td>信息整理</td><td>把零散课堂记录组织成清晰页面</td></tr><tr><td>GitHub 操作</td><td>创建仓库、管理文件、查看提交记录</td></tr><tr><td>网页基础</td><td>理解 HTML、CSS 与 JavaScript 的分工</td></tr><tr><td>自动部署</td><td>使用 GitHub Actions 与 Pages 发布网站</td></tr><tr><td>AI 协作</td><td>描述任务、验证输出并持续修改</td></tr><tr><td>结果验收</td><td>检查页面、资源与公开网址是否正常</td></tr></tbody></table><h3>复习清单</h3><ul><li>能说出仓库、提交、分支和 Pull Request 的含义。</li><li>知道一次完整网页部署需要哪些文件。</li><li>能写清楚给 AI 的任务、背景、格式与限制。</li><li>知道部署后要检查页面、链接、图片和移动端效果。</li><li>能解释 GitHub Pages 为什么可以提供公开网站。</li></ul>"
        }
      ],
      quiz: {
        question: "GitHub Pages 网站更新后，为什么需要等待 Actions 完成？",
        answer: "因为 Actions 需要先读取仓库文件、生成部署产物，再通过 Pages 发布。只有部署任务完成后，新的公开版本才会生效。"
      }
    }
  ],
  reviewCards: [
    {
      noteId: "github-ai-assignment-02",
      question: "GitHub 中的 Commit 是什么？",
      answer: "一次带有说明的项目版本快照，记录文件在某个时刻的修改。",
      note: "清晰的提交信息能帮助以后追踪每一次变化。"
    },
    {
      noteId: "github-ai-assignment-02",
      question: "编写 AI 提示词时，至少应说明哪四项？",
      answer: "目标、背景、输出格式和限制条件。",
      note: "得到结果后还要核对事实、代码和隐私信息。"
    },
    {
      noteId: "github-ai-assignment-02",
      question: "作业二的网站是如何发布到公网的？",
      answer: "文件上传到 GitHub 仓库，通过 GitHub Actions 构建并由 GitHub Pages 发布。",
      note: "部署完成后还需要检查首页、资源文件和公开链接。"
    },
    {
      noteId: "github-ai-assignment-02",
      question: "这次作业形成了哪些 Skills？",
      answer: "信息整理、GitHub 操作、网页基础、自动部署、AI 协作和结果验收。",
      note: "重点是完成从内容整理到公开发布的完整流程。"
    }
  ]
};
