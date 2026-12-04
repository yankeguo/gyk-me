/**
 * The `ai-at-home` post, Chinese and English.
 *
 * Triggered by the December 2026 release of Qwen4-35B-A3B, this essay argues
 * that the real barrier keeping AI out of everyday domestic life is no longer
 * raw intelligence or API pricing, but the trust boundary of the front door.
 * Like the private car alongside public transit, a quiet local AI appliance
 * inside the home unlocks intimate, continuous, high-frequency scenarios —
 * spatial memory over home cameras, kitchen and fridge tracking, private elder
 * care — that cloud services cannot safely or economically touch, subject to
 * real hardware, pipeline, zero-ops, and intra-household privacy constraints.
 * The two bodies carry the same argument, not the same sentences.
 */

import { definePost } from "./posts";

function AiAtHomeZh() {
  return (
    <>
      <p>
        2026 年 12 月 4 日，阿里通义团队以 Apache 2.0 协议放出了{" "}
        <code>Qwen4-35B-A3B</code>。参数表看起来很克制：35B 主干，每个 token
        只激活大约 3B 参数；原生支持文本、图像和视频；100 万 token
        上下文；底层用 Gated DeltaNet 线性注意力混合稀疏注意力，把长序列的
        KV-Cache 压得很轻；权重里带一张约 20B 的 n-gram
        嵌入表，但每个词元只查极少数行，运行时可以直接卸载到普通内存或 NVMe
        固态硬盘里。4-bit
        量化之后，一台消费级统一内存主机或单张主流显卡就能跑到每秒几十到上百个
        token。
      </p>
      <p>
        大家讨论这类模型，习惯先看代码榜单和推理分数。但我看着这组参数，脑子里冒出来的却是另一个画面：当这个能力量级的多模态模型不再需要数据中心，而是可以安静地放进客厅角落的弱电箱旁边，AI
        的应用版图会发生什么变化？
      </p>
      <p>
        我的判断是，强力模型走向家家户户，并不会像很多人想的那样只是一场「发烧友自托管潮」。它更像私家车的普及：公共交通从来没有消失，但在公共交通到不了的地方，一台完全归家庭自己支配的机器，会解锁一整片此前被挡在门外的日常场景。
      </p>
      <p>
        <strong>
          今天拦住 AI
          真正进入普通人生活的，已经越来越不是模型够不够聪明，而是家门那道信任边界。
        </strong>
      </p>

      <h2>为什么云端 AI 跨不进家门</h2>
      <p>看看我们每天在家里反复遇到、却始终没有被 AI 接住的小事。</p>
      <p>
        出门前找了十分钟备用钥匙、孩子打完疫苗后随手塞进某个抽屉的接种本、上周末修完椅子不知丢在哪个角落的螺丝刀——如果家里的监控摄像头背后接的不是只会报「画面变动」的运动检测，而是一个能持续理解画面的多模态模型，它本来可以替你记住东西最后一次出现在哪里，直接回答「昨晚八点你把钥匙放在了玄关鞋柜最上层」。
      </p>
      <p>
        再看厨房。冰箱里还剩几颗鸡蛋、上礼拜买的那盒牛奶有没有临期、冻层最里面还压着什么肉，每次在超市里都要靠猜。如果冰箱和储物柜的视觉记录由一个常驻模型消化成结构化记忆，出门前问一句「家里还缺什么菜」，比任何手工记账清单都省心。推得更远一点：独居老人的起居有没有出现反常、灶台是不是忘了关火、孩子的作业和家人的体检报告怎么整理归档——这些才是普通家庭最高频、也最琐碎的认知负担。
      </p>
      <p>
        可绝大多数人根本不敢把这些交给云端
        AI。这不是多疑，而是过去几年智能家居云服务自己交出的答卷。
      </p>
      <p>
        2023 年 5 月，美国联邦贸易委员会（FTC）起诉亚马逊旗下的
        Ring，指控其员工和外包人员长期可以不受限制地查看用户的室内外监控录像，并且未经明确同意就用客户视频训练算法；Ring
        最终以 580 万美元和解，FTC 在 2024 年 4 月向超过 11.7
        万名用户发放了退款。2024 年 2 月，智能摄像头品牌 Wyze 在一次 AWS
        故障恢复期间因为第三方缓存库把设备 ID 和用户 ID 混在了一起，导致约 1.3
        万名用户看到了陌生人家的监控缩略图，其中超过 1500
        人甚至点开了别人的视频画面。更早之前，一直主打「纯本地存储、绝不上云」的
        Eufy，也被安全研究者发现即使关闭云存储，依然会把事件缩略图和人脸元数据传到
        AWS，部分实时视频流甚至能通过未加密链接直接打开。
      </p>
      <p>
        这几件事戳破了一个幻觉：
        <strong>
          云端服务的隐私保护，本质上是一纸法律承诺；而本地推理提供的，是一道物理边界。
        </strong>
        法律承诺会输给一次缓存
        Bug、一次条款静默更新、一次公司被收购，或者一个权限过大的内部员工。但把模型放进家里，网线一拔它照样工作，客厅的画面和冰箱的记录从物理上就出不了局域网。
      </p>
      <p>
        除了隐私，还有一笔很实在的工程账。把家里三四路高清摄像头 24
        小时不间断传给云端多模态 API，单是家庭宽带的上行带宽和按 token
        计费的视频调用成本，就足以让这件事在经济上完全不成立。本地硬件恰恰相反：机器买回来之后，多看一帧画面、多记一件物品，边际成本几乎为零，只剩几瓦到几十瓦的电费。
      </p>

      <h2>为什么私家车是更贴切的类比</h2>
      <p>
        过去讨论算力，行业里最常拿来打比方的是电网：大型发电厂的效率碾压家用发电机，所以现代家庭不会自己发电，只会买电。照这套逻辑推下去，大模型也应该永远集中在少数云端巨型集群里，家庭只负责连网调用。
      </p>
      <p>
        这个类比只对了一半。电网送来的是同质的电子，谁家的电都长一样；AI
        处理的却是高度私密、带着具体生活上下文的信息。相比电网，
        <strong>私家车</strong>其实是一个更准的参照物。
      </p>
      <p>
        按人均能耗、运力和维护成本算，高铁、地铁和民航几乎在每一个效率指标上都胜过私家车。私家车一天里有九成以上的时间停在车位里吃灰，利用率低得惊人。可这并不妨碍几亿家庭依然把买车当成刚需。
      </p>
      <p>
        原因很简单：公共交通只适合标准化的干线出行，却覆盖不了生活中大量短途、临时、私密、随时出发的需求——接送孩子、深夜去医院、后备箱里塞满不想给外人看的家当、临时改道去一趟菜市场。你需要一台停在自己门口、钥匙攥在自己手里、不需要向任何调度中心报备行程的机器。
      </p>
      <p>
        云端前沿模型就像高铁和航班，负责长距离、高难度的重活；本地家庭 AI
        则是那台停在楼下的私家车。它不需要跑赢全宇宙最大的集群，只要在家庭尺度上足够聪明、足够快、随时在场，而且数据永远留在车门以内，它就有完全独立的生存理由。
      </p>

      <h2>为什么拐点刚好落在现在</h2>
      <p>
        「在本地跑大模型」并不是新鲜词，前几年大家就已经在笔记本上跑 7B、8B
        模型了。那为什么过去它一直停留在极客玩具的阶段，到现在才开始让人觉得「进入普通家庭」有了现实路径？因为三个原本各自拖后腿的条件，正在同一时间合拢。
      </p>
      <ul>
        <li>
          <strong>小激活、原生多模态与长上下文同时到位。</strong>
          早期的本地小模型大多只会处理纯文本，推理脆弱，稍微长一点的对话就忘前忘后；想要靠谱的能力，就得上
          70B 以上的稠密模型，家里得塞进又吵又耗电的多卡机箱。像{" "}
          <code>Qwen4-35B-A3B</code>{" "}
          这样的新一代架构改变了这笔账：总参数保留了足够大的知识容量，每次生成却只激活约
          3B
          参数，把算力和显存带宽需求压到了消费级水平；原生支持图像和视频，模型终于能直接「看见」房间和冰箱，而不是等人在手机上打字描述；线性注意力加稀疏注意力的混合结构，加上百万级上下文，让长时间跨度的家庭记录不至于一展开就把内存撑爆。
        </li>
        <li>
          <strong>消费级大统一内存硬件成形。</strong>
          大模型本地推理最卡脖子的不是峰值算力，而是显存容量与内存带宽。过去两年，紧凑、安静、低功耗的大统一内存主机已经成了独立品类：Apple
          Silicon 的 Mac mini（24GB 到 64GB）和 Mac Studio（高至 128GB 乃至
          512GB）、AMD Strix Halo（Ryzen AI Max+ 395）的 128GB 迷你主机，以及
          NVIDIA DGX Spark / GB10
          桌面计算盒。它们不再是嗡嗡作响的机房服务器，形态上已经非常接近一台稍厚一点的路由器或
          NAS。
        </li>
        <li>
          <strong>本地推理与家庭控制栈已经接上了。</strong>
          新模型发布当天，<code>llama.cpp</code>、Ollama、MLX
          就已经能直接跑起来；而在智能家居一侧，Home Assistant
          负责设备控制面，NAS 与本地 NVR 负责视频和文档存储面，本地 LLM
          正好补上缺失的那一层「理解与记忆面」。三层架构的开源拼图，眼下已经全部存在。
        </li>
      </ul>
      <p>
        当一个开源模型既看得懂视频、又扛得住长上下文、还能在几十瓦功耗的静音盒子里流畅响应，本地
        AI 就跨过了「勉强能跑」的演示期，站到了「真的能干活」的门槛上。
      </p>

      <h2>真正的普惠，不在聊天框里</h2>
      <p>
        这几年我们常说 AI 普惠，但实话实说，眼下这轮 AI
        红利首先吃到的，仍然是坐在电脑前敲字、写代码、读财报的知识工作者。对大量普通家庭成员——不写代码的父母、每天被家务和育儿切碎时间的上班族、看不懂英文说明书和医院化验单的老人——一个需要主动打开网页、组织提示词的聊天框，依然是有门槛的。
      </p>
      <p>
        本地 AI 进家门之后，形态会彻底反转：
        <strong>
          它不再等着你去「使用」它，而是安静地替你记事、看家、整理生活。
        </strong>
      </p>
      <p>
        家里没人需要学什么 Prompt
        工程。你只是像问家人一样随口问一句：「刚才快递放门口多久了」「我那瓶降压药还够吃几天」「上次那张保修单拍的照片在哪」「冰箱里的西红柿是不是该做了」。所有零散的视觉画面、语音交代、纸质单据，都在本地悄悄沉成一份只属于这个家庭的外部记忆。
      </p>
      <p>
        技术史上真正改变普通人生活的东西，大多走的是同一条路。洗衣机、冰箱、热水器、私家车，都不是把专业工具搬进客厅让人考证操作，而是把原本需要花钱雇人、或者靠家人透支心力去扛的日常琐事，封装成一台插上电就能默默运转的家用设备。当本地
        AI 变成这样一台设备，AI 才算从「白领的效率软件」真正走向了普惠。
      </p>

      <h2>离真正的「家用电器」还差哪几步</h2>
      <p>
        畅想归畅想，把今天的开源模型和迷你主机摆在一起，离「家家户户买一台回去插上电就用」，中间还隔着四道很硬的坎。
      </p>
      <p>
        <strong>第一是内存和整机价格。</strong>
        今天能从容跑下 35B
        级多模态量化模型、还留出空间做视频上下文的大内存主机，哪怕是 32GB 起步的
        Mac mini 也要一千多美元，128GB 的 Strix Halo 或 DGX Spark
        更在三千到五千美元区间。受制于内存颗粒成本，这依然是开发者工作站的价位，不是家电的价位。要进入普通家庭，专用本地
        AI
        盒子的价格必须随硬件迭代和架构压缩掉进几百美元的区间——大约相当于一台好路由器加一台入门
        NAS。
      </p>
      <p>
        <strong>第二是持续感知不能靠大模型硬扛。</strong>
        把四路 1080p 监控流二十四小时原封不动灌进 35B
        模型，既浪费电，也容易在海量无关帧里产生幻觉。真正靠谱的家用架构一定是分层的：最底层用极轻量的本地视觉检测器盯住画面变化，只在「有人放下物品」「冰箱门打开关闭」「老人长时间未活动」这类事件发生时唤醒多模态模型；模型看完片段之后，把事实写成紧凑、带时间戳的结构化记录存进本地数据库。等你来问「钥匙在哪」时，系统检索的是清晰的时间线索引，而不是临时翻看十二小时录像去猜。
      </p>
      <p>
        <strong>第三是零运维的产品形态。</strong>
        普通家庭不会去研究 GGUF 量化后缀、不会配 CUDA 和 ROCm 驱动、更不会自己写
        Docker Compose 把 Home Assistant 和 Ollama
        粘在一起。就像汽车从需要摇把发动、自带修车工具的机械，演化成拧钥匙就走的代步工具一样，家用
        AI
        必须做成开箱即用、静音低耗、自动安全更新的封闭式电器——同时还得经得起检验，不能表面叫本地盒子，背地里又像某些厂商那样悄悄把数据回传云端。
      </p>
      <p>
        <strong>第四是家门以内的隐私边界。</strong>
        把模型留在本地，解决的是「家庭对外」的防线，却会自动浮现「家庭内部」的问题。家里装了一台记得住所有动静的机器，谁有权查记录？卧室、卫生间怎么从物理和硬件上彻底划出禁区？访客来了怎么暂停记录？多久之前的画面和行为日志应该默认自动销毁？如果这些规矩不在产品设计第一天就立好，一台帮人找钥匙的助手，很容易变成让家人感到浑身不自在的家庭监视器。
      </p>

      <h2>云端和本地，各自守好自己的边界</h2>
      <p>
        说到最后，有一点不用走极端：本地 AI
        变强，绝不意味着云端大模型会退场。就像私家车再普及，也不会取代高铁、地铁和国际航班。
      </p>
      <p>
        深度跨领域研究、超大规模代码库重构、实时汇总全网信息、需要极限推理深度的疑难任务——凡是依赖万卡集群规模和公共世界知识的活，云端前沿模型依然有压倒性优势。你完全可以在家里用本地盒子处理起居与隐私，遇到真正需要重型算力的工作时，再去调用云端。
      </p>
      <p>
        未来的格局更像一次自然的分工：
        <strong>
          云端负责前沿深度与公共知识，家里的那台盒子负责持续感知、私密上下文与家庭记忆。
        </strong>
      </p>

      <h2>留在门内的那台机器</h2>
      <p>
        <code>Qwen4-35B-A3B</code>{" "}
        当然还不是终局。它更像一个清晰的路标，说明了一件事：足够聪明、看得懂画面、记得住长上下文的模型，已经开始塞得进一台普通书桌上的小机器里了。
      </p>
      <p>
        过去我们总在问「大模型还能变得多强」，仿佛只有参数更大、榜单更高才算进步。但对绝大多数普通人来说，同样重要甚至更切身的问题是：
        <strong>它什么时候才能小到、便宜到、安静到可以完全属于我自己？</strong>
      </p>
      <p>
        等那一天到来，AI
        终于不用再要求人们交出客厅、厨房和日常隐私去换一点便利。它就安安静静待在家门以内，像路由器、冰箱和停在楼下的私家车一样，成为普通家庭生活里一件理所当然的器物。
      </p>
    </>
  );
}

