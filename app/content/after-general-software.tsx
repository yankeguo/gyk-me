/**
 * The `after-general-software` post, Chinese and English.
 *
 * An argument about the thinning of configurable middle-layer software under
 * AI: general-purpose products existed because changing code was slow and
 * expensive. Once AI compresses editing, testing, and deploying code to
 * minutes, behavioral configuration returns to source code, external config
 * narrows to credentials and deployment bindings, and production software pulls
 * toward foundational libraries and bespoke builds—turning much of the old
 * middle layer into reference demos as a byproduct—subject to real constraints
 * in verification, data longevity, taste, and the categories (networks,
 * compliance, maintenance) where general software remains the right choice.
 * The two bodies carry the same argument, not the same sentences.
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

function AfterGeneralSoftwareZh() {
  return (
    <>
      <p>
        过去三十年，软件工程把相当大一部分精力花在两件事上：在一台通用机器上装出成百上千个旋钮，好让它勉强适配所有人；再写厚厚的说明书、养一支庞大的实施顾问队伍，教用户这三百个旋钮到底该怎么拧，以及拧错哪两个会互相打架。
      </p>
      <p>
        整个行业早已把这件事当成理所当然，很少停下来追问：如果改机器本身只要几分钟，这些旋钮还剩多少存在的理由？
      </p>
      <p>
        假设几年后，你接手一家公司的内部系统——工单、库存、财务审批和团队讨论都在里面跑。按现在的习惯，你会先去翻部署目录里的配置，做好心理准备去面对一份密密麻麻的「旋钮清单」。结果打开之后，里面只有四行：
      </p>
      <CodeBlock>{`DATABASE_URL="postgres://..."
OAUTH_CLIENT_SECRET="..."
PAYMENT_API_KEY="..."
SESSION_SIGNING_KEY="..."`}</CodeBlock>
      <p>
        没有插件注册表，没有工作流规则文件，也没有{" "}
        <code>enable_legacy_approval_v2: false</code>{" "}
        一类的开关。需要改一条审批条件、删掉一个没人看的报表页、给讨论区加一条特殊的可见性规则，你不再翻五百页说明书去查哪几个旋钮能拼出这个效果，而是直接改机器本身——向
        AI
        说明要变什么，几分钟后，它改完源码、跑通测试、重新构建并发布，线上已经换成了新版本。
      </p>
      <p>
        这背后藏着一个结构性的变化：
        <strong>高度可配置的通用应用软件，正在失去作为默认选项的前提。</strong>
        过去几十年里，软件行业最庞大的中间层——论坛、工单系统、CRM、商用
        ERP，乃至眼下各家公司都在造的通用 Agent
        平台——本质上都是为了摊薄昂贵的开发与修改成本才长出来的。
      </p>
      <p>
        当修改、验证和发布代码的周期缩到分钟级，行为配置会退回源码，外部配置收窄到凭据与部署绑定；真正留在生产环境里的软件，会向两端收拢：底层是极度稳固、跨行业通用的
        <strong>基础库</strong>，顶层是直接按具体业务写成的
        <strong>定制系统</strong>。
      </p>

      <h2>通用软件本来就是高交付成本的产物</h2>
      <p>
        先承认一个平时很少被挑明的事实：几乎没有任何组织，打心底里想要「通用软件」。
      </p>
      <p>
        没有哪支三十人的研发团队天生适合 Jira
        的字段模型，也没有哪家制造企业真正喜欢 SAP
        里成千上万张参数表。现实中的组织彼此差别极大——审批链条不同、权限边界不同、结算口径不同，连「一条任务什么时候算完成」的习惯都不一样。
      </p>
      <p>
        人们还是买单了，原因很简单：过去写代码和改代码太贵、太慢。从零开发并长期维护一套贴合自身业务的内部系统，要养一支工程师团队，承受漫长的交付周期与持续的维护负担。通用软件厂商的生意就建立在这笔账上：写一套尽量覆盖所有常见需求的核心程序，再靠插件系统、权限矩阵、自定义字段、模板引擎和海量开关，把研发成本摊薄到成千上万个客户头上，在运行期假装自己是一万套不同的软件。
      </p>
      <p>
        这种妥协的代价早就摆在明面上。产品分析机构 Pendo 的 Feature Adoption
        报告统计过数百款 SaaS
        产品的使用情况，发现大约八成已开发的功能很少甚至从未被使用，真正承载约八成日常点击的，只占全部功能的
        12%
        左右。这里面当然有一部分是低频但必要的企业能力（比如单点登录或年度审计导出），但剩下很大一块，就是为了照顾不同客户的边角需求而不断堆出来的长尾开关。
      </p>
      <p>
        看看 Omnibus GitLab 的 <code>gitlab.rb.template</code>{" "}
        就很直观：一份配置模板在近年版本里常年在三四千行上下，用一整套 Ruby DSL
        去粘合几十个内部服务与上百个特性开关。传统商用 ERP
        走得更远——买下许可只是起点，后面往往还要请实施顾问花上数月乃至更久，把公司自己的流程「翻译」进软件预设的开关和表结构里。
      </p>
      <p>
        客户忍受着大半用不上的功能，再花大价钱去配置自己真正要用的那一小块，并不是因为通用软件更合适，只是因为自己写一套贵得多。通用软件的繁荣，本质上是高交付成本的副产品。
      </p>

      <h2>当修改周期缩到分钟级，行为配置退回代码</h2>
      <p>
        软件工程里早就有过对过度配置的准确诊断。2006 年 Alex Papadimouris
        提出过「内部平台效应」（Inner-Platform
        Effect）：当一个系统试图在不改代码的前提下满足一切未来变化，它往往会在自己内部重新造出一套更差、更慢、缺乏类型检查和调试工具的编程语言与数据库——规则引擎、工作流
        DSL、通用属性表（EAV）都是同一套思路的产物。
      </p>
      <p>
        系统研究也反复印证了这种设计的代价。Tianyin Xu 等人在 ESEC/FSE 2015
        发表的论文《Hey, You Have Given Me Too Many
        Knobs!》里，分析了商业存储系统与多个主流开源软件的真实部署配置，发现高达
        54.1% 的配置项几乎从未被用户修改过，只有 6.1% 到 16.7%
        的参数会被大多数用户设置。更早的 SOSP 2011 论文（Zuoning Yin
        等）则指出，在所调查的商业存储系统客户故障中，配置错误以约 31%
        居于首位，超过软件本身的 Bug（约
        15%）；而且将近一半到六成的配置错误在语法和类型上完全合法，只是违背了特定运行环境或参数之间的隐含约束。
      </p>
      <p>
        代码里每一句 <code>if (config.enableFeatureX)</code>
        ，本质上都是在为缓慢的修改与发布周期买单。因为不能随时改源码、不敢频繁重新编译部署，作者只能把所有可能的分支提前塞进同一个产物里，把选择推迟到运行期。
      </p>
      <p>
        2026 年 9 月我写过一篇关于 <code>weft</code>{" "}
        的记录，当时试着把智能体的组合从运行期前移到编译期，让一个场景对应一个二进制。那个实验最后停了下来，卡点不在方向，而在「探索成本」：由人来改配方、编译、打镜像、部署，哪怕每一步都不算慢，合在一起也足以让「先试一下」变得不划算。
      </p>
      <p>
        现在前提变了。当编码 Agent
        能够读懂整个仓库，在几分钟内按需求修改业务逻辑、补齐测试、完成构建并部署上线，运行期可配置性的那笔经济账就反转了：
      </p>
      <ul>
        <li>
          <strong>用不到的功能直接删掉，不再藏在开关后面。</strong>
          在通用软件里，关掉一个模块只是把开关设为 <code>false</code>
          ，代码、依赖、界面分支和攻击面依然留在进程里。在由 AI
          持续维护的定制代码库里，不需要的功能根本不必存在。
        </li>
        <li>
          <strong>产品与行为配置整体退回源码。</strong>
          需要「金额超过五万且跨部门时触发总监审批，周五下午除外」？过去要在通用平台里折腾可视化编排器或专有规则
          DSL；在定制代码里，这就是几行普通的条件判断，有类型检查、有版本记录、有单元测试。拿掉中间那层自造解释器，系统反而更简单，也更容易推理。
        </li>
        <li>
          <strong>外部配置收窄到凭据与部署绑定。</strong>
          把功能开关、字段定义、界面布局和审批流还给源码之后，真正不该写进仓库的东西其实很窄：一类是安全凭据——数据库密码、API
          密钥、OAuth Secret、TLS
          证书和签名私钥；另一类是和具体部署实例绑定的环境参数，以及运维在故障瞬间需要秒级切换、等不及重新构建的应急开关（比如日志级别、限流阈值、熔断开关）。凭据和实例拓扑决定的是「我是谁、连向哪里」，而不是「软件该怎么工作」。
        </li>
      </ul>
      <p>
        动辄几千行、改错一个参数就能在运行期静默出错的产品配置文件，并不是软件工程的自然规律，它只是「改代码太慢」时代的遗留物。
      </p>

      <h2>两极收拢：基础库更硬，定制系统更轻</h2>
      <p>
        当行为配置退回代码、按需修改软件不再昂贵，软件生态会自然向两端收拢：底层是极度稳固、跨行业共享的
        <strong>基础库</strong>，顶层是直接贴合具体业务的
        <strong>定制系统</strong>。
      </p>
      <p>
        基础库不但不会萎缩，反而会更值钱，因为它们承担的是
        <strong>不随客户变化、也容不得即兴发挥</strong>的那一层。
      </p>
      <p>
        存储引擎的 ACID 事务、密码学与 TLS
        实现、网络协议栈、容器与沙箱隔离、无障碍合规的 UI
        基础组件、复式记账与高精度结算内核、各家模型接口的协议层——这些东西拼的是十几年在极端故障里磨出来的正确性与性能边界。没有人会希望
        AI 某天顺手从零重写一个 B+
        树存储引擎，或者临时发明一套签名校验算法。上层改得越快、越轻，脚下的地基就越需要像岩石一样稳定。
      </p>
      <p>
        而在这块地基之上，「差不多够一万家公司用」的套装软件就失去了大部分必要性。过去只有大公司养得起内部工具团队，能把系统做成贴合自身流程的样子；中小团队只能买通用
        SaaS，再回头调整自己的工作习惯去迁就软件。当定制的边际成本大幅下降，直接站在成熟基础库之上构建贴身软件，不再是大公司的特权，而会逐步成为常态。
      </p>

      <h2>中间层的重塑：从工单、ERP 到通用 Agent 平台</h2>
      <p>
        落在具体的软件品类上，这种向两极的收拢已经在三类典型的中间层产品上显出轮廓。
      </p>
      <ul>
        <li>
          <strong>论坛、工单与常见协作工具。</strong>
          这类系统的数据模型和交互边界早就非常清晰——帖子、嵌套评论、状态流转、看板、通知、权限。过去一个团队架设工单或讨论区，要部署一整套庞大的开源程序，再花几天把用不上的插件关掉；现在，AI
          可以直接参考成熟开源项目对并发更新、权限继承和边界状态的处理方式，很快写出一个只包含必需页面、原生接入公司现有账号体系的定制版本。
        </li>
        <li>
          <strong>商用 ERP 与重型企业 SaaS。</strong>
          2024 年 12 月，微软 CEO Satya Nadella 在 BG2
          播客里说过一句被广泛引用的话：传统的商业应用本质上是包着一层业务逻辑的
          CRUD 数据库，而这层业务逻辑正在向 AI 层迁移。同年 Klarna 宣布停用
          Salesforce CRM 和 Workday
          时，媒体一度把这件事夸张成「用大模型替代了数据库」。后来 Klarna CEO
          Sebastian Siemiatkowski 专门出面澄清：他们原本的数据散落在 1200 多个
          SaaS 工具里，他们并没有把客户数据塞进大模型，而是把数据收拢到包括
          Neo4j 知识图谱在内的自建数据底座上，再用 Cursor 这类 AI
          编程工具快速搭建贴合内部流程的应用——同时他们照常保留了
          Slack，也明说并不指望所有公司都照搬。这个澄清反而把真正的趋势说准了：AI
          替代的不是数据结构，而是中间层厂商「把数据结构包装成昂贵通用界面与流程」的垄断。
        </li>
        <li>
          <strong>当下扎堆出现的「通用 Agent 平台」。</strong>
          这里有一个耐人寻味的错位。就在编码 Agent
          开始瓦解「通用可配置平台」的前提时，大批团队仍然沿着旧的 SaaS
          思路，去造通用 Agent
          平台——拖拽画布、通用插件市场、多租户编排控制台、比传统 SaaS 更繁复的
          JSON
          配置。对于不懂代码的团队或者早期的想法验证，可视化画布确实降低了第一步的门槛；但一旦业务跑顺、开始长出自己的边界条件，与其在画布里绕着平台的抽象层打补丁，不如直接让编码
          Agent 维护一个干净的专用服务。
        </li>
      </ul>
      <p>
        这也顺带带来了一个挺有意思的后果：过去几十年写下的大量通用软件代码库并不会一文不值，但它们的角色在悄然改变——很多原本被买来长期部署和配置的产品，会逐渐退成供人和
        AI 参考的
        <strong>Demo</strong>
        。一份好的参考实现依然浓缩了前人踩过的坑、合理的领域拆分和异常处理，只是附着在它上面的商业形态——按人头长期收租、再叠加上数月实施费用的生意——会越来越难做。
      </p>

      <h2>真正卡住这件事的工程门槛</h2>
      <p>
        这条路径说起来顺畅，但不会一夜之间发生。研究实验室 Ink &amp; Switch 在
        2025 年 6 月发表的长文《Malleable
        Software》里也提醒过同一件事：仅仅把写代码的门槛降下来，并不会自动带来可塑软件，数据孤岛、系统边界和演化成本依然都在。落到工程上，至少有三道门槛决定这件事能走多快。
      </p>
      <p>
        <strong>瓶颈不在生成，而在验证。</strong>
        AI
        能在三分钟内改完一套定制分账逻辑并上线，同样能在三分钟内把税率边界改错，或者把一个越权漏洞推到生产环境。没有够硬的类型系统、不变量检查、自动化回归测试、沙箱预演和快速回滚机制，「几分钟改代码发版」只会变成「几分钟制造一次事故」。速度能成立的前提，是每次改动都能被自动验证。
      </p>
      <p>
        <strong>代码可以重写，数据不能重来。</strong>
        业务逻辑和前端页面很轻，下周就能换一版；但数据库里躺着过去五年的订单、凭证、对话记录和审计日志，它们非常沉重。表结构怎么平滑迁移、历史记录怎么保持可读、账务流水怎么做到不可篡改，不会因为写
        CRUD
        接口变便宜就自动消失。这也会反过来把存储底座与数据建模推到更核心的位置。
      </p>
      <p>
        <strong>人常常在看到默认方案之前，并不知道自己想要什么。</strong>
        我在之前写「品味」的那篇里提过：很多团队买现成的通用软件，其实是在买一套经过验证的默认工作方式，因为在真正跑起来之前，自己根本答不上来流程该怎么定。现成的通用产品和参考实现依然要承担这个起点——先给你一个能跑的默认形状。区别在于，等你真正有了自己的判断，不必一辈子被锁死在那个模具里。
      </p>

      <h2>这套判断不成立的边界</h2>
      <p>
        如果把话说成「所有通用软件都会消失」，那一定错。至少有三类场景，中间层不是因为写代码贵才存在，也不会因为写代码便宜就退场。
      </p>
      <p>
        <strong>共享网络与多方协作。</strong>
        没有人会因为界面容易生成，就自己重写一个 Slack、GitHub 或
        Figma。这类软件的价值不在代码多难写，而在于客户、供应商、开源协作者和你在同一个房间里，遵循同一套惯例与协议。Klarna
        停掉了 Salesforce CRM 和 Workday，却把 Slack
        留了下来，原因就在这里：涉及对外协作与网络效应时，标准化本身就是产品，不是妥协。
      </p>
      <p>
        <strong>外部合规、法规变化与责任转移。</strong>
        很多公司买跨区域薪资税务软件或主流财务
        ERP，买的不只是程序，而是两样别的东西：一是有人持续跟踪各国各地区的税法、社保和会计准则变动并及时更新；二是当外部审计师、监管机构或并购尽调团队进场时，一套公认的标准系统自带可信度与责任边界。自己拥有代码，就意味着自己承担合规更新和出错的后果。
      </p>
      <p>
        <strong>长期持有的维护税。</strong>
        一下午生成一套内部工具很容易；难的是三年后公司里躺着三十套各自演化的定制系统，依赖过期、安全通告不断，而当初主导需求的人已经离职。如果
        AI
        在长期升级、漏洞修复和跨系统一致性上达不到生成阶段同等的可靠性，企业最终还是会把一部分非核心流程交回给统一托管的通用服务，花钱买省心。
      </p>

      <h2>少造一点旋钮</h2>
      <p>
        旋钮和说明书本身没有原罪。只要共享网络、外部标准和责任转移还在，那些需要所有人共用同一台机器的地方，通用产品和它们的旋钮依然会留在台上。
      </p>
      <p>
        但在它们之外，软件的默认做法正在换一种画法：不再花一半力气给一台巨型机器加装第三百个开关、再花另一半力气写手册去解释它，而是站在稳固的基础库上，按真实业务直接造一台合手的机器——行为回到代码里，配置文件终于短到一眼就能读完。
      </p>
    </>
  );
}

function AfterGeneralSoftwareEn() {
  return (
    <>
      <p>
        For thirty years, a remarkable share of software engineering went into
        two jobs: bolting hundreds of knobs onto a single generic machine so it
        could pass for everyone's tool, and writing thick manuals — backed by
        armies of implementation consultants — to explain which knobs to turn,
        and which two will fight each other if turned together.
      </p>
      <p>
        The industry got so used to this arrangement that it rarely stopped to
        ask a simple question: if modifying the machine itself takes only a few
        minutes, what are all those knobs still for?
      </p>
      <p>
        Suppose a few years from now you inherit a company's internal system —
        issue tracking, inventory, finance approvals, and a team discussion
        board running in one place. Out of habit, you open the deployment
        directory expecting a dense wall of switches in YAML or a proprietary
        DSL. Instead, you find four lines:
      </p>
      <CodeBlock>{`DATABASE_URL="postgres://..."
OAUTH_CLIENT_SECRET="..."
PAYMENT_API_KEY="..."
SESSION_SIGNING_KEY="..."`}</CodeBlock>
      <p>
        No plugin registry, no workflow specification, not even an{" "}
        <code>enable_legacy_approval_v2: false</code> toggle. When an approval
        rule changes, a reporting tab goes unused, or the forum needs an odd
        visibility constraint, you do not dig through a five-hundred-page manual
        to see which combination of knobs approximates what you want. You change
        the machine directly: tell an AI agent what changed, and a few minutes
        later it edits the source, runs the test suite, builds a new artifact,
        and deploys it.
      </p>
      <p>
        Behind that picture sits a structural shift:{" "}
        <strong>
          heavily configurable general-purpose software is losing its place as
          the default.
        </strong>{" "}
        For decades, the largest middle tier of the software industry — forums,
        issue trackers, CRMs, commercial ERPs, and now the wave of
        general-purpose agent platforms — existed primarily to amortize the high
        cost of writing and changing code.
      </p>
      <p>
        Once modifying, testing, and shipping code shrinks to minutes,
        behavioral configuration returns to source code and external config
        narrows to credentials and deployment bindings. What stays running in
        production pulls toward two ends: steady, widely shared{" "}
        <strong>foundational libraries</strong> underneath, and{" "}
        <strong>bespoke systems</strong> built directly around a specific
        organization on top.
      </p>

      <h2>General software was a product of expensive delivery</h2>
      <p>
        Start with a plain fact that enterprise marketing rarely puts up front:
        almost no organization actually wants general-purpose software.
      </p>
      <p>
        No thirty-person engineering team naturally works in Jira's schema, and
        no manufacturer is fond of thousands of SAP configuration tables. Real
        organizations differ in stubborn ways — approval chains, permission
        boundaries, accounting conventions, even what it means for a task to be
        finished.
      </p>
      <p>
        Organizations bought generic software anyway because writing and
        changing code was slow and expensive. Building an internal system meant
        hiring a team, waiting months, and carrying the maintenance burden
        indefinitely. Vendors built their business on that math: write one
        sprawling application and amortize it across ten thousand customers
        through plugins, role matrices, custom fields, template engines, and
        flags, pretending at runtime that one binary is ten thousand different
        programs.
      </p>
      <p>
        The cost of that compromise is well documented. Pendo's Feature Adoption
        Report, analyzing usage across hundreds of SaaS products, found that
        roughly 80% of built features are rarely or never used, while about 12%
        of features generate around 80% of click volume. Some low-frequency
        features still matter — single sign-on or annual audit exports do not
        need daily clicks to justify themselves — but much of the rest is the
        long tail of customer-specific switches accumulated over years of trying
        to satisfy everyone from one codebase.
      </p>
      <p>
        Omnibus GitLab's <code>gitlab.rb.template</code> shows what this looks
        like in practice: in recent releases, the configuration template runs to
        three or four thousand lines of Ruby DSL wiring dozens of internal
        services and hundreds of feature toggles. Commercial ERPs push it
        further. Buying the license is only the beginning; months of consulting
        follow, spent translating a company's operations into the vendor's
        tables and switches.
      </p>
      <p>
        Customers tolerated the bulk of features they never touched and paid
        heavily to configure the sliver they needed — not because generic
        software fit well, but because writing their own cost far more. The rise
        of general-purpose software was a byproduct of expensive delivery.
      </p>

      <h2>When changes take minutes, behavioral config returns to code</h2>
      <p>
        Software engineering has known for a long time what happens when
        configuration tries to stand in for code. In 2006 Alex Papadimouris
        named it the Inner-Platform Effect: a system designed to handle every
        future requirement without code changes ends up reinventing a worse,
        slower, untyped programming language and database inside itself — rule
        engines, workflow DSLs, and entity-attribute-value tables are all
        versions of the same trap.
      </p>
      <p>
        Empirical systems research confirms how badly that scales. In their
        ESEC/FSE 2015 paper, <em>Hey, You Have Given Me Too Many Knobs!</em>,
        Tianyin Xu and colleagues examined real-world deployments of commercial
        storage and open-source infrastructure and found that up to 54.1% of
        configuration parameters were rarely or never changed from defaults,
        while only 6.1% to 16.7% were set by a majority of users. Earlier,
        Zuoning Yin and colleagues reported at SOSP 2011 that configuration
        errors were the single largest cause of customer-reported failures in a
        commercial storage system — about 31%, ahead of software bugs at around
        15% — and that roughly half to three-fifths of misconfigurations used
        syntactically and semantically legal values that simply violated runtime
        assumptions or cross-parameter constraints.
      </p>
      <p>
        Every <code>if (config.enableFeatureX)</code> in a generic product is an
        accommodation to slow delivery. When modifying, rebuilding, and shipping
        code is heavy, authors pack every plausible branch into one artifact at
        build time and defer the choice to runtime.
      </p>
      <p>
        In September 2026 I wrote about <code>weft</code>, an attempt to move
        agent composition from runtime to compile time: one binary per scenario
        instead of one binary with endless configurations. I stopped that
        experiment because of a cost I had underestimated — exploration. When a
        human has to edit a recipe, compile, build an image, and redeploy just
        to test a small change, trying something out stops being cheap.
      </p>
      <p>
        Once a coding agent can read a repository, adjust business logic, update
        tests, build, and deploy in a few minutes, that accounting flips:
      </p>
      <ul>
        <li>
          <strong>Unused features get deleted instead of hidden.</strong>{" "}
          Setting a flag to <code>false</code> in a generic product leaves the
          code, dependencies, UI branches, and attack surface sitting inside the
          process. In a bespoke codebase maintained with AI, features you do not
          use do not have to exist at all.
        </li>
        <li>
          <strong>Behavioral configuration returns to source code.</strong> Need
          director approval on cross-department purchases over fifty thousand
          dollars, except on Friday afternoons? On a configurable platform that
          means wrestling a visual workflow builder or a proprietary rule DSL.
          In bespoke code it is a few plain lines — typed, versioned, and
          covered by tests. Dropping the extra interpreter makes the system
          simpler to reason about.
        </li>
        <li>
          <strong>
            External config shrinks to credentials and deployment bindings.
          </strong>{" "}
          Once feature flags, custom fields, layouts, and workflows go back into
          the repo, very little still belongs outside it: security credentials
          (database passwords, API keys, OAuth secrets, TLS certificates,
          signing keys), instance-specific topology such as database URLs or
          public origins, and a thin layer of operational switches — log levels,
          rate limits, circuit breakers — that operators need to flip in seconds
          during an incident without waiting for a rebuild. Those encode
          identity, topology, and safety valves, not product behavior.
        </li>
      </ul>
      <p>
        Thousand-line behavioral config files — where a legal value in the wrong
        combination silently breaks production — are not a law of software
        engineering. They are artifacts of an era when editing code was too
        slow.
      </p>

      <h2>
        Pulling toward two poles: harder foundations, lighter bespoke builds
      </h2>
      <p>
        Once behavioral configuration moves back into code and adapting software
        stops being expensive, the software stack pulls toward two ends: steady,
        widely shared <strong>foundational libraries</strong> at the bottom, and{" "}
        <strong>bespoke systems</strong> built around a specific team at the
        top.
      </p>
      <p>
        Foundational libraries do not shrink under this shift; they become more
        valuable, because they govern layers that{" "}
        <strong>
          do not vary by customer and cannot tolerate improvisation.
        </strong>
      </p>
      <p>
        ACID storage engines, cryptography and TLS, network stacks, container
        and sandbox isolation, accessible UI primitives, double-entry ledger
        kernels, reliable model-provider protocol layers — these earn their keep
        through years of hardening against subtle failure modes. Nobody wants an
        agent improvising a B-tree or a signature verifier from scratch on a
        Tuesday afternoon. The faster the top layer changes, the more rigid the
        foundation underneath has to be.
      </p>
      <p>
        Above that foundation, software designed to be merely adequate for ten
        thousand companies loses much of its justification. Bespoke internal
        tools used to be a privilege of large technology companies with
        dedicated platform teams; everyone else bought generic SaaS and bent
        their habits to fit. As the marginal cost of custom code falls, building
        directly on mature primitives stops being reserved for the largest
        organizations.
      </p>

      <h2>
        What happens to the middle layer: trackers, ERPs, and agent platforms
      </h2>
      <p>
        Across concrete product categories, the thinning of that middle layer is
        already visible in three places.
      </p>
      <ul>
        <li>
          <strong>Forums, issue trackers, and internal CRUD tools.</strong>{" "}
          Their data models and boundaries — threads, nested comments, state
          machines, boards, permissions, notifications — are thoroughly mapped.
          Rather than deploying a sprawling open-source monolith and spending
          days disabling half its modules, an agent can study how mature
          projects handle race conditions or permission inheritance and build a
          minimal custom tool wired straight into your own authentication and
          data layer.
        </li>
        <li>
          <strong>Commercial ERPs and heavy enterprise SaaS.</strong> In
          December 2024, on the BG2 podcast, Microsoft CEO Satya Nadella
          observed that traditional business applications are essentially CRUD
          databases wrapped in a business-logic tier that is collapsing into the
          AI layer. Earlier that year, when Klarna announced it was dropping
          Salesforce CRM and Workday, headlines caricatured the move as
          replacing enterprise databases with a chatbot. CEO Sebastian
          Siemiatkowski later clarified what had actually happened: Klarna's
          data had been fragmented across more than 1,200 SaaS tools; they did
          not put CRM records into an LLM. They consolidated data onto their own
          stack — including a Neo4j knowledge graph — and used AI coding tools
          like Cursor to build tailored internal apps on top, while keeping
          Slack and noting they did not expect every company to copy them. That
          clarification captures the real shift: AI does not replace structured
          data; it weakens the middleman's monopoly on turning structured data
          into workflows and screens.
        </li>
        <li>
          <strong>Today's wave of general-purpose agent platforms.</strong>{" "}
          There is an odd mismatch here. At the exact time coding agents are
          undercutting the need for configurable middle-layer platforms, much of
          the industry is recreating the SaaS playbook for agents —
          drag-and-drop canvases, plugin marketplaces, multi-tenant
          orchestration consoles, sprawling JSON schemas. Visual canvases still
          help non-technical teams get started or sketch an early prototype.
          Once a workflow matures and develops its own edge cases, fighting a
          generic canvas makes less sense than letting a coding agent maintain a
          small dedicated service.
        </li>
      </ul>
      <p>
        One notable side effect follows from this: decades of general-purpose
        codebases do not become worthless, they simply drift into a different
        role. Many products built to be deployed and configured end up serving
        mostly as reference <strong>demos</strong> for people and AI to read. A
        good reference implementation still encodes years of edge cases and
        domain boundaries; what erodes is the business model built around
        per-seat rent and months of implementation consulting.
      </p>

      <h2>What still holds this back</h2>
      <p>
        This shift will not happen all at once. In its June 2025 essay{" "}
        <em>Malleable Software</em>, Ink &amp; Switch pointed out that cheaper
        code generation alone does not deliver adaptable software while data
        silos, rigid boundaries, and lifecycle costs remain unsolved. In
        practice, three engineering constraints govern how fast this moves.
      </p>
      <p>
        <strong>Verification, not generation, is the bottleneck.</strong> An
        agent that can rewrite billing logic and deploy in three minutes can
        also ship a silent tax error or an authorization bug in three minutes.
        Without strict types, invariant checks, automated regression suites,
        staging sandboxes, and fast rollback, rapid iteration just produces
        rapid outages. Speed only helps when changes can be verified
        automatically.
      </p>
      <p>
        <strong>Code is cheap to rewrite; data is not.</strong> Application
        logic and screens are light and can be replaced next week. Five years of
        orders, ledger entries, conversations, and audit trails are heavy.
        Schema migrations, historical compatibility, and data integrity remain
        serious engineering work regardless of how cheap CRUD code becomes —
        another reason data foundations grow more important as application code
        gets lighter.
      </p>
      <p>
        <strong>
          People rarely know what they want until they see a default.
        </strong>{" "}
        As I wrote earlier about taste, teams often adopt off-the-shelf software
        precisely because they have not yet decided how their process should
        work. Generic products and reference implementations still serve as a
        starting shape; the difference is that once a team forms its own
        judgment, it no longer has to stay inside someone else's mold.
      </p>

      <h2>Where this argument does not hold</h2>
      <p>
        Claiming that all general-purpose software disappears would be wrong.
        There are at least three areas where the middle layer does not exist
        merely because code was expensive, and will not vanish when code gets
        cheap.
      </p>
      <p>
        <strong>Shared networks and multi-party collaboration.</strong> Nobody
        builds a bespoke Slack, GitHub, or Figma just because the interface is
        easy to generate. Their value is not code complexity; it is that
        customers, vendors, and collaborators meet in the same room under shared
        conventions. Klarna dropped Salesforce CRM and Workday, and kept Slack.
        Where network effects and cross-organization collaboration are the
        point, standardization is the product rather than a compromise.
      </p>
      <p>
        <strong>
          External compliance, regulatory churn, and transferred liability.
        </strong>{" "}
        Companies buy multi-jurisdiction payroll systems or mainstream
        accounting ERPs not only for code, but for two harder things: a vendor
        tracking constantly changing tax and labor laws, and a recognized system
        that external auditors, regulators, and acquirers already know how to
        inspect. Owning bespoke code means owning the compliance surface and the
        liability when something goes wrong.
      </p>
      <p>
        <strong>The long-term maintenance tax.</strong> Generating an internal
        app in an afternoon is easy. Living with thirty bespoke internal apps
        three years later — dependencies aging, security advisories arriving,
        and the person who shaped the requirements long gone — is a different
        cost. Unless AI maintenance, upgrades, and cross-system consistency
        become as reliable as initial generation, many teams will gladly keep
        paying a vendor to own non-core workflows.
      </p>

      <h2>Building fewer knobs</h2>
      <p>
        There is nothing inherently wrong with knobs or manuals. Wherever shared
        networks, external standards, or transferred liability require different
        parties to run on the same machine, general products and their switches
        will stay.
      </p>
      <p>
        Everywhere else, the default way to build software is shifting: less
        effort spent bolting a three-hundredth toggle onto a monolith and
        writing a new chapter of the manual to explain it, and more spent
        building a plain, fit-for-purpose system straight on top of dependable
        foundations — with behavior back in code, and a config file short enough
        to read at a glance.
      </p>
    </>
  );
}

export const afterGeneralSoftware = definePost("after-general-software", {
  zh: AfterGeneralSoftwareZh,
  en: AfterGeneralSoftwareEn,
});
