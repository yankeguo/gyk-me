/**
 * The `software-as-demo` post, Chinese and English.
 *
 * An argument about the barbell collapse of software under AI: general-purpose
 * configurable products (forums, issue trackers, commercial ERPs, and today's
 * general agent platforms) exit as products and survive mostly as reference
 * demos. Because AI can modify, test, and deploy bespoke code in minutes,
 * behavioral configuration evaporates into code edits, leaving only secrets in
 * config files—and leaving only foundational libraries and fully bespoke builds
 * standing. The two bodies carry the same argument, not the same sentences.
 */

import { createElement } from "react";

import { definePost } from "./posts";

/**
 * Built with `createElement` so a formatter cannot insert a whitespace text
 * node between `pre` and `code`. In JSX that node is a blank first line.
 */
function CodeBlock({ children }: { children: string }) {
  return createElement("pre", null, createElement("code", null, children));
}

function SoftwareAsDemoZh() {
  return (
    <>
      <p>
        想象几年之后，你接手一家公司的内部系统——里面同时管着工单、库存、财务审批，外加一个团队讨论区。交接前，你习惯性地深吸一口气，点开服务器上的配置目录，准备迎接上一任留下来的某份「祖传天书」。
      </p>
      <p>结果文件打开，里面只有四行：</p>
      <CodeBlock>{`DATABASE_URL="postgres://..."
OAUTH_CLIENT_SECRET="..."
PAYMENT_API_KEY="..."
SESSION_SIGNING_KEY="..."`}</CodeBlock>
      <p>
        没有两千行的 YAML，没有插件注册表，没有工作流 DSL，也没有任何一句{" "}
        <code>enable_legacy_approval_v2: false</code>
        。你想改一条审批规则、砍掉一整个没人点开的统计报表、给讨论区加一个古怪的可见性约束，不再需要去翻五百页管理员手册找对应的开关，而是直接对
        AI
        说一句。几分钟后，它改完源码、跑通测试、打包发版，线上系统已经换成了你要的样子。
      </p>
      <p>
        这是我洗澡时突然想通的一件事：
        <strong>
          今天软件行业最繁荣、利润也最丰厚的那一大块中间地带，正在失去存在的理由。
        </strong>
      </p>
      <p>
        从开源论坛、项目管理软件，到动辄百万的商用
        ERP，再到眼下几乎所有软件公司一窝蜂扎堆的「通用 Agent
        平台」——它们大概率会在历史舞台上退场。更准确地说，它们写下的庞大代码库不会凭空作废，而是会集体降格：
        <strong>它们将不再是被部署运行的产品，而是沦为 AI 手里的 Demo。</strong>
      </p>
      <p>
        未来的软件开发行业，可能只剩下两样东西：底层的<strong>基础库</strong>
        ，与顶层的<strong>完全定制化产品</strong>。
      </p>

      <h2>通用软件从来不是欲望，而是妥协</h2>
      <p>
        先承认一个平时被商业话术盖过去的事实：
        <strong>从来没有任何一个用户，打心底里想要「通用软件」。</strong>
      </p>
      <p>
        没有哪家三十人的研发团队天生喜欢把自己的协作习惯塞进 Jira
        的字段里，也没有哪家制造业工厂真心热爱 SAP
        里那几万张参数表。真实世界里的组织各不相同——审批链条不同、权限边界不同、结算口径不同、连对「一条任务什么时候算完成」的理解都不一样。
      </p>
      <p>
        人们之所以心甘情愿买单，是因为在过去的几十年里，
        <strong>写代码太贵、太慢了</strong>。
      </p>
      <p>
        从零开发并长期维护一套贴合自己业务的软件，需要养一支工程师团队，承受漫长的交付周期和未知的工程风险。通用软件厂商正是靠这笔账活下来的：他们把一套功能写得很全、很重，然后通过「运行时可配置性」把研发成本摊薄到一万个客户头上——用插件系统、权限矩阵、自定义字段、模板引擎和无止境的开关，在运行期假装自己是一万套不同的软件。
      </p>
      <p>
        看看 GitLab 的 <code>gitlab.rb.template</code>{" "}
        就知道这种妥协长什么样：一份配置模板动辄三千行左右，用一整套 Ruby DSL
        去粘合几十个内部服务与上百个特性开关。传统商用 ERP
        更甚，软件买回去只是开始，后面还要请实施顾问花几个月把你的公司「翻译」进软件预设的开关里。
      </p>
      <p>
        客户忍受着软件里 80% 永远用不上的功能，再花大价钱去配置剩下的
        20%，并不是因为通用软件更优雅，只是因为「自己写一套」贵十倍。
        <strong>通用软件的繁荣，本质上是软件交付成本高企的副产品。</strong>
      </p>

      <h2>当改代码只要几分钟，天书配置就死了</h2>
      <p>
        把「配置」这两个字剥开来看，它其实一直是一个很尴尬的发明：
        <strong>
          配置，是一门给改不起源码的人准备的、残缺受限的编程语言。
        </strong>
      </p>
      <p>
        代码里每一句 <code>if (config.enableFeatureX)</code>
        ，本质上都是在向缓慢的交付周期低头。因为不能随时改代码、不敢随便重新编译部署，软件作者才不得不在构建时把所有可能的分支全塞进二进制里，再甩给你一份天书般的长配置表，让你在运行期自己拨动开关。
      </p>
      <p>现在，把前提倒转过来。</p>
      <p>
        当 AI
        能够直接读懂你的代码库，在几分钟之内按你的口头要求改好业务逻辑、补上测试、完成构建并自动发版部署，整个「运行期配置」的底层经济账就彻底崩了：
      </p>
      <ul>
        <li>
          <strong>多余的功能会被直接剔除，而不是隐藏。</strong>
          在通用软件里，「不需要」往往意味着把菜单关掉、把开关设成{" "}
          <code>false</code>，但那堆代码和复杂度依然躺在内存和攻击面里。在 AI
          维护的定制软件里，不需要的功能根本不存在——没有多余的选项卡、没有用不上的兼容分支、没有为了「万一别的客户需要」而留下的抽象层。
        </li>
        <li>
          <strong>行为配置会整体退回代码里。</strong>
          想要「金额超过五万且跨部门时才触发总监审批，但周五下午除外」？在通用平台里，你要研究一套复杂的工作流编排器或规则引擎；在
          AI
          时代，这就是源码里清楚明了的几行判断，三分钟发版生效。拿掉了一层自造的
          DSL 解释器，系统反而更简单、更可预测。
        </li>
        <li>
          <strong>配置文件里，最终只剩下安全凭据。</strong>
          把行为开关、UI
          布局、字段定义和插件清单全部还给源码之后，还有什么是无论如何不能写进代码库、必须留在外部配置里的？只剩安全凭据——数据库连接串、API
          密钥、OAuth Secret、TLS
          证书和签名私钥。因为它们代表的不是「程序该怎么跑」，而是「我是谁、我被允许访问什么」。
        </li>
      </ul>
      <p>
        换句话说，过去那种长达数千行、改错一个缩进就能让服务启动失败的天书式配置文件，并不是软件工程的自然规律，它只是「代码修改太慢」时代的遗迹。
      </p>

      <h2>从「产品」降格为「Demo」</h2>
      <p>
        这并不意味着过去几十年积累的通用软件代码一文不值。相反，它们会迎来一个非常体面、也非常残酷的新归宿：
        <strong>沦为 Demo。</strong>
      </p>
      <p>
        看看软件行业里最典型的几类通用服务，就能感受到这种降格正在从哪里开始：
      </p>
      <ul>
        <li>
          <strong>论坛与项目管理软件。</strong>
          这类系统的数据模型和交互边界早已高度透明——发帖、回帖、状态流转、看板、通知、权限。过去一个团队架设论坛或工单系统，要引入庞大的单体程序和几十个插件；未来，现有的知名开源项目更像是一份份高质量参考实现：AI
          看一眼它们怎么处理嵌套评论、怎么防并发冲突，就能在半小时内顺手给你写出一个零冗余、原生接进你们自己账号体系的定制版。
        </li>
        <li>
          <strong>商用 ERP 与重型企业 SaaS。</strong>
          过去 ERP
          厂商最大的护城河，是把进销存、总账、采购、人事这一整套「行业最佳实践」做成了开箱即用的巨无霸——从零重写太贵了。有意思的是，早期苗头已经出现，只是常被外界误读。2024
          年 Klarna 宣布停用 Salesforce 和 Workday
          时，舆论一度以为他们「用大模型直接替代了数据库」；后来 Klarna
          自己出面澄清，他们做的并不是把客户数据塞进模型，而是把分散的数据收拢到
          Neo4j 等自建数据底座上，再用 Cursor 这类 AI
          编程工具快速搭出贴合自身流程的内部系统。这恰恰说明了未来的真实走向：
          <strong>
            AI
            消灭的不是数据结构，而是中间层厂商「把数据结构打包成昂贵通用产品」的垄断权。
          </strong>
        </li>
        <li>
          <strong>眼下最拥挤的「通用 Agent 平台」。</strong>
          这是当下最具有讽刺意味的一幕。就在 AI
          即将瓦解「通用可配置平台」根基的同一时刻，无数软件公司正一窝蜂冲进同一个赛道：造通用
          Agent 平台。拖拽式画布、通用记忆插件市场、多租户工作流配置台、比传统
          SaaS 更繁复的 JSON Schema……这几乎是在用 2015 年的 SaaS 剧本，去演一场
          2026 年的 AI 大戏。当你的用户随时可以让一个 Coding Agent
          在几分钟内按真实需求写好、改好并上线一个专属智能体服务时，为什么还要忍受一个臃肿不堪的通用平台画布？这些今天被寄予厚望的通用
          Agent 平台，很可能跑完这一轮融资周期，就会迅速沦为别人写专属 Agent
          时的参考 Demo。
        </li>
      </ul>
      <p>
        「沦为 Demo」不是贬义。一个优秀的 Demo
        依然有极高的参考价值：它替后来者踩过坑，演示了某种业务领域最合理的边界划分与异常处理。只是它的商业形态变了——从「按人头收费、需要你花半年实施的生产系统」，变成了「人类浏览灵感、AI
        读取范式的活体蓝图」。
      </p>

      <h2>两极世界：基础库与孤品</h2>
      <p>
        当庞大的中间层蒸发成 Demo
        之后，软件产业会沿着一条清晰的杠铃结构重新收拢：一头是极度通用、极度沉稳的
        <strong>基础库</strong>，另一头是极度贴身、绝不将就的
        <strong>完全定制化产品</strong>。
      </p>
      <p>
        为什么基础库不但不会消失，反而会变得更值钱？因为有些东西，
        <strong>不随公司而变化，而且容不得半点即兴发挥。</strong>
      </p>
      <p>
        存储引擎的 ACID 事务、TLS
        握手与密码学实现、网络协议栈、沙箱与容器隔离、UI
        基础组件、高精度账务与结算内核、各家模型的统一调用协议——这些领域拼的是十几年打磨出来的正确性、性能边界与极端情况下的稳定性。你绝对不希望
        AI 每周二下午临时起意，帮你从零手写一个 B+
        树索引或一套加密协议。越是上层可以快速定制重来，底层的地基就越必须像岩石一样牢不可破。
      </p>
      <p>
        而在这块岩石之上，就不再需要「大差不差」的半成品套装了。每一家公司、每一个团队甚至每一个人拿到的软件，都是一件贴身剪裁的
        <strong>孤品</strong>
        ：它只包含你真正要用的页面、字段和规则，用最少的依赖直接站在基础库之上。
      </p>
      <p>
        过去，只有科技巨头才养得起团队，把内部工具做成完全契合自己的孤品；中小企业只能去买通用
        SaaS，再削足适履地调整自己的工作流。AI
        把定制的边际成本打下来之后，「完全定制」不再是奢侈品，而是软件的默认出厂形态。
      </p>

      <h2>真正卡住这件事的，不是写代码的速度</h2>
      <p>
        把话说得太满容易变成技术浪漫主义。这种两极坍缩不会明天一觉睡醒就自动完成，真正决定它走多快的，有三道实打实的工程门槛：
      </p>
      <p>
        <strong>瓶颈不在生成，而在验证。</strong>
        AI 能在三分钟内改完一套定制 ERP
        的分账逻辑并发版上线，也能在三分钟内把税务计算改错、把权限漏洞推到公网。如果没有足够硬的类型约束、自动化回归测试、沙箱预演和可回滚机制，「几分钟改代码发版」只会变成「几分钟制造一次线上事故」。速度的前提，是每次改动都能被机器自己验证。
      </p>
      <p>
        <strong>代码可以重写，数据不能重来。</strong>
        程序逻辑是轻的，可以随时推翻重构；但生产数据库里躺着过去五年的订单、凭证、对话记录与审计日志，它们是极其沉重的。表结构怎么平滑迁移、历史数据怎么保持兼容、合规审计怎么留痕，不会因为
        AI
        会写代码就自动消失。这也会反过来让底层的数据模型与存储底座变得更加关键。
      </p>
      <p>
        <strong>人常常在看见默认方案之前，并不知道自己想要什么。</strong>
        我之前在讨论「品味」时提过：很多人需要现成的默认配置，是因为在真正上手之前，自己根本答不上来流程该怎么定。通用软件在历史上一直兼任着「老师」的角色——它把别人验证过的一套工作方式摆在你面前。未来的
        Demo
        依然要承担这个起点：先给你一个能跑的起点，但一旦你跑起来、有了自己的判断，AI
        就立刻把你从那套通用模具里解放出来，而不是把你永远锁死在里面。
      </p>

      <h2>把杠杆卸下来</h2>
      <p>
        过去三十年，软件工程师把一半的精力花在造各种各样的旋钮上，好让同一台机器能假装适配所有人；又把另一半精力花在写厚厚的说明书上，教用户这三百个旋钮到底该怎么拧。
      </p>
      <p>
        当 AI
        把「修改并重造这台机器」的时间压到几分钟之内，旋钮就失去了意义。中间层那些喧嚣一时的通用软件会体面退场，把代码留在货架上当成
        Demo；真正留在服务器上的，只剩下脚下坚硬如铁的基础库、身上严丝合缝的定制代码，和那个终于变得只有几行长的配置文件——里面安静地躺着你唯一的秘密，几把密钥。
      </p>
    </>
  );
}