function AiAtHomeEn() {
  return (
    <>
      <p>
        On 4 December 2026, Alibaba's Qwen team released{" "}
        <code>Qwen4-35B-A3B</code> under the Apache 2.0 license. Its spec sheet
        reads like an exercise in restraint: a 35-billion-parameter backbone
        with only about 3 billion active parameters per token, native support
        for text, images, and video, and a 1-million-token context window.
        Underneath, a hybrid of Gated DeltaNet linear attention and sparse
        attention keeps the KV cache from exploding over long sequences. The
        checkpoint also carries a ~20B n-gram embedding table, but each token
        touches only a handful of rows, so runtimes can offload it straight to
        system RAM or an NVMe drive. Quantized to 4-bit, it runs on a compact
        unified-memory desktop or a single consumer GPU at dozens to over a
        hundred tokens per second.
      </p>
      <p>
        Most reactions to a release like this go straight to coding scores and
        agent leaderboards. Looking at those numbers, though, a different
        picture came to mind: once a multimodal model of this caliber no longer
        needs a data center — once it can sit quietly beside the home router —
        what happens to the map of things AI is actually allowed to do?
      </p>
      <p>
        My bet is that capable local models entering ordinary homes will not
        stay a niche hobby for self-hosters. It looks much more like the rise of
        the private car: public transit never disappeared, yet a machine owned
        and controlled by a single household unlocked an entire layer of daily
        life that shared infrastructure could never reach.
      </p>
      <p>
        <strong>
          What keeps AI out of the most ordinary parts of domestic life is
          increasingly neither intelligence nor API pricing. It is the trust
          boundary of the front door.
        </strong>
      </p>

      <h2>Why cloud AI stops at the front door</h2>
      <p>
        Consider the small, recurring frictions inside a home that AI still
        barely touches.
      </p>
      <p>
        Searching for spare keys before rushing out the door; trying to recall
        which drawer swallowed a child's vaccination card; hunting for the
        screwdriver you used on a loose chair last Sunday. If the cameras
        already mounted in a home were backed not by crude motion alerts, but by
        a multimodal model with persistent spatial memory, it could simply tell
        you: you set the keys on the top shelf by the entryway at eight last
        night.
      </p>
      <p>
        Look at the kitchen, too. How many eggs are left, whether last week's
        milk is about to turn, what is buried at the back of the freezer —
        people still guess while standing in a grocery aisle. A local model
        maintaining a quiet visual inventory of the fridge and pantry beats any
        manual shopping app. Stretch the same pattern a little further: noticing
        when an aging parent living alone breaks their morning routine, catching
        an unattended stove, or organizing medical reports, school notices, and
        household bills without uploading family records anywhere. These are the
        highest-frequency cognitive chores in an ordinary household.
      </p>
      <p>
        Yet most people refuse to hand those streams to a cloud AI — not out of
        paranoia, but because of the track record of cloud-connected home
        devices.
      </p>
      <p>
        In May 2023, the U.S. Federal Trade Commission charged Amazon's Ring
        after employees and contractors were given unrestricted access to
        private customer videos and footage was used to train algorithms without
        consent; Ring agreed to a $5.8 million settlement, with refunds going
        out to more than 117,000 customers in April 2024. In February 2024,
        following an AWS outage, a third-party caching bug mixed up Wyze device
        and user IDs, showing roughly 13,000 people thumbnails from strangers'
        homes and letting more than 1,500 open the actual clips. Earlier still,
        Eufy — a brand built explicitly on "local-only" storage — was caught by
        security researchers uploading event thumbnails and facial metadata to
        AWS even with cloud storage disabled, with live streams accessible via
        unencrypted URLs.
      </p>
      <p>
        Those episodes clarify a simple distinction:{" "}
        <strong>
          cloud privacy is a legal promise; local inference is a physical
          boundary.
        </strong>{" "}
        A promise in a terms-of-service document can fail through a caching bug,
        a quiet policy change, an acquisition, or an unchecked employee account.
        A model running inside your house keeps working if you unplug the WAN
        cable. Footage of your living room and refrigerator never leaves the
        local network at all.
      </p>
      <p>
        There is a blunt engineering ledger behind this as well. Streaming three
        or four HD home cameras round the clock to a cloud multimodal API makes
        no sense in upstream residential bandwidth or per-token video pricing.
        Local hardware flips the math: once the box is paid for, inspecting one
        more frame or remembering one more item has near-zero marginal cost —
        just a few dozen watts from the wall.
      </p>

      <h2>Why the private car is the right analogy</h2>
      <p>
        People often compare AI compute to the electric grid: centralized power
        plants beat home generators on efficiency, so nobody generates their own
        power anymore. Follow that analogy and models should stay concentrated
        in a handful of cloud clusters forever.
      </p>
      <p>
        The comparison misses something essential. Electricity is fungible;
        every kilowatt-hour looks the same. AI operates on intimate context. A
        sharper analogy is the <strong>private car</strong>.
      </p>
      <p>
        Measured by energy per passenger-kilometer, capacity, or maintenance,
        subways, high-speed rail, and airlines beat private cars on nearly every
        metric. A family car sits parked more than ninety percent of the day.
        And yet hundreds of millions of households still treat owning one as
        indispensable.
      </p>
      <p>
        They do so because shared transit serves standardized corridors, while
        real life is full of short, unscheduled, private trips — picking up a
        child, driving to a clinic at midnight, carrying things you do not want
        on a public luggage rack, making an unplanned detour to the market. What
        people buy with a car is autonomy, immediacy, and a closed door that
        answers to no dispatcher.
      </p>
      <p>
        Frontier cloud models are high-speed rail and long-haul flights:
        unmatched for heavy, long-distance work. A local home AI is the family
        car parked downstairs. It does not need to outperform the largest
        cluster on earth. It only needs to be smart enough, fast enough, always
        present at domestic scale, and completely inside your own walls.
      </p>

      <h2>Why the inflection point is happening now</h2>
      <p>
        Running models locally is not new; hobbyists have been running 7B and 8B
        models on laptops for years. The reason home AI stayed a tinkerer's
        experiment until now is that three separate constraints all broke in the
        wrong direction at once. Now they are converging.
      </p>
      <ul>
        <li>
          <strong>
            Small active compute, native multimodality, and long context in one
            model.
          </strong>{" "}
          Early local models were text-only, brittle on multi-step reasoning,
          and lost the thread once context grew long; getting reliable quality
          meant 70B+ dense weights on loud, power-hungry multi-GPU rigs.
          Architectures like <code>Qwen4-35B-A3B</code> rewrite that trade-off:
          total parameters hold broad capability while ~3B active parameters
          keep latency and compute light; native image and video input lets the
          model actually see a room or a fridge rather than waiting for a human
          to type a description; linear-plus-sparse attention across a 1M window
          keeps long-horizon household context from blowing out memory.
        </li>
        <li>
          <strong>Quiet unified-memory consumer hardware.</strong> Local
          inference bottlenecks on memory capacity and bandwidth more than peak
          FLOPS. Compact, low-power boxes with large shared memory pools have
          become a real category — Apple's Mac mini (24GB to 64GB) and Mac
          Studio (up to 128GB and 512GB), AMD Strix Halo mini-PCs with 128GB of
          unified memory, and NVIDIA's DGX Spark / GB10 desktops. They no longer
          resemble rack-mounted heaters; physically, they look like a slightly
          thicker router or NAS.
        </li>
        <li>
          <strong>The rest of the local stack already exists.</strong> Day-zero
          support in <code>llama.cpp</code>, Ollama, and MLX lowers deployment
          friction on the inference side, while Home Assistant already anchors
          the device control plane and local NAS or NVR boxes hold video and
          documents. Local multimodal models are the missing intelligence plane
          snapping onto plumbing that is already working.
        </li>
      </ul>
      <p>
        Once an open-weight model can watch video, hold long context, and
        respond smoothly inside a quiet box drawing tens of watts, local AI
        moves past "impressive that it runs at all" into "capable enough to
        carry daily work."
      </p>

      <h2>Inclusion happens in ordinary chores, not chat boxes</h2>
      <p>
        We talk often about AI democratization, yet so far the biggest gains
        have gone to people who already spend their days in text and code —
        engineers, writers, analysts. For much of an ordinary household — older
        parents, families juggling work and kids, anyone who does not want to
        open a chat window and craft a prompt — AI still feels like an office
        tool.
      </p>
      <p>
        Once a capable local model lives inside the home, the interaction flips:{" "}
        <strong>
          instead of waiting to be prompted, it quietly absorbs ambient mental
          load.
        </strong>
      </p>
      <p>
        Nobody in the house needs to learn prompt engineering. You just ask the
        way you would ask a family member: how long has that package been at the
        door, how many days of blood-pressure pills are left, where is the photo
        of the appliance warranty, are the tomatoes in the fridge about to go
        bad. Scattered visuals, spoken reminders, and paper notices settle into
        a private household memory that belongs strictly to the people living
        there.
      </p>
      <p>
        Most technologies that genuinely widened everyday life followed this
        same path. Washing machines, refrigerators, water heaters, and family
        cars did not ask ordinary people to operate industrial machinery; they
        packaged recurring domestic drudgery into appliances that plug into the
        wall and work quietly in the background. When local AI reaches that
        form, it stops being white-collar productivity software and becomes real
        democratization.
      </p>

      <h2>What still separates this from a home appliance</h2>
      <p>
        Between today's open weights and mini-PCs and a box that an ordinary
        family can buy, plug in, and trust, four hard gaps remain.
      </p>
      <p>
        <strong>Hardware and memory pricing.</strong> A quiet machine with
        enough unified memory to run a 35B-class multimodal quant alongside
        long-context workloads still starts around $1,300 for a 32GB Mac mini
        and runs $3,300 to $5,000+ for 128GB Strix Halo or DGX Spark systems.
        Memory costs keep these priced like developer workstations, not home
        appliances. Mass adoption needs dedicated home AI boxes to land in the
        few-hundred-dollar tier — roughly the cost of a good router and an
        entry-level NAS.
      </p>
      <p>
        <strong>Continuous video cannot be brute-forced into an LLM.</strong>{" "}
        Feeding four 1080p streams twenty-four hours a day straight into a 35B
        model wastes power and invites hallucination across thousands of
        uneventful frames. Practical home perception has to be layered:
        lightweight local motion and object detectors watch continuously and
        wake the multimodal model only when something changes — an object set
        down, a fridge door opened, an unusual pause in an elder's routine. The
        model turns that short clip into a compact, timestamped fact stored in a
        local index. When you ask where the keys are, the system queries
        structured memory rather than guessing over twelve hours of raw video.
      </p>
      <p>
        <strong>Zero-ops packaging.</strong> Ordinary households will not pick
        GGUF quantization levels, troubleshoot GPU drivers, or wire Home
        Assistant to Ollama in Docker Compose. Just as cars evolved from
        hand-cranked machines requiring roadside tinkering into turn-key
        appliances, home AI has to ship as a sealed, silent, self-updating box —
        and stay verifiably offline-capable rather than quietly reintroducing
        cloud telemetry behind the scenes.
      </p>
      <p>
        <strong>Privacy inside the front door.</strong> Keeping inference local
        solves the boundary between a household and outside corporations, while
        raising a harder set of boundaries among the people who share the house.
        Once a machine remembers everything cameras see, who is allowed to query
        it? Which rooms — bedrooms, bathrooms — are physically excluded? How do
        guests pause recording, and how quickly do raw clips expire by default?
        Without strict defaults built in from day one, a machine meant to find
        missing keys can easily feel like domestic surveillance.
      </p>

      <h2>Where cloud and local divide the work</h2>
      <p>
        None of this means cloud frontier models are going away. Private cars
        did not replace rail networks or commercial aviation.
      </p>
      <p>
        Deep research across massive literature, large-scale software
        engineering, live synthesis of the open web, and peak reasoning bursts
        will continue to favor massive cloud clusters where scale wins. A
        household can rely on a local box for daily life and private memory, and
        still call out to the cloud whenever a problem genuinely needs frontier
        compute.
      </p>
      <p>
        The division of labor that emerges is clean:{" "}
        <strong>
          the cloud owns frontier depth and public knowledge; the box inside the
          home owns continuous perception, intimate context, and family memory.
        </strong>
      </p>

      <h2>The machine that stays indoors</h2>
      <p>
        <code>Qwen4-35B-A3B</code> is not the finished appliance. It is a clear
        marker along the curve: a model that can see video, hold long context,
        and reason reliably is already small enough to live on a desk.
      </p>
      <p>
        For years the default question in AI has been how much larger and
        stronger frontier models can get. For most people, an equally decisive
        question is now right beside it:{" "}
        <strong>
          how soon can a model become small enough, cheap enough, and quiet
          enough to belong completely to me?
        </strong>
      </p>
      <p>
        Once that threshold is crossed, AI no longer asks people to trade away
        their living rooms, kitchens, and privacy in exchange for convenience.
        It stays quietly behind the front door — as unremarkable, and as useful,
        as a router, a refrigerator, or the car parked downstairs.
      </p>
    </>
  );
}

export const aiAtHome = definePost("ai-at-home", {
  zh: AiAtHomeZh,
  en: AiAtHomeEn,
});
