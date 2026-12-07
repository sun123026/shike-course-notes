window.COURSE_NOTES_DATA = {
  courses: [
    {
      id: "algorithms",
      name: "数据结构与算法",
      shortName: "算法",
      color: "#d78438",
      pale: "#f1e1cb",
      target: 4
    },
    {
      id: "systems",
      name: "计算机系统",
      shortName: "系统",
      color: "#4e8173",
      pale: "#dbe5de",
      target: 3
    },
    {
      id: "database",
      name: "数据库原理",
      shortName: "数据库",
      color: "#557b9b",
      pale: "#dce4ea",
      target: 3
    },
    {
      id: "networks",
      name: "计算机网络",
      shortName: "网络",
      color: "#a25f5f",
      pale: "#eadadb",
      target: 2
    }
  ],
  notes: [
    {
      id: "complexity",
      courseId: "algorithms",
      chapter: "第 01 章",
      title: "时间复杂度：给算法一把尺子",
      summary: "从大 O 记号出发，理解常数阶、对数阶和线性阶，以及如何分析嵌套循环的运行效率。",
      date: "12 月 06 日",
      readTime: "8 分钟",
      progress: 68,
      tags: ["复杂度", "大O记号", "效率"],
      goals: ["理解大 O 记号表达的渐进上界", "能判断常见代码片段的时间复杂度", "掌握均摊分析与最坏情况的区别"],
      sections: [
        {
          id: "why-complexity",
          title: "为什么需要复杂度",
          html: "<p>同一个问题，不同的算法可能相差几个数量级。程序在不同计算机上的绝对耗时并不稳定，因此我们更关心：<strong>当输入规模 n 不断增大时，算法的工作量会怎样增长。</strong></p><p>复杂度是一种抽象能力。它暂时忽略硬件、语言和常数项，把注意力放在增长趋势上。</p><div class=\"article-callout\">复杂度分析不预测某一次运行有多快，而是描述算法能否随着数据规模扩大仍然保持可接受的表现。</div>"
        },
        {
          id: "big-o",
          title: "大 O 记号",
          html: "<p>大 O 表示算法运行时间的渐进上界。如果存在正常数 c 和 n₀，使得当 n ≥ n₀ 时 <strong>T(n) ≤ c · f(n)</strong>，我们就记作 T(n) = O(f(n))。</p><table class=\"article-table\"><thead><tr><th>复杂度</th><th>典型场景</th><th>数据量翻倍时</th></tr></thead><tbody><tr><td>O(1)</td><td>数组随机访问</td><td>不变</td></tr><tr><td>O(log n)</td><td>二分查找</td><td>只多一步</td></tr><tr><td>O(n)</td><td>线性遍历</td><td>工作量翻倍</td></tr><tr><td>O(n log n)</td><td>归并排序</td><td>约两倍多一点</td></tr><tr><td>O(n²)</td><td>双重循环</td><td>工作量约四倍</td></tr></tbody></table><h3>常见误区</h3><ul><li>只看到一层循环就认为复杂度是 O(n)，还要分析循环变量如何变化。</li><li>将大 O 与精确运行时间混为一谈，常数项在实际工程中同样重要。</li><li>忽略空间复杂度，优秀的算法往往在时间与空间之间做取舍。</li></ul>"
        },
        {
          id: "analysis",
          title: "如何快速分析代码",
          html: "<p>分析时可以先找循环、递归和数据结构操作，再观察它们之间是顺序、并列还是嵌套关系。</p><div class=\"article-code\" data-code=\"function containsDuplicate(nums) {\n  const seen = new Set();\n\n  for (const num of nums) {\n    if (seen.has(num)) return true;\n    seen.add(num);\n  }\n\n  return false;\n}\"><div class=\"article-code-head\"><span>duplicate.js</span><button type=\"button\">复制代码</button></div><pre><code><span class=\"kw\">function</span> <span class=\"fn\">containsDuplicate</span>(nums) {\n  <span class=\"kw\">const</span> seen = <span class=\"kw\">new</span> Set();\n\n  <span class=\"kw\">for</span> (<span class=\"kw\">const</span> num <span class=\"kw\">of</span> nums) {\n    <span class=\"kw\">if</span> (seen.has(num)) <span class=\"kw\">return</span> <span class=\"kw\">true</span>;\n    seen.add(num);\n  }\n\n  <span class=\"kw\">return</span> <span class=\"kw\">false</span>;\n}</code></pre></div><p>这段代码只遍历数组一次，集合查找和插入平均为 O(1)，因此时间复杂度是 <strong>O(n)</strong>，空间复杂度也是 O(n)。如果允许修改原数组，排序后相邻比较可把空间降到 O(1)，但时间会变为 O(n log n)。</p>"
        },
        {
          id: "amortized",
          title: "均摊与最坏情况",
          html: "<p>动态数组扩容时，单次追加可能复制全部元素，最坏是 O(n)。但扩容不会每次发生，把一系列操作放到一起计算，单次追加的均摊复杂度仍然是 <strong>O(1)</strong>。</p><p>这提醒我们：最坏情况适合描述风险边界，均摊分析适合描述长期使用成本。两者都重要，只是回答的问题不同。</p><blockquote class=\"article-callout\">复习时不要只背结论，试着用一个具体输入，把过程的每一步写出来。</blockquote>"
        }
      ],
      quiz: {
        question: "一个 for 循环内部执行二分查找，时间复杂度通常是多少？",
        answer: "循环执行 n 次，每次二分查找 O(log n)，因此总体为 O(n log n)。"
      }
    },
    {
      id: "red-black-tree",
      courseId: "algorithms",
      chapter: "第 05 章",
      title: "红黑树：在规则中保持平衡",
      summary: "用五条性质理解红黑树如何约束树高，以及插入与删除操作背后的旋转和重新着色。",
      date: "12 月 04 日",
      readTime: "12 分钟",
      progress: 34,
      tags: ["树", "平衡", "红黑树"],
      goals: ["记住红黑树的五条性质", "理解旋转如何改变局部结构", "从颜色约束推导树高上界"],
      sections: [
        {
          id: "rb-purpose",
          title: "红黑树解决什么问题",
          html: "<p>普通二叉搜索树在有序数据插入时可能退化成链表。红黑树通过给节点着色并约束颜色关系，把树高维持在 <strong>O(log n)</strong>，从而保证查找、插入和删除的对数级性能。</p><p>它不像 AVL 树那样追求严格平衡，因此插入与删除时需要的旋转通常更少，适合频繁修改的场景。</p>"
        },
        {
          id: "rb-rules",
          title: "五条颜色规则",
          html: "<ol><li>每个节点不是红色就是黑色。</li><li>根节点是黑色。</li><li>所有叶子节点 NIL 是黑色。</li><li>红色节点的两个子节点必须是黑色。</li><li>从任意节点到其每个叶子的路径，包含相同数量的黑色节点。</li></ol><div class=\"article-callout\">前三条是基础约定，真正提供平衡能力的是后两条：不允许连续红节点，并限制黑高一致。</div>"
        },
        {
          id: "rb-height",
          title: "为什么树高是 O(log n)",
          html: "<p>设从根到叶子的黑节点数量为 bh。由性质五，所有路径黑高相同；由性质四，红色节点不能连续出现，所以任意路径的节点数最多是黑节点数的两倍。</p><p>同时，一棵黑高为 bh 的红黑树至少包含 2<sup>bh</sup> − 1 个内部节点。结合两者，可以得到树高 h ≤ 2 log₂(n + 1)，因此查找成本始终是对数级。</p>"
        },
        {
          id: "rb-operations",
          title: "旋转与修复",
          html: "<p>插入节点后，可能破坏“红节点不能有红孩子”的规则。修复从新节点向上检查，根据叔叔节点的颜色选择重新着色或旋转。</p><ul><li><strong>叔叔为红：</strong>父节点和叔叔变黑，祖父变红，问题上移两层。</li><li><strong>叔叔为黑：</strong>通过一次或两次旋转，把结构整理成可着色的形态。</li></ul><p>旋转只改变局部指针，不破坏搜索树的中序顺序。所有修复最多沿树高进行，因此插入和删除仍是 O(log n)。</p>"
        }
      ],
      quiz: {
        question: "红黑树为什么要禁止红色节点拥有红色子节点？",
        answer: "该规则限制连续红节点的数量，使最长路径不超过最短路径的两倍，从而把树高约束在 O(log n)。"
      }
    },
    {
      id: "graph-search",
      courseId: "algorithms",
      chapter: "第 08 章",
      title: "图与搜索：从关系中发现路径",
      summary: "把现实关系抽象成图，比较 BFS 与 DFS 的遍历顺序、应用场景和复杂度。",
      date: "12 月 02 日",
      readTime: "9 分钟",
      progress: 14,
      tags: ["图", "BFS", "DFS"],
      goals: ["掌握邻接矩阵与邻接表", "区分 BFS 与 DFS 的搜索策略", "使用访问标记避免重复遍历"],
      sections: [
        {
          id: "graph-model",
          title: "图是一种关系模型",
          html: "<p>图由顶点和边组成。道路网络、社交关系、课程依赖都可以抽象为图。对有 V 个顶点、E 条边的图，邻接表空间通常是 <strong>O(V + E)</strong>，适合稀疏图；邻接矩阵空间是 O(V²)，适合稠密图和快速判断连通性。</p>"
        },
        {
          id: "bfs",
          title: "广度优先搜索",
          html: "<p>BFS 使用队列，按距离由近及远访问节点。无权图中第一次到达某个节点时，得到的就是最短路径。</p><div class=\"article-code\" data-code=\"function bfs(graph, start) {\n  const queue = [start];\n  const visited = new Set([start]);\n\n  while (queue.length) {\n    const node = queue.shift();\n    for (const next of graph[node]) {\n      if (!visited.has(next)) {\n        visited.add(next);\n        queue.push(next);\n      }\n    }\n  }\n}\"><div class=\"article-code-head\"><span>bfs.js</span><button type=\"button\">复制代码</button></div><pre><code><span class=\"kw\">function</span> <span class=\"fn\">bfs</span>(graph, start) {\n  <span class=\"kw\">const</span> queue = [start];\n  <span class=\"kw\">const</span> visited = <span class=\"kw\">new</span> Set([start]);\n\n  <span class=\"kw\">while</span> (queue.length) {\n    <span class=\"kw\">const</span> node = queue.shift();\n    <span class=\"kw\">for</span> (<span class=\"kw\">const</span> next <span class=\"kw\">of</span> graph[node]) {\n      <span class=\"kw\">if</span> (!visited.has(next)) {\n        visited.add(next);\n        queue.push(next);\n      }\n    }\n  }\n}</code></pre></div>"
        },
        {
          id: "dfs",
          title: "深度优先搜索",
          html: "<p>DFS 使用栈或递归，沿一条路径尽可能深入，再回溯。它适合检测环、拓扑排序和枚举连通块。递归实现需要关注栈深度，在极深的图上可能溢出。</p><p>两种搜索都访问每个顶点和每条边至多常数次，时间复杂度均为 O(V + E)。</p>"
        }
      ],
      quiz: {
        question: "在无权图中寻找最短路径，优先选择哪种搜索？",
        answer: "BFS。它按层遍历，节点第一次被访问时对应的路径边数最少。"
      }
    },
    {
      id: "dynamic-programming",
      courseId: "algorithms",
      chapter: "第 10 章",
      title: "动态规划：记住走过的路",
      summary: "从重复子问题与最优子结构出发，用状态、转移和边界三步搭建动态规划解法。",
      date: "11 月 28 日",
      readTime: "11 分钟",
      progress: 0,
      tags: ["动态规划", "状态", "递推"],
      goals: ["识别重叠子问题", "写出状态定义与转移方程", "正确处理初始化与遍历顺序"],
      sections: [
        {
          id: "dp-core",
          title: "动态规划的两个前提",
          html: "<p>只有当问题同时具有<strong>重叠子问题</strong>和<strong>最优子结构</strong>时，动态规划才有意义。为了避免重复计算，我们保存子问题的答案，这称为记忆化。</p>"
        },
        {
          id: "dp-steps",
          title: "解题的三步框架",
          html: "<ol><li><strong>定义状态：</strong>dp[i] 具体表示什么？必须无歧义。</li><li><strong>寻找转移：</strong>大规模问题如何由更小规模的问题得到？</li><li><strong>确定边界：</strong>最小规模的问题答案是什么？</li></ol><p>以爬楼梯为例，令 dp[i] 表示到达第 i 级台阶的方法数，则 dp[i] = dp[i−1] + dp[i−2]，边界为 dp[0] = 1、dp[1] = 1。</p><div class=\"article-callout\">写得清状态，就解决了动态规划的一半。不要先急着写循环。</div>"
        },
        {
          id: "dp-space",
          title: "从二维到一维",
          html: "<p>很多线性 DP 当前状态只依赖前几个状态，可以使用滚动变量降低空间复杂度。例如斐波那契数列只需要保存前两个答案，把 O(n) 空间降为 O(1)。</p><p>但优化空间前要先确认依赖方向，确保被覆盖的值不会在后面继续使用。</p>"
        }
      ],
      quiz: {
        question: "动态规划与普通分治最关键的共同点和区别是什么？",
        answer: "都拆分问题；但动态规划的子问题会重复，因此需要保存结果，而普通分治通常不需要。"
      }
    },
    {
      id: "cache",
      courseId: "systems",
      chapter: "第 06 章",
      title: "缓存：让常用数据离 CPU 更近",
      summary: "梳理存储层次、局部性原理与缓存映射方式，理解命中率为何决定程序性能。",
      date: "12 月 03 日",
      readTime: "10 分钟",
      progress: 52,
      tags: ["缓存", "局部性", "存储层次"],
      goals: ["理解时间局部性与空间局部性", "比较直接映射、全相联与组相联", "分析缓存命中与缺失的主要来源"],
      sections: [
        {
          id: "memory-hierarchy",
          title: "存储器的速度阶梯",
          html: "<p>CPU 寄存器、L1/L2/L3 缓存、主存和磁盘共同组成存储层次。越靠近 CPU 的存储越快、越小、越贵；每一层缓存下一层中被频繁访问的数据。</p><table class=\"article-table\"><thead><tr><th>层级</th><th>典型延迟</th><th>容量</th></tr></thead><tbody><tr><td>L1 Cache</td><td>约 1 ns</td><td>KB 级</td></tr><tr><td>主存</td><td>约 100 ns</td><td>GB 级</td></tr><tr><td>SSD</td><td>约 0.1 ms</td><td>TB 级</td></tr></tbody></table>"
        },
        {
          id: "locality",
          title: "局部性原理",
          html: "<p><strong>时间局部性</strong>指刚访问过的数据很可能再次访问；<strong>空间局部性</strong>指相邻地址很可能紧接着被访问。按行遍历二维数组通常比按列遍历更缓存友好，因为内存按块加载。</p>"
        },
        {
          id: "mapping",
          title: "缓存映射与替换",
          html: "<p>直接映射实现简单但容易冲突；全相联灵活但比较成本高；组相联在二者之间取得平衡。缓存满时，替换策略决定谁被淘汰，LRU、FIFO 和随机替换各有适用场景。</p><p>平均访问时间可写成：命中时间 + 缺失率 × 缺失代价。优化程序时，提高命中率往往比减少一次指令更有效。</p>"
        }
      ],
      quiz: {
        question: "为什么顺序遍历数组通常比随机跳转访问更快？",
        answer: "顺序访问充分利用空间局部性，缓存行被加载后其中的相邻数据可被连续使用，减少缺失次数。"
      }
    },
    {
      id: "virtual-memory",
      courseId: "systems",
      chapter: "第 08 章",
      title: "虚拟内存：给进程一张独立地图",
      summary: "通过页表与地址转换，理解隔离、内存扩展和按需加载为何能同时成立。",
      date: "11 月 30 日",
      readTime: "9 分钟",
      progress: 0,
      tags: ["虚拟内存", "页表", "地址转换"],
      goals: ["理解虚拟地址到物理地址的转换", "解释页表项中的有效位与权限位", "认识 TLB 的作用"],
      sections: [
        {
          id: "vm-idea",
          title: "虚拟地址带来的抽象",
          html: "<p>每个进程都以为自己独占一整片连续内存。操作系统和硬件把虚拟地址翻译为物理地址，从而实现进程隔离，并允许数据被放在不连续的物理页中。</p>"
        },
        {
          id: "page-table",
          title: "分页与页表",
          html: "<p>虚拟地址分为虚拟页号和页内偏移。页表把虚拟页号映射到物理页帧。有效位表示页面是否在内存，权限位控制读写与执行，脏位帮助决定是否需要写回磁盘。</p><p>多级页表只为实际使用的地址区域分配表项，节省空间。地址转换由 MMU 完成。</p>"
        },
        {
          id: "tlb",
          title: "TLB：地址转换的缓存",
          html: "<p>页表可能位于内存，每次访问都查表代价很高。TLB 缓存最近使用的页表项，命中时几乎不需要额外访问内存。</p><div class=\"article-callout\">TLB 未命中不一定意味着缺页；缺页还要求页面当前不在物理内存中。</div>"
        }
      ],
      quiz: {
        question: "TLB 未命中是否等于缺页？",
        answer: "不等于。TLB 未命中只是缓存中没有页表项，仍可能通过查页表找到已加载的页面。"
      }
    },
    {
      id: "process-thread",
      courseId: "systems",
      chapter: "第 04 章",
      title: "进程与线程：边界在哪里",
      summary: "从资源与执行流两个视角理解进程和线程，并掌握上下文切换的基本代价。",
      date: "11 月 24 日",
      readTime: "7 分钟",
      progress: 100,
      tags: ["进程", "线程", "上下文切换"],
      goals: ["区分进程与线程的地址空间", "理解线程共享与独立的数据", "认识上下文切换成本"],
      sections: [
        {
          id: "process",
          title: "进程：资源分配的边界",
          html: "<p>进程是操作系统进行资源分配的基本单位，拥有独立的虚拟地址空间、文件描述符表和进程控制块。一个进程崩溃通常不会直接影响另一个进程。</p>"
        },
        {
          id: "thread",
          title: "线程：更轻的执行单元",
          html: "<p>同一进程内的线程共享代码、堆和全局变量，但拥有独立的栈、寄存器和程序计数器。线程切换比进程切换更轻，因为通常不需要切换页表。</p><ul><li>共享带来通信方便，也带来数据竞争。</li><li>栈独立保证每个线程拥有自己的函数调用状态。</li><li>线程数过多会增加调度与内存开销。</li></ul>"
        }
      ],
      quiz: {
        question: "同一进程的线程共享哪些资源？",
        answer: "共享虚拟地址空间、代码段、堆、全局变量和打开的文件等；各自拥有栈、寄存器和程序计数器。"
      }
    },
    {
      id: "normalization",
      courseId: "database",
      chapter: "第 03 章",
      title: "数据库范式：减少冗余的艺术",
      summary: "用函数依赖解释 1NF、2NF、3NF，学会判断冗余从何而来以及何时适度反范式。",
      date: "12 月 01 日",
      readTime: "9 分钟",
      progress: 26,
      tags: ["范式", "函数依赖", "冗余"],
      goals: ["理解函数依赖", "识别部分依赖与传递依赖", "权衡规范化与查询性能"],
      sections: [
        {
          id: "dependency",
          title: "从函数依赖开始",
          html: "<p>如果知道属性 A，就能唯一确定属性 B，记为 A → B。例如学号 → 姓名、课程号 → 课程名。函数依赖描述了数据之间的约束，也是判断范式的依据。</p>"
        },
        {
          id: "normal-forms",
          title: "三种常见范式",
          html: "<table class=\"article-table\"><thead><tr><th>范式</th><th>核心要求</th><th>消除的问题</th></tr></thead><tbody><tr><td>1NF</td><td>字段值原子</td><td>重复组、单元格内列表</td></tr><tr><td>2NF</td><td>非主属性完全依赖候选键</td><td>部分依赖</td></tr><tr><td>3NF</td><td>非主属性不传递依赖候选键</td><td>传递依赖</td></tr></tbody></table><p>规范化通过拆分表减少插入、更新和删除异常，但表越多，查询连接成本可能越高。</p>"
        },
        {
          id: "denormalize",
          title: "反范式不是倒退",
          html: "<p>分析型系统或高频只读页面有时会刻意保留冗余字段，以换取更少的连接和更快的读取。关键在于明确冗余数据由谁负责保持同步。</p><div class=\"article-callout\">范式帮助设计基线，查询模式决定最终的工程取舍。</div>"
        }
      ],
      quiz: {
        question: "表中存在“学号，课程号 → 成绩”，而“学号 → 姓名”，这通常违反哪一范式？",
        answer: "姓名只依赖复合候选键的一部分学号，存在部分依赖，通常违反第二范式。"
      }
    },
    {
      id: "transactions",
      courseId: "database",
      chapter: "第 06 章",
      title: "事务与隔离：并发中的确定性",
      summary: "用 ACID 与隔离级别理解并发事务可能出现的异常，以及数据库如何做权衡。",
      date: "11 月 26 日",
      readTime: "10 分钟",
      progress: 0,
      tags: ["事务", "ACID", "隔离级别"],
      goals: ["理解 ACID 四个性质", "区分脏读、不可重复读和幻读", "了解不同隔离级别的取舍"],
      sections: [
        {
          id: "acid",
          title: "ACID 是事务的承诺",
          html: "<p><strong>原子性</strong>保证操作要么全部完成，要么全部撤销；<strong>一致性</strong>保证约束在事务前后成立；<strong>隔离性</strong>控制并发事务的相互可见性；<strong>持久性</strong>保证提交后的数据不会因故障丢失。</p>"
        },
        {
          id: "isolation",
          title: "隔离级别与并发异常",
          html: "<ul><li><strong>脏读：</strong>读到其他事务尚未提交的数据。</li><li><strong>不可重复读：</strong>同一事务内两次读取同一行，结果发生变化。</li><li><strong>幻读：</strong>同一范围查询两次，出现新的行。</li></ul><p>隔离越强，并发异常越少，但锁等待和版本维护成本越高。实际系统常用快照隔离和 MVCC 在读写之间取得平衡。</p>"
        }
      ],
      quiz: {
        question: "可重复读主要解决哪类并发异常？",
        answer: "主要保证同一事务多次读取同一行数据时结果一致，避免不可重复读。"
      }
    },
    {
      id: "indexes",
      courseId: "database",
      chapter: "第 08 章",
      title: "B+ 树索引：让查找少走几步",
      summary: "理解 B+ 树的结构优势、聚簇索引与回表，以及联合索引的最左前缀原则。",
      date: "11 月 20 日",
      readTime: "11 分钟",
      progress: 83,
      tags: ["索引", "B+树", "查询优化"],
      goals: ["理解 B+ 树适合磁盘索引的原因", "区分聚簇索引与二级索引", "应用联合索引最左前缀原则"],
      sections: [
        {
          id: "btree",
          title: "为什么是 B+ 树",
          html: "<p>数据库索引保存在磁盘页中。B+ 树的分支因子高、树高低，一次查找只需少量页读取；所有数据指针集中在叶子节点，并通过链表相连，范围查询非常高效。</p>"
        },
        {
          id: "cluster-index",
          title: "聚簇索引与回表",
          html: "<p>聚簇索引的叶子节点直接保存整行数据；二级索引的叶子节点保存主键。通过二级索引找到主键后，再回到聚簇索引取整行，这一步叫回表。</p><p>如果查询需要的字段都包含在二级索引中，就可以直接从索引返回，称为覆盖索引。</p>"
        },
        {
          id: "left-prefix",
          title: "最左前缀原则",
          html: "<p>联合索引 (a, b, c) 可以支持按 a、a+b、a+b+c 的查询，但通常无法直接利用只含 b 或 c 的条件。索引列顺序应结合选择性与真实查询模式设计。</p><div class=\"article-callout\">索引不是越多越好。每个索引都会增加写入成本和存储占用。</div>"
        }
      ],
      quiz: {
        question: "联合索引 (a, b, c) 能否直接支持只按 b 查询？",
        answer: "通常不能有效利用该联合索引，因为不满足最左前缀原则。"
      }
    },
    {
      id: "tcp",
      courseId: "networks",
      chapter: "第 04 章",
      title: "TCP 三次握手：确认彼此可达",
      summary: "从序列号、确认号与状态变化理解三次握手，并解释为什么不是两次。",
      date: "11 月 29 日",
      readTime: "8 分钟",
      progress: 38,
      tags: ["TCP", "握手", "可靠传输"],
      goals: ["记住三次握手的次序", "理解序列号与确认号", "解释两次握手无法确认的能力"],
      sections: [
        {
          id: "handshake",
          title: "三次连接过程",
          html: "<ol><li>客户端发送 SYN，携带初始序列号 seq=x。</li><li>服务端回复 SYN+ACK，确认 x+1，并携带自己的 seq=y。</li><li>客户端回复 ACK，确认 y+1。</li></ol><p>握手同时交换双方初始序列号，为后续可靠传输、去重和流量控制建立基础。</p>"
        },
        {
          id: "why-three",
          title: "为什么需要三次",
          html: "<p>两次握手可以确认客户端到服务端、服务端到客户端两条方向都可达。但第三次确认能让服务端确认：客户端已经收到服务端的初始序列号。它还能避免历史重复 SYN 包造成错误连接。</p><div class=\"article-callout\">握手不是单纯打招呼，而是在同步状态与序列号。</div>"
        }
      ],
      quiz: {
        question: "TCP 三次握手的第三次 ACK 主要确认了什么？",
        answer: "确认客户端已收到服务端的 SYN 与初始序列号，并完成双方序列号同步。"
      }
    },
    {
      id: "http-cache",
      courseId: "networks",
      chapter: "第 07 章",
      title: "HTTP 缓存：更快地抵达用户",
      summary: "比较强缓存与协商缓存，掌握 Cache-Control、ETag 和 304 响应的工作方式。",
      date: "11 月 18 日",
      readTime: "9 分钟",
      progress: 0,
      tags: ["HTTP", "缓存", "性能"],
      goals: ["区分强缓存与协商缓存", "理解 Cache-Control 的常用指令", "掌握 ETag 与 304 的交互"],
      sections: [
        {
          id: "cache-types",
          title: "强缓存与协商缓存",
          html: "<p>强缓存命中时，浏览器直接使用本地副本，不发送请求。<code>Cache-Control: max-age</code> 是常见的强缓存策略。协商缓存则会向服务器验证资源是否变化，未变化时返回 304，仍然不传输响应体。</p>"
        },
        {
          id: "etag",
          title: "ETag 与 Last-Modified",
          html: "<p>服务器可以为资源生成 ETag，浏览器下次请求时通过 <code>If-None-Match</code> 携带它。若 ETag 仍然匹配，服务器返回 304。Last-Modified 精度通常只到秒，ETag 更适合精确判断内容版本。</p><ul><li>静态资源适合较长强缓存，并给文件名加内容哈希。</li><li>HTML 通常使用 no-cache 并配合协商缓存。</li><li>敏感内容应明确 private 与禁止存储策略。</li></ul>"
        }
      ],
      quiz: {
        question: "协商缓存验证成功时，服务器通常返回什么状态码？",
        answer: "304 Not Modified，表示资源未变化，浏览器继续使用本地副本。"
      }
    }
  ],
  reviewCards: [
    {
      noteId: "complexity",
      question: "什么是时间复杂度？",
      answer: "描述算法工作量随输入规模增长的趋势，而不是某台机器上的具体耗时。",
      note: "大 O 关注渐进上界。分析时先找循环、递归和数据结构操作，再判断它们的组合关系。"
    },
    {
      noteId: "red-black-tree",
      question: "红黑树通过什么保持平衡？",
      answer: "用红黑着色规则限制最长路径与最短路径的比例，使树高保持在 O(log n)。",
      note: "红节点不能有红孩子，且任意节点到所有叶子路径的黑节点数量相同。"
    },
    {
      noteId: "graph-search",
      question: "BFS 和 DFS 的核心区别是什么？",
      answer: "BFS 借助队列按层扩展，DFS 借助栈或递归沿路径深入。",
      note: "无权图求最短路径优先使用 BFS；枚举连通块和检测环常使用 DFS。"
    },
    {
      noteId: "dynamic-programming",
      question: "动态规划解题的三步框架是什么？",
      answer: "定义状态、写出转移、确定边界。",
      note: "同时具备重叠子问题和最优子结构，状态保存才能避免重复计算。"
    },
    {
      noteId: "cache",
      question: "时间局部性与空间局部性分别是什么？",
      answer: "最近访问过的数据很可能再次被访问；相邻地址的数据很可能马上被访问。",
      note: "顺序遍历数组比随机跳转更快，正是因为每个缓存行中的数据会被连续使用。"
    },
    {
      noteId: "transactions",
      question: "ACID 分别代表什么？",
      answer: "原子性、一致性、隔离性和持久性。",
      note: "隔离性控制并发事务的可见性，越强的隔离通常意味着更高的并发成本。"
    }
  ]
};