function SoftwareAsDemoEn() {
  return (
    <>
      <p>
        Imagine inheriting a company's internal system a few years from now —
        one app handling issue tracking, inventory, finance approvals, and a
        team discussion board. Out of old habit, you take a breath and open the
        deployment directory, bracing yourself for whatever labyrinthine config
        file the last engineer left behind.
      </p>
      <p>Instead, you find four lines:</p>
      <CodeBlock>{`DATABASE_URL="postgres://..."
OAUTH_CLIENT_SECRET="..."
PAYMENT_API_KEY="..."
SESSION_SIGNING_KEY="..."`}</CodeBlock>
      <p>
        No two-thousand-line YAML file. No plugin registry, no workflow DSL, not
        even a single <code>enable_legacy_approval_v2: false</code>. When you
        want to tweak an approval rule, rip out an unused reporting tab, or add
        an idiosyncratic visibility constraint to the forum, you don't search a
        five-hundred-page admin manual for the right toggle. You tell the AI
        what changed. A few minutes later, it edits the source, runs the tests,
        builds a fresh artifact, and deploys the new release.
      </p>
      <p>
        This hit me in the shower recently:{" "}
        <strong>
          the most crowded, lucrative middle tier of the software industry is
          losing its reason to exist.
        </strong>
      </p>
      <p>
        Open-source forums, project trackers, multi-million-dollar commercial
        ERPs, and even the stampede of "general-purpose agent platforms" every
        company seems to be building right now — their days as products are
        numbered. More precisely, their vast codebases won't vanish; they will
        be demoted.{" "}
        <strong>
          Instead of software you deploy and configure, they will become demos
          for AI to read.
        </strong>
      </p>
      <p>
        What survives in software engineering may collapse to just two things:
        solid <strong>foundational libraries</strong> at the bottom, and{" "}
        <strong>fully bespoke products</strong> at the top.
      </p>

      <h2>General software was never a desire, only a truce</h2>
      <p>
        Start with an uncomfortable truth usually buried under enterprise
        marketing:{" "}
        <strong>
          nobody has ever actually wanted general-purpose software.
        </strong>
      </p>
      <p>
        No thirty-person engineering team wakes up wishing its habits matched
        Jira's schema, and no factory floor falls in love with tens of thousands
        of SAP configuration tables. Real organizations are stubbornly specific
        — different approval chains, different edge cases, different accounting
        quirks, even different definitions of when a task is "done."
      </p>
      <p>
        People bought generic software anyway for one simple reason:{" "}
        <strong>
          writing and changing code used to be slow and expensive.
        </strong>
      </p>
      <p>
        Building custom internal software meant hiring a team, waiting months,
        and owning every bug forever. General-purpose vendors built their
        empires on that math. They wrote one sprawling core and tried to
        amortize its cost across ten thousand customers through runtime
        generality — plugins, role matrices, custom fields, template engines,
        and endless flags that pretended one binary could be ten thousand
        different programs.
      </p>
      <p>
        Look at GitLab's <code>gitlab.rb.template</code> if you want a monument
        to that compromise: a configuration template running into thousands of
        lines of Ruby DSL just to wire and toggle one product's moving parts.
        Commercial ERPs push the absurdity even further, turning software
        procurement into multi-month consulting engagements whose main job is
        translating your business into someone else's switches.
      </p>
      <p>
        Customers put up with the 80% of features they never touched and paid
        dearly to configure the 20% they did — not because generic software was
        good, but because building their own cost ten times more.{" "}
        <strong>
          The golden age of general software was a byproduct of expensive
          implementation.
        </strong>
      </p>

      <h2>When code changes take minutes, scripture configs die</h2>
      <p>
        Strip away the mystique and look at what "configuration" really is:{" "}
        <strong>
          configuration is a crippled, second-rate programming language invented
          for people who cannot afford to edit the source code.
        </strong>
      </p>
      <p>
        Every <code>if (config.enableFeatureX)</code> inside a generic product
        is an apology for slow delivery. Because editing code, rebuilding, and
        shipping used to be heavy, authors packed every conceivable branch into
        one artifact at compile time and handed you an unreadable scroll of
        knobs to flip at runtime.
      </p>
      <p>Now flip the premise.</p>
      <p>
        When an AI agent can read your bespoke repo, adjust a rule, pass your
        test suite, build, and redeploy in a few minutes, the economics of
        runtime configurability snap:
      </p>
      <ul>
        <li>
          <strong>Unused features get deleted, not hidden.</strong> In generic
          software, "turning off" a module leaves the code, dependencies, UI
          complexity, and attack surface sitting right there behind a{" "}
          <code>false</code> flag. In bespoke software maintained by AI,
          features you don't use simply don't exist.
        </li>
        <li>
          <strong>Behavioral config collapses back into code.</strong> Need
          director sign-off only on cross-department purchases above fifty
          thousand dollars, except on Friday afternoons? On a generic platform,
          that means wrestling a visual workflow builder or a proprietary rule
          DSL. In bespoke code, it is five plain, readable lines that ship in
          three minutes. Removing the rule interpreter makes the system simpler,
          not harder.
        </li>
        <li>
          <strong>Only secrets remain in config.</strong> Once behavioral flags,
          layouts, custom fields, and plugin manifests return to source code,
          what is left that genuinely cannot live in the repository? Only
          security credentials: database URLs, API keys, OAuth secrets, TLS
          certificates, and signing keys. Secrets encode trust boundaries and
          identity, not program behavior.
        </li>
      </ul>
      <p>
        Those thousand-line YAML and Ruby config scriptures — where one
        misplaced indent breaks startup — are not a permanent law of computing.
        They are fossils from an era when changing code took too long.
      </p>

      <h2>Demoted from product to demo</h2>
      <p>
        None of this means the engineering poured into decades of generic
        software becomes worthless. It simply changes category:{" "}
        <strong>it becomes a demo.</strong>
      </p>
      <p>
        You can already see the shift across the three pillars of the
        general-software market:
      </p>
      <ul>
        <li>
          <strong>Forums and project trackers.</strong> Their domain models —
          threads, comments, states, boards, permissions, notifications — are
          completely mapped out. Instead of deploying a sprawling monolith and
          spending a week disabling half its plugins, a well-known open-source
          forum or tracker becomes a high-signal reference implementation. An AI
          reads how it handles nested threads or race conditions and builds a
          lean, custom tool wired straight into your own auth and chat in half
          an hour.
        </li>
        <li>
          <strong>Commercial ERPs and heavy enterprise SaaS.</strong> For
          decades, ERP vendors guarded a moat built on the sheer cost of coding
          ledgers, inventory, procurement, and HR workflows from scratch. Early
          cracks are often misread. When Klarna famously dropped Salesforce and
          Workday in 2024, headlines framed it as "replacing SaaS with a
          chatbot." Klarna later clarified what actually happened: they didn't
          use an LLM as a database. They consolidated fragmented data onto their
          own stack — including graph infrastructure like Neo4j — and used AI
          coding tools such as Cursor to rapidly build lean internal tools
          around it. That is the real template: AI does not replace data
          structures; it breaks the middle-tier vendor's monopoly on turning
          data structures into workflows.
        </li>
        <li>
          <strong>Today's rush of "general agent platforms."</strong> This is
          the sharpest irony of the current moment. At the exact point when AI
          is dissolving the case for configurable generic platforms, software
          companies are piling into one crowded race to build universal agent
          platforms — drag-and-drop canvases, plugin marketplaces, multi-tenant
          orchestration consoles, sprawling JSON schemas. It is the 2015 SaaS
          playbook re-enacted with 2026 vocabulary. If a coding agent can write,
          tailor, and deploy a clean single-purpose agent service in minutes,
          why squeeze your logic through a bloated visual canvas? Many of
          today's universal agent platforms are building the next generation of
          demos without realizing it.
        </li>
      </ul>
      <p>
        Being a demo is not an insult. A great demo encodes hard-won edge cases
        and proves a domain model works. Its business model simply evaporates:
        it stops being a per-seat production system you rent and configure, and
        becomes a living blueprint that humans browse for ideas and AI reads as
        context.
      </p>

      <h2>What survives at the two poles</h2>
      <p>
        As the middle layer thins into demos, software settles into a sharp
        barbell: rock-solid <strong>foundational libraries</strong> at one end,
        and uncompromisingly <strong>bespoke products</strong> at the other.
      </p>
      <p>
        Foundational libraries do not shrink — they become more valuable,
        because some layers of software{" "}
        <strong>
          do not vary by customer and cannot tolerate improvisation.
        </strong>
      </p>
      <p>
        ACID storage engines, cryptography, TLS, network stacks, container and
        sandbox isolation, UI primitives, double-entry ledger kernels, reliable
        model-provider adapters: these are built on years of verification
        against subtle failure modes. Nobody wants an AI improvising a B-tree
        storage engine or a signature verifier from scratch on a Tuesday
        afternoon. The faster the top layer changes, the more unyielding the
        bedrock underneath has to be.
      </p>
      <p>
        Above that bedrock, "good enough for ten thousand companies" stops
        making sense. Every team, company, or individual gets software shaped to
        their exact reality — only the screens they open, only the rules they
        live by, standing directly on top of clean primitives. Bespoke software
        used to be a privilege reserved for tech giants with armies of internal
        engineers. AI turns it into the default.
      </p>

      <h2>Where the friction actually lives</h2>
      <p>
        This collapse will not happen overnight, and pretending otherwise would
        be pure hype. Three stubborn constraints decide how fast we get there:
      </p>
      <p>
        <strong>The bottleneck moves from generation to verification.</strong>{" "}
        An AI that can rewrite a custom billing rule and deploy in three minutes
        can also ship a subtle tax bug or an authorization leak in three
        minutes. Without strong type systems, invariant checks, automated
        regression suites, and safe rollbacks, rapid bespoke iteration becomes
        rapid production breakage. Speed only counts when changes verify
        themselves.
      </p>
      <p>
        <strong>Code is cheap; data outlives code.</strong> Logic can be
        regenerated every week; five years of production records, audit trails,
        and financial entries cannot. Schema migrations and historical
        compatibility remain real engineering work — another reason solid data
        foundations grow heavier even as app code gets lighter.
      </p>
      <p>
        <strong>
          People often don't know what they want until they see a default.
        </strong>{" "}
        As I argued in an earlier note on taste, generic software has always
        doubled as a teacher: a new team adopts an off-the-shelf tracker
        precisely because it hasn't formed opinions yet. Tomorrow's demos will
        still play that role at the start. The difference is that once you
        develop opinions of your own, you won't stay trapped inside someone
        else's mold.
      </p>

      <h2>Taking the levers off</h2>
      <p>
        For thirty years, software engineers spent half their energy building
        knobs so a single generic machine could pretend to fit everyone, and the
        other half writing thick manuals explaining which knob did what.
      </p>
      <p>
        Once AI compresses the loop of modifying and redeploying software down
        to minutes, the knobs lose their job. The great middle layer of generic
        software steps off the stage and stays on the shelf as reference demos.
        Left running in production are only the bedrock libraries beneath, the
        bespoke builds on top, and a four-line file holding the only things you
        cannot regenerate on demand: your secrets.
      </p>
    </>
  );
}

export const softwareAsDemo = definePost("software-as-demo", {
  zh: SoftwareAsDemoZh,
  en: SoftwareAsDemoEn,
});
