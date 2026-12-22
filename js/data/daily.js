/* デイリー配信リーディング
 * 毎朝の自動ルーチンがこのファイルを丸ごと上書き生成する（直近 7 日分を保持）。
 * days は日付降順。各 day = { date: "YYYY-MM-DD", passages: [readingPassages と同スキーマ + genre] }
 * このファイル以外は手書きデータであり、ルーチンは触らない。
 */
window.KE_DATA = window.KE_DATA || {};

KE_DATA.dailyReading = { days: [
    {
    date: "2026-12-22",
    passages: [
      {
        id: "d1222-1",
        title: "What Does a Manager Do?",
        level: "★★☆",
        genre: "ビジネス",
        text: "In most companies, you will find people called managers. We know they are important, and often they are paid more than other workers, but what exactly do they do all day? A manager may not be the one who actually builds the product or serves the customer, so what is their real job?\n\nThe simplest answer is that a manager's job is to get good results through a team of people. A manager is responsible not just for their own work, but for the work of a whole group. To do this well, a good manager does several things.\n\nFirst, a manager plans. They decide what the team needs to achieve and work out the steps to get there. They set clear goals so that everyone knows where they are heading.\n\nSecond, a manager organises. They decide who will do what, making sure the right tasks are given to the right people, and that the team has the tools and time it needs.\n\nThird, a manager supports and guides the team. They help when someone is stuck, answer questions, remove problems that are blocking progress, and encourage people to do their best.\n\nFinally, a manager checks how things are going. They follow the team's progress, notice problems early, and make changes when needed to keep everything on track.\n\nA good manager makes the whole team work better, while a poor one can hold it back.\n\nSo a manager does not usually do the main work themselves. Instead, they plan, organise, support, and guide, helping a group of people achieve far more together.",
        summaryJa: "管理職（マネージャー）は何をするのかについて。ほとんどの会社に、マネージャーと呼ばれる人がいる。重要だと知っており、しばしば他の労働者より多く払われるが、一日中正確に何をしているのか。マネージャーは実際に商品を作ったり客に接したりする人ではないかもしれない。では本当の仕事は何か。最も単純な答えは、マネージャーの仕事は人々のチームを通じて良い成果を上げることだ。マネージャーは自分の仕事だけでなく、集団全体の仕事に責任を負う。これをうまくやるため、良いマネージャーはいくつかのことをする。第一に、計画する。チームが何を達成する必要があるか決め、そこへ至る手順を練る。皆がどこへ向かうか分かるよう、明確な目標を定める。第二に、組織する。誰が何をするか決め、適切な仕事が適切な人に与えられ、チームが必要な道具と時間を持つようにする。第三に、チームを支え導く。誰かが行き詰まれば助け、質問に答え、進行を妨げる問題を取り除き、最善を尽くすよう励ます。最後に、物事の進み具合を確認する。チームの進捗を追い、問題を早く気づき、すべてを軌道に保つため必要なとき変更する。良いマネージャーはチーム全体をより良く働かせ、劣ったマネージャーはそれを妨げうる。マネージャーはたいてい主な仕事を自分ではしない。代わりに、計画し、組織し、支え、導き、人々の集団が共にはるかに多くを達成する助けになる。",
        quiz: [
          { q: "What is the simplest description of a manager's job?", options: ["To get good results through a team of people", "To do all the work completely alone", "To avoid the team entirely"], answer: 0 },
          { q: "What does it mean that a manager 'organises'?", options: ["They decide who does what and make sure the team has what it needs", "They make the work secret", "They do nothing"], answer: 0 },
          { q: "How does a good manager 'check how things are going'?", options: ["Following progress, noticing problems early, and making changes to stay on track", "Ignoring all problems", "Never looking at the work"], answer: 0 }
        ]
      },
      {
        id: "d1222-2",
        title: "How Does a Flush Toilet Work?",
        level: "★★☆",
        genre: "テクノロジー",
        text: "The flush toilet is one of the most important inventions for public health in history, yet we use it every day without a second thought. With a single push of a handle, water rushes in, everything is swept away, and the bowl refills itself, ready for next time. It seems simple, but a surprisingly clever piece of design is hidden inside.\n\nThe secret of the toilet is a special curved pipe, shaped like a letter S or U, hidden just behind or below the bowl. This bend is the key to everything. Normally, this curved pipe holds a small amount of water, which sits in the bend and acts as a seal. This water seal is very important: it blocks unpleasant smells and gases from coming back up out of the pipes into the room.\n\nWhen you flush, a large amount of water is released quickly into the bowl. This sudden rush of water fills the curved pipe completely, with no air gaps. When the bend fills entirely with water, something clever happens: it creates a powerful pulling effect called a siphon, which sucks the contents of the bowl up and over the bend, and away down the pipe.\n\nOnce everything has been pulled through and the water runs low, air enters the bend again, the siphon stops, and the pulling ends. Fresh water then slowly refills the bowl, restoring the water seal, ready for next time.\n\nSo a flush toilet works thanks to a clever curved pipe and the power of a siphon, quietly keeping our homes clean and healthy.",
        summaryJa: "水洗トイレはどう働くのかについて。水洗トイレは歴史上、公衆衛生のための最も重要な発明の一つだが、私たちは毎日何も考えず使う。取っ手を一度押すだけで、水が流れ込み、すべてが押し流され、便器がひとりでに満ち直し、次の用意が整う。単純に見えるが、意外に巧妙な設計が中に隠れている。トイレの秘密は、便器のすぐ後ろか下に隠れた、S字やU字の形をした特別な曲がった管だ。この曲がりがすべての鍵だ。普段、この曲がった管は少量の水を保ち、水は曲がりにたまって封をする働きをする。この水の封はとても重要だ。不快な匂いや気体が管から部屋へ戻ってくるのを遮る。流すと、大量の水が素早く便器に放たれる。この急な水の流れが曲がった管を、空気の隙間なく完全に満たす。曲がりが水で完全に満ちると、巧妙なことが起こる。サイフォンという強力な引く効果を生み、便器の中身を曲がりの上へ吸い上げ、管の下へ去らせる。すべてが引き抜かれ水が少なくなると、再び空気が曲がりに入り、サイフォンは止まり、引くのが終わる。それから新しい水がゆっくり便器を満たし直し、水の封を戻し、次の用意が整う。水洗トイレは、巧妙な曲がった管とサイフォンの力のおかげで働き、静かに家を清潔で健康に保つ。",
        quiz: [
          { q: "What is the secret of the toilet?", options: ["A special curved pipe, shaped like an S or U, behind or below the bowl", "A hidden electric motor", "A large magnet"], answer: 0 },
          { q: "Why is the small amount of water sitting in the bend important?", options: ["It acts as a seal that blocks unpleasant smells and gases", "It makes the toilet heavier", "It has no purpose"], answer: 0 },
          { q: "What happens when the bend fills completely with water during a flush?", options: ["It creates a siphon that sucks the contents up and over the bend", "It freezes solid", "Nothing happens at all"], answer: 0 }
        ]
      },
      {
        id: "d1222-3",
        title: "What Is a Census?",
        level: "★★★",
        genre: "世界情勢",
        text: "How many people live in your country? How many children will need school places next year, and how many older people will need care? To run a country well, a government needs to know facts like these about its people. To gather them, countries carry out a huge and important count called a census.\n\nA census is an official count of all the people living in a country, usually carried out every few years, often every ten. But it is much more than just counting heads. During a census, the government also collects useful information about people, such as their age, their job, the size of their family, and where they live. To do this, households are usually asked to fill in a form with questions about everyone living there.\n\nWhy go to all this effort? The answer is planning. A government cannot plan well if it is guessing. By knowing how many people live in each area, and who they are, the government can make much better decisions. If a census shows that many young families live in one town, the government knows to build more schools there. If another area has many elderly people, more hospitals and care may be needed.\n\nThe information also helps decide how money and services should be shared out fairly across the country.\n\nA census is a big and expensive task, but the knowledge it provides is extremely valuable.\n\nSo a census is how a country takes a careful picture of its people, giving a government the facts it needs to plan wisely for everyone's future.",
        summaryJa: "国勢調査（センサス）とは何かについて。あなたの国には何人住んでいるか。来年、何人の子どもが学校の席を必要とし、何人の高齢者が世話を必要とするか。国をうまく運営するには、政府は人々についてこうした事実を知る必要がある。それを集めるため、国々はセンサスと呼ばれる大きく重要な数え上げを行う。センサスとは、国に住むすべての人の公式の数え上げで、たいてい数年ごと、しばしば十年ごとに行われる。だが単に頭数を数える以上のものだ。センサスの間、政府は人々についての役立つ情報、例えば年齢・仕事・家族の人数・住む場所も集める。そのため、世帯はたいてい、そこに住む全員についての質問のある用紙に記入するよう求められる。なぜこれほどの労力をかけるのか。答えは計画だ。政府は当て推量では、うまく計画できない。各地域に何人住み、どんな人かを知ることで、政府はずっと良い決定ができる。センサスが、ある町に多くの若い家族が住むと示せば、政府はそこにもっと学校を建てるべきと分かる。別の地域に高齢者が多ければ、もっと病院や世話が必要かもしれない。この情報は、お金やサービスを国中で公平に配分する決定の助けにもなる。センサスは大きく費用のかかる務めだが、与える知識はきわめて価値がある。センサスは、国が人々の入念な姿を捉える方法で、政府に皆の未来のため賢く計画するのに必要な事実を与える。",
        quiz: [
          { q: "What is a census?", options: ["An official count of all the people living in a country", "A list of all the shops", "A type of national holiday"], answer: 0 },
          { q: "Besides counting people, what information does a census collect?", options: ["Facts like age, job, family size, and where people live", "Only people's favourite colours", "Nothing else"], answer: 0 },
          { q: "Why is census information so useful to a government?", options: ["It helps the government plan services like schools and hospitals wisely", "It is used only for decoration", "It makes planning impossible"], answer: 0 }
        ]
      },
      {
        id: "d1222-4",
        title: "Hanko: The Japanese Name Seal",
        level: "★★☆",
        genre: "日本",
        text: "In most of the world, when you need to approve an important document, you sign your name with a pen. In Japan, however, there is another traditional way to make something official: pressing a personal stamp, carrying your name, onto the paper in red ink. This name stamp is called a hanko, and for a long time it has played the role that a signature plays elsewhere.\n\nA hanko is a small stick, often round, usually made of wood, stone, or plastic. On the flat end, the owner's name is carved in raised characters. To use it, the owner presses this end onto a small pad of red ink, and then onto the document, leaving a neat red print of their name. This red mark acts as proof that the person agrees to, or has checked, the document.\n\nHanko come in different types for different levels of importance. People use a simple, everyday hanko for small matters, such as receiving a parcel. For very important documents, such as buying a house, a person uses a special, officially registered hanko, which is carefully protected.\n\nBecause a hanko can stand for a person's agreement, owners must keep it safe, just as they would protect a key or a password.\n\nIn recent years, Japan has begun using signatures and digital methods more, especially for business, so the hanko is used a little less than before. Yet it remains an important and traditional part of life.\n\nSo a hanko is Japan's personal name stamp, a small carved seal that, pressed in red ink, carries the weight of a signature.",
        summaryJa: "判子（はんこ）、日本の名前の印章について。世界の多くで、重要な文書を承認する必要があるとき、ペンで名前を署名する。だが日本では、何かを公式にするもう一つの伝統的な方法がある。自分の名前を持つ個人の印を、赤い朱肉で紙に押すことだ。この名前の印を判子といい、長い間、他の場所で署名が果たす役割を果たしてきた。判子は小さな棒で、しばしば丸く、たいてい木・石・樹脂でできている。平らな端に、持ち主の名前が浮き出た文字で彫られている。使うには、持ち主はこの端を小さな赤い朱肉の台に押し、それから文書に押し、名前のきれいな赤い印を残す。この赤い印は、その人が文書に同意した、または確認した証として働く。判子は重要度の違いに応じて異なる種類がある。人々は、小包を受け取るなど小さな事には単純で日常的な判子を使う。家を買うなどとても重要な文書には、公式に登録された特別な判子を使い、これは注意深く守られる。判子は人の同意を表しうるので、持ち主は鍵やパスワードを守るのと同じように、それを安全に保たねばならない。近年、日本は特に商いで、署名やデジタルの方法をより多く使い始め、判子は以前より少し使われなくなった。だが暮らしの重要で伝統的な部分であり続ける。判子は日本の個人の名前の印で、赤い朱肉で押され、署名の重みを帯びる小さく彫られた印章だ。",
        quiz: [
          { q: "What is a hanko?", options: ["A personal stamp carrying your name, pressed in red ink to make something official", "A kind of pen", "A type of food"], answer: 0 },
          { q: "What does the red print of a hanko act as?", options: ["Proof that the person agrees to or has checked the document", "A decoration with no meaning", "A warning sign"], answer: 0 },
          { q: "Why must owners keep an important hanko safe?", options: ["Because it can stand for the person's agreement, like a key or password", "Because it is made of gold", "Because it is very heavy"], answer: 0 }
        ]
      },
      {
        id: "d1222-5",
        title: "How Do Volcanoes Erupt?",
        level: "★★☆",
        genre: "科学・カルチャー",
        text: "A volcano erupting is one of the most powerful and dramatic sights in all of nature. Glowing rivers of liquid rock pour down, while great clouds of ash shoot high into the sky. A volcano can seem like an angry mountain. But what is really happening deep inside the Earth to cause such an explosion?\n\nThe story begins far below the ground. Deep inside our planet, it is incredibly hot, hot enough to melt rock. This melted, liquid rock is called magma. Because this hot magma is lighter than the solid rock around it, it slowly rises upwards, collecting in large pools beneath the surface.\n\nAs more and more magma gathers, pressure builds up, rather like the pressure inside a fizzy drink that has been shaken. The magma also contains gases, which add to this pressure. The Earth's surface holds the magma down, but only up to a point.\n\nWhen the pressure becomes too great, the magma forces its way up through a weak point or crack in the Earth's surface, and the volcano erupts. The magma bursts out, and once it reaches the surface, we give it a new name: lava. Along with the lava, a volcano often throws out ash, rock, and gases.\n\nAfter the eruption, the pressure is released, and the volcano grows quiet again, sometimes for many years.\n\nSo a volcano erupts when hot, melted rock and gas, trapped under great pressure deep in the Earth, finally burst out through the surface, a dramatic reminder of the powerful heat hidden beneath our feet.",
        summaryJa: "火山はどう噴火するのかについて。火山の噴火は、自然すべての中で最も強力で劇的な光景の一つだ。輝く液体の岩の川が流れ下り、灰の大きな雲が空高く噴き上がる。火山は怒った山のように見えうる。だがそんな爆発を起こすため、地球の奥深くで実際何が起きているのか。物語は地面のはるか下で始まる。私たちの惑星の奥深くは、信じがたく熱く、岩を溶かすほど熱い。この溶けた液体の岩をマグマという。この熱いマグマは周りの固い岩より軽いので、ゆっくり上へ上り、地表の下の大きな溜まりに集まる。ますます多くのマグマが集まるにつれ、圧力が高まる。振られた炭酸飲料の中の圧力のように。マグマは気体も含み、この圧力を加える。地球の表面はマグマを押さえるが、ある点までだ。圧力が大きくなりすぎると、マグマは地表の弱い点や割れ目を通って無理に上り、火山が噴火する。マグマが噴き出し、表面に達すると、新しい名を与える。溶岩だ。溶岩とともに、火山はしばしば灰・岩・気体を噴き出す。噴火の後、圧力が解放され、火山は再び静かになる、時には何年も。火山が噴火するのは、地球の奥深くで大きな圧力の下に閉じ込められた熱く溶けた岩と気体が、ついに表面を通って噴き出すときだ。足下に隠れた強力な熱の劇的な思い出させだ。",
        quiz: [
          { q: "What is magma?", options: ["Melted, liquid rock deep inside the Earth", "A kind of cold water", "A type of cloud"], answer: 0 },
          { q: "Why does magma slowly rise upwards?", options: ["It is lighter than the solid rock around it", "It is pushed down by wind", "It is colder than the surface"], answer: 0 },
          { q: "What do we call magma once it reaches the surface?", options: ["Lava", "Ice", "Sand"], answer: 0 }
        ]
      }
    ]
    },
    {
    date: "2026-12-21",
    passages: [
      {
        id: "d1221-1",
        title: "What Is Quality Control?",
        level: "★★☆",
        genre: "ビジネス",
        text: "When you buy a new product, such as a phone, a toy, or a packet of food, you usually expect it to work properly and to be safe. You trust that it is not broken or faulty. The reason you can usually trust this is because of an important process in business called quality control.\n\nQuality control, often shortened to QC, is the work a company does to make sure its products or services meet a certain standard before they reach the customer. In short, it is the process of checking the work to catch problems before anyone buys it.\n\nHow does it work? Imagine a factory making thousands of toys. If a mistake happens in the process, some toys might come out broken or dangerous. To prevent faulty toys from being sold, the company employs quality control. Workers or machines inspect the products, checking that each one is made correctly, is complete, and is safe. Products that fail the check are removed, repaired, or thrown away.\n\nWhy does this matter so much? First, it keeps customers safe and happy. A customer who receives a faulty product will be disappointed and may never buy from that company again. Second, it protects the company's reputation. A business known for high quality earns trust, while one known for faults loses it.\n\nGood quality control is not only about catching mistakes, but also about finding why they happened, so they can be prevented in future.\n\nSo quality control is the careful checking that stands between a company's work and its customers, making sure that what we buy is reliable and safe.",
        summaryJa: "品質管理とは何かについて。新しい商品、電話や玩具や食品の袋などを買うとき、たいていきちんと動き安全であることを期待する。壊れていたり欠陥があったりしないと信頼する。たいていこれを信頼できる理由は、品質管理と呼ばれる商いの重要な過程のおかげだ。品質管理、しばしばQCと略されるものは、商品やサービスが客に届く前に一定の基準を満たすよう、会社がする働きだ。要するに、誰かが買う前に問題を捕らえるため、仕事を確認する過程だ。どう働くのか。何千もの玩具を作る工場を想像しよう。過程で間違いが起これば、一部の玩具は壊れたり危険だったりして出てくるかもしれない。欠陥のある玩具が売られるのを防ぐため、会社は品質管理を行う。作業員や機械が商品を検査し、各々が正しく作られ、完全で、安全かを確かめる。確認に通らない商品は、取り除かれ、修理され、または捨てられる。なぜこれがそれほど大切なのか。第一に、客を安全で満足に保つ。欠陥品を受け取った客は失望し、二度とその会社から買わないかもしれない。第二に、会社の評判を守る。高品質で知られる商いは信頼を得て、欠陥で知られるものは失う。良い品質管理は間違いを捕らえるだけでなく、なぜ起きたか見つけ、将来防げるようにすることでもある。品質管理は、会社の仕事と客の間に立つ入念な確認で、私たちが買うものが信頼でき安全であることを確かめる。",
        quiz: [
          { q: "What is quality control?", options: ["Checking products meet a standard before they reach the customer", "A way to sell broken products", "A kind of advertising"], answer: 0 },
          { q: "What happens to products that fail the quality check?", options: ["They are removed, repaired, or thrown away", "They are always sold anyway", "They are given extra decoration"], answer: 0 },
          { q: "Why does quality control matter for a company?", options: ["It keeps customers safe and happy and protects the company's reputation", "It makes products more dangerous", "It has no effect on customers"], answer: 0 }
        ]
      },
      {
        id: "d1221-2",
        title: "How Does a Bridge Stay Up?",
        level: "★★☆",
        genre: "テクノロジー",
        text: "A bridge is a wonderful solution to a simple problem: how to cross a gap, such as a river or a valley, without going all the way around. Some bridges are so long and carry such heavy loads, like trains and lorries, that it seems almost impossible they do not collapse. So how does a bridge hold up all that weight and stay standing?\n\nThe challenge for any bridge is to deal with weight, or load. A bridge must hold up two things: its own heavy weight, and the weight of everything that crosses it. All of this weight pushes down, pulled by gravity. The job of the bridge is to carry this load safely down into strong supports and, finally, into the solid ground.\n\nEngineers have invented clever designs to do this. The simplest is the beam bridge: a flat beam resting on supports at each end, good for short distances. For longer gaps, an arch bridge is often used. Its curved shape is very strong, cleverly sending the weight outwards and down along the curve to the ground at each end.\n\nFor the very longest bridges, engineers often use a suspension bridge. Here, the road hangs from huge, strong cables, which are held up by tall towers. The cables carry the weight to the towers, which pass it down to the ground.\n\nEvery design is really a way of guiding the force of the weight safely into the ground.\n\nSo a bridge stays up by carefully carrying its load, through beams, arches, or cables, down into supports strong enough to hold it all.",
        summaryJa: "橋はどうやって立っているのかについて。橋は単純な問題への素晴らしい解決だ。川や谷のような隙間を、ぐるりと回らずにどう渡るか。とても長く、列車やトラックのような重い荷を運ぶ橋もあり、崩れないのがほとんど不可能に思える。では橋はどうやってそのすべての重さを支え、立ち続けるのか。どの橋にとっても課題は、重さ、つまり荷重を扱うことだ。橋は二つを支えねばならない。自らの重い重さと、渡るすべてのものの重さだ。このすべての重さが、重力に引かれて下に押す。橋の仕事は、この荷重を強い支えへ、そして最後に固い地面へ安全に運び下ろすことだ。技術者はこれをする巧妙な設計を発明した。最も単純なのは桁橋、両端の支えに載る平らな桁で、短い距離に向く。より長い隙間には、しばしばアーチ橋が使われる。その曲がった形はとても強く、巧妙に重さを曲線に沿って外へ、そして両端で地面へ下ろす。最も長い橋には、技術者はしばしば吊り橋を使う。ここでは道が巨大で強いケーブルからつり下げられ、ケーブルは高い塔で支えられる。ケーブルは重さを塔へ運び、塔はそれを地面へ下ろす。どの設計も実は、重さの力を安全に地面へ導く方法だ。橋は、桁・アーチ・ケーブルを通じて荷重を注意深く運び、それをすべて支えられるほど強い支えへ下ろして立っている。",
        quiz: [
          { q: "What two things must a bridge hold up?", options: ["Its own weight and the weight of everything that crosses it", "Only the wind", "Nothing at all"], answer: 0 },
          { q: "How does an arch bridge carry weight?", options: ["Its curved shape sends the weight outwards and down to the ground at each end", "It floats on water", "It pushes the weight upward"], answer: 0 },
          { q: "In a suspension bridge, what holds up the road?", options: ["Huge strong cables held up by tall towers", "A single thin rope", "Nothing; it floats"], answer: 0 }
        ]
      },
      {
        id: "d1221-3",
        title: "Why Do We Have Laws?",
        level: "★★★",
        genre: "世界情勢",
        text: "In every country in the world, people live under a system of laws: official rules that everyone is expected to follow. There are laws about how fast you may drive, laws against stealing, and laws about how businesses must treat their workers. We live surrounded by laws, but have you ever stopped to ask why? Why does a society need laws at all?\n\nImagine a town with no laws whatsoever. There would be no rules of the road, so driving would be terrifyingly dangerous. Nothing would stop a stronger person from simply taking a weaker person's belongings. With no agreed rules, life would be confusing, unfair, and often frightening. Laws exist to prevent this.\n\nLaws do several important jobs. First, they keep people safe, for example, by punishing violence and theft. Second, they make life fair, by setting rules that apply to everyone, rich or poor. Third, they help solve disagreements peacefully. When two people have a dispute, they can go to a court, where a judge decides the matter according to the law, instead of the two sides fighting.\n\nFor laws to work well, a few things are important. The laws should be clear, so people know what is expected. They should be fair, applying equally to everyone. And they must be enforced, usually by the police and the courts.\n\nPeople do not always agree about what the laws should be, and in many countries, citizens can work to change laws they think are wrong.\n\nSo we have laws to keep society safe, fair, and peaceful, allowing millions of people to live together in order.",
        summaryJa: "なぜ私たちには法律があるのかについて。世界のどの国でも、人々は法律の仕組みの下で暮らす。皆が従うと期待される公式の規則だ。どれほど速く運転してよいかの法律、盗みを禁じる法律、会社が労働者をどう扱わねばならないかの法律がある。私たちは法律に囲まれて暮らすが、なぜか立ち止まって尋ねたことはあるだろうか。なぜ社会は法律を必要とするのか。法律がまったくない町を想像しよう。道の規則がないので、運転は恐ろしく危険だろう。強い者が弱い者の持ち物をただ奪うのを、何も止めない。合意された規則がなければ、暮らしは混乱し、不公平で、しばしば恐ろしい。法律はこれを防ぐために存在する。法律はいくつかの重要な仕事をする。第一に、例えば暴力や盗みを罰して、人々を安全に保つ。第二に、富める者も貧しい者も、皆に当てはまる規則を定めて、暮らしを公平にする。第三に、対立を平和に解く助けになる。二人が争うとき、両者が戦う代わりに、裁判所へ行き、裁判官が法律に従って事を決められる。法律がうまく働くには、いくつかのことが重要だ。法律は明確であるべきで、人々が何を期待されるか分かるように。公平であるべきで、皆に等しく当てはまるように。そして執行されねばならない、たいてい警察と裁判所によって。人々は法律がどうあるべきか常に一致するわけではなく、多くの国で、市民は誤りと思う法律を変えようと働ける。私たちに法律があるのは、社会を安全・公平・平和に保ち、何百万もの人が秩序の中で共に暮らせるようにするためだ。",
        quiz: [
          { q: "What would life be like in a town with no laws?", options: ["Confusing, unfair, and often frightening", "Perfectly safe and fair", "Exactly the same as now"], answer: 0 },
          { q: "How do laws help solve disagreements?", options: ["People can go to a court where a judge decides according to the law", "The stronger person always wins", "Disagreements are ignored"], answer: 0 },
          { q: "What is important for laws to work well?", options: ["They should be clear, fair, and enforced", "They should be secret", "They should apply only to the poor"], answer: 0 }
        ]
      },
      {
        id: "d1221-4",
        title: "Toji: Japan's Winter Solstice Customs",
        level: "★★☆",
        genre: "日本",
        text: "Around the twenty-first or twenty-second of December each year comes the shortest day of the year, when the hours of daylight are fewer than on any other day. In Japan, this day is called toji, the winter solstice, and it comes with warm and comforting customs designed to carry people healthily through the cold, dark days of winter.\n\nFrom toji onwards, the days slowly begin to grow longer again, so the winter solstice has long been seen as a hopeful turning point. To mark the day and to stay healthy, Japanese people enjoy a few special traditions.\n\nOne of the most beloved is the yuzu bath. Yuzu is a small, fragrant yellow citrus fruit. On the evening of toji, many people float whole yuzu fruits in a hot bath and soak in the lovely-smelling water. This warming, scented bath is said to protect the body from catching colds and to bring good luck.\n\nAnother custom is eating kabocha, a kind of winter squash or pumpkin. Kabocha can be stored for a long time and is full of goodness, which made it a valuable, healthy food in the depths of winter, long before modern shops. Eating it on toji is believed to bring health and good fortune.\n\nTogether, these simple customs are a gentle, cosy way to face the coldest part of the year.\n\nSo toji is more than just the shortest day. It is a warm Japanese tradition of baths, good food, and hope, welcoming the slow return of the light.",
        summaryJa: "冬至、日本の冬至の習慣について。毎年十二月二十一日か二十二日ごろ、一年で最も短い日が来る。昼の時間が他のどの日より少ない日だ。日本でこの日を冬至といい、寒く暗い冬の日々を健やかに乗り切るための、温かく心地よい習慣を伴う。冬至から後、日はまたゆっくり長くなり始めるので、冬至は長く希望に満ちた転換点と見られてきた。この日を記し、健康を保つため、日本人はいくつかの特別な伝統を楽しむ。最も愛されるものの一つが柚子湯だ。柚子は小さく香り高い黄色い柑橘だ。冬至の夕べ、多くの人が丸ごとの柚子を熱い湯に浮かべ、良い香りの水に浸かる。この温め香る湯は、体を風邪から守り、幸運をもたらすと言われる。もう一つの習慣はかぼちゃ、一種の冬の瓜を食べることだ。かぼちゃは長く蓄えられ、滋養に満ちており、現代の店のずっと前、冬の深みで貴重で健康的な食べ物だった。冬至に食べることは健康と幸運をもたらすと信じられる。この単純な習慣は共に、一年で最も寒い時期に向き合う、やさしく心地よい方法だ。冬至は単に最も短い日以上だ。湯・良い食べ物・希望の温かい日本の伝統で、光のゆっくりした戻りを迎える。",
        quiz: [
          { q: "What is 'toji'?", options: ["The winter solstice, the shortest day of the year", "The longest day of summer", "A kind of New Year cake"], answer: 0 },
          { q: "What is the 'yuzu bath' custom?", options: ["Floating fragrant yuzu citrus fruits in a hot bath for health and luck", "Washing with cold water only", "Drinking yuzu juice all day"], answer: 0 },
          { q: "Why was kabocha a valuable food in deep winter?", options: ["It can be stored a long time and is full of goodness", "It only grows in winter snow", "It is very expensive"], answer: 0 }
        ]
      },
      {
        id: "d1221-5",
        title: "Why Do We Have Seasons?",
        level: "★★☆",
        genre: "科学・カルチャー",
        text: "Each year, the world moves through a cycle of seasons: the warmth of summer, the cool of autumn, the cold of winter, and the fresh growth of spring. Many people think that the seasons happen because the Earth moves closer to or further from the sun. This is a very common idea, but it is not true. The real reason is more surprising, and it is all about a tilt.\n\nThe Earth travels in a great circle around the sun, taking one year to go all the way round. But here is the key fact: the Earth is tilted. It does not sit perfectly upright as it spins; instead, it leans over at a gentle angle.\n\nBecause of this tilt, as the Earth journeys around the sun, different parts of the planet lean towards the sun at different times of the year. When your part of the world is tilted towards the sun, its light strikes you more directly, the days are longer, and you have warm summer. Six months later, when your part is tilted away from the sun, its light is weaker and more slanted, the days are shorter, and you have cold winter.\n\nThis is also why the seasons are opposite in the north and south of the world. When it is summer in the north, it is winter in the south, and the other way around.\n\nSo we have seasons not because of our distance from the sun, but because our tilted Earth leans towards it and away from it as it travels around, sharing out the sunlight through the year.",
        summaryJa: "なぜ季節があるのかについて。毎年、世界は季節の巡りを進む。夏の暖かさ、秋の涼しさ、冬の寒さ、そして春の新しい芽吹きだ。多くの人は、季節が起こるのは地球が太陽に近づいたり遠ざかったりするからだと思っている。これはとてもよくある考えだが、本当ではない。本当の理由はもっと意外で、すべては傾きにまつわる。地球は太陽の周りを大きな円で進み、一周するのに一年かかる。だがここが鍵となる事実だ。地球は傾いている。回りながら完全にまっすぐ立ってはおらず、ゆるやかな角度で傾いている。この傾きのため、地球が太陽の周りを旅するにつれ、惑星の異なる部分が年の異なる時に太陽の方へ傾く。あなたの住む地域が太陽の方へ傾くと、その光がより直接当たり、日が長くなり、暖かい夏になる。六か月後、あなたの地域が太陽から離れる方へ傾くと、その光は弱くより斜めになり、日が短くなり、寒い冬になる。これはまた、世界の北と南で季節が逆な理由でもある。北が夏のとき、南は冬で、その逆もしかりだ。季節があるのは、太陽からの距離のためでなく、傾いた地球が周りを旅しながら太陽の方へ、また離れる方へ傾き、一年を通じて日光を配分するからだ。",
        quiz: [
          { q: "What is the real reason we have seasons?", options: ["The Earth is tilted as it travels around the sun", "The Earth moves closer to and further from the sun", "The sun turns off in winter"], answer: 0 },
          { q: "What happens when your part of the world is tilted towards the sun?", options: ["Sunlight strikes more directly, days are longer, and it is summer", "It becomes cold winter", "The sun disappears"], answer: 0 },
          { q: "Why are the seasons opposite in the north and south?", options: ["When one half leans towards the sun, the other leans away", "The south has no sun", "They are not actually opposite"], answer: 0 }
        ]
      }
    ]
    },
    {
    date: "2026-12-20",
    passages: [
      {
        id: "d1220-1",
        title: "Why Do Deadlines Matter?",
        level: "★★☆",
        genre: "ビジネス",
        text: "A deadline is a fixed time by which a piece of work must be finished. In school, at work, and in everyday life, we meet deadlines all the time. Many people see deadlines as stressful enemies, but in truth, deadlines are extremely useful tools. So why do they matter so much, and how can we meet them well?\n\nThe first reason deadlines matter is that they help people work together. In most companies, one person's work depends on another's. If a designer is late finishing a drawing, the person who must build from it cannot start. A shared deadline keeps everyone moving in step, like musicians keeping the same beat.\n\nDeadlines also help us keep our promises. When a company tells a customer their order will arrive on Friday, that is a kind of deadline. Meeting it builds trust; missing it disappoints people and can damage the company's good name.\n\nThere is a psychological reason too. A clear deadline helps us focus and actually get things done. Without one, a task can drift on forever, always left for \"later.\" A deadline turns a vague wish into a real plan.\n\nHow can we meet deadlines well? The secret is usually to start early and to break a big job into smaller steps, finishing a little at a time rather than rushing everything at the last minute.\n\nSo deadlines are not just pressure. They help teams work together, keep promises to others, and turn our good intentions into finished work. Used wisely, a deadline is a friend, not an enemy.",
        summaryJa: "なぜ締め切りは大切なのかについて。締め切りとは、仕事を終えねばならない決まった時刻だ。学校でも職場でも日常でも、私たちは絶えず締め切りに向き合う。多くの人は締め切りをストレスの多い敵と見るが、実は締め切りはきわめて役立つ道具だ。ではなぜそれほど大切で、どうすればうまく守れるのか。締め切りが大切な第一の理由は、人々が共に働くのを助けることだ。ほとんどの会社で、一人の仕事は別の人の仕事に依存する。設計者が図面を仕上げるのが遅れれば、それをもとに作る人は始められない。共有の締め切りは、同じ拍子を保つ音楽家のように、皆を歩調を合わせて動かし続ける。締め切りは約束を守る助けにもなる。会社が客に注文は金曜に届くと伝えれば、それは一種の締め切りだ。守れば信頼を築き、破れば人を失望させ、会社の評判を損ないうる。心理的な理由もある。明確な締め切りは、集中し実際に物事を片づける助けになる。それがないと、仕事はいつまでも漂い、常に「後で」に回される。締め切りは漠然とした願いを本当の計画に変える。どうすればうまく守れるのか。秘訣はたいてい、早く始め、大きな仕事を小さな段階に分け、最後の最後に慌てるのでなく、少しずつ仕上げることだ。締め切りは単なる圧力ではない。チームが共に働き、他者への約束を守り、良い意図を仕上がった仕事に変える助けになる。賢く使えば、締め切りは敵でなく友だ。",
        quiz: [
          { q: "Why do deadlines help people work together?", options: ["One person's work often depends on another's, so a shared deadline keeps everyone in step", "They let everyone work completely alone", "They stop all work"], answer: 0 },
          { q: "How does meeting a deadline affect trust?", options: ["Meeting it builds trust; missing it disappoints people", "Missing it builds trust", "It has no effect on trust"], answer: 0 },
          { q: "What is the secret to meeting deadlines well?", options: ["Start early and break a big job into smaller steps", "Leave everything to the last minute", "Never make a plan"], answer: 0 }
        ]
      },
      {
        id: "d1220-2",
        title: "How Is Paper Made?",
        level: "★★☆",
        genre: "テクノロジー",
        text: "We use paper every day, for books, notes, boxes, and countless other things, yet we rarely think about where it comes from or how it is made. The paper you are reading began its life as something that looks completely different: usually a tree. So how is a solid, woody tree turned into a thin, smooth, white sheet of paper?\n\nThe secret ingredient in paper is tiny threads called fibres, which are found inside wood. To make paper, these fibres must first be separated from the wood and from one another. In a paper mill, wood is cut into small chips and then broken down, by crushing and with the help of water and chemicals, into a soft, wet, mushy mixture. This grey or brown mixture of loose fibres and water is called pulp.\n\nThe pulp is then cleaned and, if white paper is wanted, treated to make it paler. Next comes the key step. The watery pulp is spread out in a very thin, even layer onto a moving screen or mesh. As it travels along, most of the water drains away or is pressed out, leaving behind a thin mat of tangled fibres.\n\nFinally, this damp sheet is pressed and dried, often passing over heated rollers. As it dries, the fibres bond tightly together, forming a strong, smooth sheet: paper.\n\nToday, a great deal of paper is also made by recycling old paper back into pulp.\n\nSo paper is really a thin, dried mat of wood fibres, a simple but clever way to turn trees into the pages of our lives.",
        summaryJa: "紙はどう作られるのかについて。私たちは毎日、本・メモ・箱その他数えきれぬものに紙を使うが、それがどこから来てどう作られるか、めったに考えない。あなたが読んでいる紙は、まったく違って見えるもの、たいてい木として生を始めた。では固い木質の木が、どうやって薄く滑らかな白い紙の一枚になるのか。紙の秘密の材料は、木の中にある繊維と呼ばれる小さな糸だ。紙を作るには、この繊維をまず木から、そして互いから分けねばならない。製紙工場で、木は小さな片に切られ、それから砕くことと水や薬品の助けで分解され、柔らかく濡れたどろどろの混合物になる。このゆるい繊維と水の灰色か茶色の混合物をパルプという。パルプはそれから洗われ、白い紙が望まれれば、淡くする処理をされる。次に鍵となる段階が来る。水っぽいパルプが、動く網やメッシュの上に、とても薄く均一な層に広げられる。進むにつれ、水の大半が排出されるか押し出され、絡み合った繊維の薄いマットが残る。最後に、この湿った紙は押され乾かされ、しばしば熱したローラーの上を通る。乾くにつれ、繊維はしっかり結びつき、強く滑らかな一枚、紙になる。今日、多くの紙は古紙をパルプに戻して再生することでも作られる。紙は実は、木の繊維の薄く乾いたマットで、木を私たちの暮らしのページに変える、単純だが巧妙な方法だ。",
        quiz: [
          { q: "What is the secret ingredient in paper?", options: ["Tiny threads called fibres, found inside wood", "Small stones", "Drops of oil"], answer: 0 },
          { q: "What is 'pulp'?", options: ["A soft, wet mixture of loose fibres and water", "A kind of dry powder", "A finished sheet of paper"], answer: 0 },
          { q: "What happens as the damp sheet is pressed and dried?", options: ["The fibres bond tightly together, forming a strong, smooth sheet", "The fibres melt into liquid", "It turns back into a tree"], answer: 0 }
        ]
      },
      {
        id: "d1220-3",
        title: "What Is a Capital City?",
        level: "★★★",
        genre: "世界情勢",
        text: "Almost every country has one city that holds a special importance above all the others: its capital city. Tokyo, London, Washington, Cairo, these names are known around the world. But what exactly makes a city a capital, and why does every nation need one?\n\nA capital city is the city chosen as the official centre of a country's government. It is the place where the most important decisions for the whole nation are made. Usually, the capital is home to the country's leaders, its parliament or other law-making body, and the main offices of the government. It is, in a sense, the beating heart of the nation's public life.\n\nBecause the capital is so important, it often hosts other key things too. The embassies of foreign countries are usually found there, so that other nations can deal directly with the government. National museums, important ceremonies, and official events are also often held in the capital.\n\nInterestingly, a capital is not always the largest or most famous city in a country. Sometimes a smaller, more central city is chosen as the capital, while a bigger city remains the centre of business or culture. A few countries have even built brand-new cities especially to serve as their capital.\n\nChoosing or moving a capital is a serious decision, because it shapes where power and attention are focused in a country.\n\nSo a capital city is the official home of a nation's government, the place where a country is run. It is a powerful symbol of the nation and the centre of its shared public life.",
        summaryJa: "首都とは何かについて。ほぼどの国にも、他のすべてより特別な重要性を持つ一つの都市がある。首都だ。東京、ロンドン、ワシントン、カイロ、この名は世界中で知られる。だが正確には何が都市を首都にし、なぜどの国も一つ必要とするのか。首都とは、国の政府の公式の中心として選ばれた都市だ。国全体のための最も重要な決定がなされる場所だ。たいてい首都は、国の指導者、議会やその他の立法機関、政府の主な役所の本拠だ。いわば、国の公共の暮らしの脈打つ心臓だ。首都はとても重要なので、しばしば他の鍵となるものも置く。外国の大使館はたいていそこにあり、他の国々が政府と直に取引できる。国立博物館、重要な式典、公式行事もしばしば首都で行われる。興味深いことに、首都は国で常に最大の、または最も有名な都市とは限らない。時にはより小さくより中心的な都市が首都に選ばれ、より大きな都市が商いや文化の中心のままであることもある。首都として役立てるため、特に真新しい都市を建てた国さえいくつかある。首都を選ぶ、あるいは移すことは重大な決定だ。国で権力と注目がどこに集まるかを形づくるからだ。首都は国の政府の公式の本拠で、国が運営される場所だ。国の強力な象徴であり、共有の公共の暮らしの中心だ。",
        quiz: [
          { q: "What is a capital city?", options: ["The city chosen as the official centre of a country's government", "Always the largest city in a country", "A city with no people"], answer: 0 },
          { q: "What is often found in a capital besides the government?", options: ["The embassies of foreign countries", "All the country's farms", "The only shops in the country"], answer: 0 },
          { q: "Is the capital always the biggest city?", options: ["No; sometimes a smaller or more central city is chosen as the capital", "Yes, always", "Only if it has a river"], answer: 0 }
        ]
      },
      {
        id: "d1220-4",
        title: "The Kimono: Japan's Traditional Dress",
        level: "★★☆",
        genre: "日本",
        text: "When people around the world picture traditional Japan, one beautiful image often comes to mind: a person wearing a kimono, a long, graceful robe wrapped elegantly around the body. The kimono is Japan's traditional dress, and although it is worn less often in everyday life today, it remains a deeply loved symbol of Japanese culture.\n\nThe word kimono originally meant simply \"a thing to wear.\" A kimono is a long robe with wide sleeves, which is wrapped around the body, with the left side folded over the right. It is not fastened with buttons or zips. Instead, it is held in place by a wide, decorative sash called an obi, which is tied around the waist, often in a beautiful knot at the back.\n\nKimonos are famous for their stunning fabrics and designs. They are often decorated with lovely patterns taken from nature, such as flowers, birds, or waves. Traditionally, the colours and patterns were chosen to match the season or the occasion, with cherry blossoms for spring, for example.\n\nToday, most people in Japan wear modern, Western-style clothes for daily life. The kimono is now usually saved for special occasions: weddings, festivals, tea ceremonies, and celebrations such as the coming-of-age day for young adults.\n\nPutting on a formal kimono correctly is a real skill, and some people need help to do it well.\n\nSo the kimono is far more than just clothing. It is a wearable piece of art and a graceful, living link to Japan's long cultural history.",
        summaryJa: "着物、日本の伝統的な衣装について。世界中の人が伝統的な日本を思い描くとき、しばしば一つの美しい像が心に浮かぶ。着物を着た人、体に優雅に巻かれた長く優美な衣だ。着物は日本の伝統的な衣装で、今日では日常であまり着られなくなったが、深く愛される日本文化の象徴であり続ける。着物という語は元来、単に「着るもの」を意味した。着物は幅広い袖を持つ長い衣で、体に巻かれ、左側を右の上に重ねる。ボタンやファスナーで留めない。代わりに、帯という幅広い飾りの帯で留められ、腰に巻かれ、しばしば背中で美しい結び目になる。着物は見事な生地と意匠で有名だ。しばしば自然から取られた美しい模様、花・鳥・波などで飾られる。伝統的に、色や模様は季節や場に合わせて選ばれ、例えば春には桜だ。今日、日本のほとんどの人は日常に現代的な洋服を着る。着物は今、たいてい特別な場に取っておかれる。結婚式、祭り、茶会、そして若者の成人の日のような祝いだ。正式な着物を正しく着るのは本当の技で、うまく着るのに助けが要る人もいる。着物は単なる衣服をはるかに超える。着られる芸術作品であり、日本の長い文化の歴史への優美で生きたつながりだ。",
        quiz: [
          { q: "How is a kimono held in place?", options: ["By a wide, decorative sash called an obi, tied around the waist", "By buttons and zips", "By a belt of metal"], answer: 0 },
          { q: "What were the colours and patterns traditionally chosen to match?", options: ["The season or the occasion", "The person's age only", "The day of the week"], answer: 0 },
          { q: "When do most people in Japan wear kimonos today?", options: ["For special occasions such as weddings, festivals, and celebrations", "Every single day for work", "Only while sleeping"], answer: 0 }
        ]
      },
      {
        id: "d1220-5",
        title: "Why Does Bread Rise?",
        level: "★★☆",
        genre: "科学・カルチャー",
        text: "A loaf of bread is a small, everyday miracle. It begins as a flat, heavy lump of dough, made mostly from flour and water, yet it comes out of the oven light, soft, and full of tiny holes. Something has made it puff up and grow. So what is the secret that makes bread rise?\n\nThe answer, in most bread, is a tiny living thing called yeast. Yeast is a microscopic organism, far too small to see, but it is alive, and like all living things, it needs to eat. When yeast is mixed into dough, it begins to feed on the natural sugars found in the flour.\n\nAs the yeast eats, it produces a gas called carbon dioxide, the same gas we breathe out. This gas cannot escape easily from the thick, stretchy dough. Instead, it gets trapped inside, forming thousands of tiny bubbles. As more and more gas is made, these bubbles grow, and the whole lump of dough slowly swells and rises, like a balloon being gently blown up from the inside.\n\nThis is why bakers leave their dough in a warm place for a while before baking: they are giving the yeast time to do its work.\n\nThen, in the heat of the oven, the dough is baked firm, trapping all those airy bubbles in place forever. That is what gives good bread its light, soft texture.\n\nSo bread rises thanks to tiny living yeast, which fills the dough with gas, turning a heavy lump into a light and delicious loaf.",
        summaryJa: "なぜパンは膨らむのかについて。一斤のパンは小さな日常の奇跡だ。主に小麦粉と水から作られた平たく重い生地の塊として始まるのに、軽く柔らかく小さな穴でいっぱいになってオーブンから出てくる。何かがそれを膨らませ大きくした。ではパンを膨らませる秘密は何か。ほとんどのパンで、答えは酵母という小さな生き物だ。酵母は顕微鏡でしか見えない微生物で、見るにはあまりに小さいが生きており、すべての生き物と同じく食べる必要がある。酵母が生地に混ぜられると、小麦粉にある天然の糖を食べ始める。酵母は食べるにつれ、二酸化炭素という気体を作る。私たちが吐き出すのと同じ気体だ。この気体は、厚く伸びる生地から容易には逃げられない。代わりに中に閉じ込められ、何千もの小さな泡を作る。ますます多くの気体が作られるにつれ、この泡は育ち、生地の塊全体がゆっくり膨らみ上がる。内側からそっと膨らまされる風船のように。だからパン職人は焼く前にしばらく生地を暖かい場所に置く。酵母に仕事をする時間を与えているのだ。それからオーブンの熱で、生地はしっかり焼かれ、その空気を含んだ泡すべてを永遠にその場に閉じ込める。それが良いパンに軽く柔らかな食感を与える。パンが膨らむのは小さな生きた酵母のおかげで、酵母が生地を気体で満たし、重い塊を軽くおいしい一斤に変える。",
        quiz: [
          { q: "What is the secret that makes most bread rise?", options: ["A tiny living thing called yeast", "A kind of metal powder", "Cold water only"], answer: 0 },
          { q: "What does the yeast produce as it eats the sugars in the flour?", options: ["A gas called carbon dioxide", "Liquid oil", "Light"], answer: 0 },
          { q: "Why do bakers leave dough in a warm place before baking?", options: ["To give the yeast time to do its work and make gas", "To freeze the dough", "To remove all the air"], answer: 0 }
        ]
      }
    ]
    },
    {
    date: "2026-12-19",
    passages: [
      {
        id: "d1219-1",
        title: "How Are People Paid? Salary and Wages",
        level: "★★☆",
        genre: "ビジネス",
        text: "When people go to work, they expect to be paid. But did you know that there are different ways in which a person can be paid for their work? The two most common methods are called a wage and a salary. Though both mean money for work, they are organised quite differently, and understanding the difference is useful for anyone who works.\n\nA wage usually means being paid for each hour that you work. A worker paid a wage might earn, for example, a certain amount of money for every hour. If they work more hours, they earn more; if they work fewer, they earn less. Wages are common in jobs where the hours can change from week to week, such as in shops or restaurants.\n\nA salary is different. A salaried worker is paid a fixed amount for the year, usually divided into equal monthly payments. It does not matter if one week is a little busier than another; the payment stays the same. Salaries are common in office jobs and professional roles.\n\nEach way has its advantages. A salary gives a worker a steady, predictable income, which makes it easier to plan their spending. A wage can reward people directly for working extra hours.\n\nBesides their basic pay, workers may also receive other things, such as a bonus for good work, or paid holidays.\n\nSo a wage and a salary are two different ways of turning work into money. Knowing which one a job offers, and how it works, helps a worker understand exactly what they will earn.",
        summaryJa: "人はどう給料を受け取るのか、給与と賃金について。人は働きに行くとき、給料を受け取ることを期待する。だが、働きに対して支払われる仕方に異なるものがあると知っていただろうか。最も一般的な二つの方法は、賃金と給与と呼ばれる。どちらも働きへのお金を意味するが、かなり違った仕組みで、違いを理解することは働く誰にとっても役立つ。賃金はたいてい、働いた各時間に対して支払われることを意味する。賃金で支払われる労働者は、例えば一時間ごとに一定の金額を稼ぐ。より多くの時間働けばより多く稼ぎ、少なければ少なく稼ぐ。賃金は、店や飲食店など、時間が週ごとに変わりうる仕事で一般的だ。給与は違う。給与制の労働者は年単位で固定された額を支払われ、たいてい等しい月々の支払いに分けられる。ある週が別の週より少し忙しくても関係ない。支払いは同じままだ。給与は事務仕事や専門職で一般的だ。どちらの仕方にも利点がある。給与は労働者に安定した予測できる収入を与え、支出を計画しやすくする。賃金は、余分に働くことに人に直に報いられる。基本の給料のほか、労働者は、良い働きへの賞与や有給休暇など、他のものも受け取るかもしれない。賃金と給与は、働きをお金に変える二つの異なる仕方だ。仕事がどちらを提供し、どう働くか知ることは、労働者が正確に何を稼ぐか理解する助けになる。",
        quiz: [
          { q: "What does being paid a 'wage' usually mean?", options: ["Being paid for each hour that you work", "Being paid the same fixed amount no matter the hours", "Being paid only once a year"], answer: 0 },
          { q: "How is a 'salary' usually organised?", options: ["A fixed amount for the year, divided into equal monthly payments", "A different amount every single day", "Only paid when the worker asks"], answer: 0 },
          { q: "What is one advantage of a salary?", options: ["It gives a steady, predictable income that is easier to plan around", "It changes wildly every week", "It can never be planned for"], answer: 0 }
        ]
      },
      {
        id: "d1219-2",
        title: "How Does an Escalator Work?",
        level: "★★☆",
        genre: "テクノロジー",
        text: "In shopping centres, train stations, and airports, escalators carry streams of people smoothly up and down between floors, without anyone having to climb a single step. An escalator is simply a moving staircase. But how does a solid staircase move, and how do its steps magically appear at the bottom and flatten out at the top?\n\nThe heart of an escalator is a long loop of steps joined together, rather like a giant chain. This chain of steps runs in a continuous loop: the steps you stand on travel up (or down) on the side you can see, then, at the end, they turn and travel back on the hidden side, underneath, before coming around again. A powerful electric motor drives this loop, keeping the steps moving steadily.\n\nThe clever part is what happens at the top and bottom. If the steps stayed as steps all the way, it would be very difficult and dangerous to step on and off. To solve this, the steps are designed so that, as they reach the top or bottom, they slide together and flatten out, forming a smooth, flat surface like a moving walkway. This gives you a moment to step on or off safely before the steps rise up again.\n\nThe handrail moves too, at the same speed as the steps, so that you can hold on steadily as you ride.\n\nSo an escalator is a clever loop of moving steps, driven by a motor and flattening at each end, carrying us effortlessly from floor to floor.",
        summaryJa: "エスカレーターはどう働くのかについて。商業施設、駅、空港で、エスカレーターは人の流れを階の間で滑らかに上下に運ぶ。誰も一段も登らずに。エスカレーターは単に動く階段だ。だが固い階段はどう動き、その段はどうやって魔法のように下に現れ、上で平らになるのか。エスカレーターの心臓は、つながれた段の長い輪で、巨大な鎖のようなものだ。この段の鎖は切れ目のない輪で動く。あなたが立つ段は、見える側を上へ（または下へ）進み、端で向きを変え、下の隠れた側を戻り、また回ってくる。強力な電動モーターがこの輪を動かし、段を着実に動かし続ける。巧妙な部分は、上と下で起こることだ。段が最後まで段のままなら、乗り降りは非常に難しく危険だろう。これを解くため、段は、上や下に達すると、互いに滑り合わさって平らになり、動く歩道のような滑らかで平らな面を作るよう設計されている。これが、段がまた立ち上がる前に、安全に乗り降りする一瞬を与える。手すりも動き、段と同じ速さで動くので、乗っている間しっかりつかまれる。エスカレーターは、モーターで動かされ各端で平らになる、動く段の巧妙な輪で、私たちを楽々と階から階へ運ぶ。",
        quiz: [
          { q: "What is at the heart of an escalator?", options: ["A long loop of steps joined together, driven by a motor", "A pool of water", "A large magnet"], answer: 0 },
          { q: "What happens to the steps at the top and bottom?", options: ["They slide together and flatten out to form a smooth surface", "They disappear completely", "They stack up into a pile"], answer: 0 },
          { q: "What does the handrail do?", options: ["It moves at the same speed as the steps so you can hold on steadily", "It stays completely still", "It moves much faster than the steps"], answer: 0 }
        ]
      },
      {
        id: "d1219-3",
        title: "Why Do Countries Have Governments?",
        level: "★★★",
        genre: "世界情勢",
        text: "Every country in the world has a government. We hear about governments in the news every day, but have you ever stopped to ask why they exist at all? Why does a nation of millions of people need a group of leaders to run it? The answer becomes clear when we imagine what life might be like with no government at all.\n\nWhen many millions of people live together in one country, countless problems and needs arise that no single person or family can solve alone. Who will build and repair the roads that everyone uses? Who will run schools and hospitals? Who will make sure the water is safe to drink? Who will protect people from crime, or help them after a disaster? A government exists to take care of these shared needs.\n\nTo do this, a government does a few key things. First, it makes laws, the rules that everyone must follow so that people can live together safely and fairly. Second, it provides public services, such as roads, schools, and safety, which are paid for through taxes. Third, it settles disagreements and keeps order, so that problems are solved peacefully rather than through fighting.\n\nGovernments come in many forms, and countries choose their leaders in different ways. People do not always agree with their government's decisions, and debating those decisions is a normal part of public life.\n\nSo a country has a government to manage the needs that a huge group of people share. It is how millions of strangers can live together in a single, organised society.",
        summaryJa: "なぜ国には政府があるのかについて。世界のどの国にも政府がある。毎日ニュースで政府のことを聞くが、なぜそれが存在するのか、立ち止まって尋ねたことはあるだろうか。なぜ何百万もの人の国を運営するのに、指導者の集団が要るのか。政府がまったくない暮らしがどんなものか想像すると、答えははっきりする。何百万もの人が一つの国で共に暮らすと、一人の人や一家では解けない、数えきれぬ問題や必要が生じる。皆が使う道路を誰が造り直すのか。学校や病院を誰が運営するのか。水が安全に飲めるよう誰が確かめるのか。犯罪から人を守り、災害の後に助けるのは誰か。政府はこの共有の必要を世話するために存在する。そのため、政府はいくつかの鍵となることをする。第一に法律、つまり人々が安全に公平に共に暮らせるよう皆が従わねばならない規則を作る。第二に、道路・学校・安全などの公共サービスを提供し、これは税金で賄われる。第三に、対立を収め秩序を保ち、問題が争いでなく平和に解かれるようにする。政府は多くの形をとり、国々は様々な仕方で指導者を選ぶ。人々は政府の決定に常に賛成するわけではなく、その決定を論じることは公共の暮らしの普通の一部だ。国に政府があるのは、巨大な人の集団が共有する必要を管理するためだ。何百万もの見知らぬ者同士が、一つの組織された社会で共に暮らせる仕組みだ。",
        quiz: [
          { q: "Why does a country need a government?", options: ["To take care of shared needs that no single person can solve alone", "Because governments are fun to watch", "To make life more difficult"], answer: 0 },
          { q: "What is one key thing a government does?", options: ["Makes laws so people can live together safely and fairly", "Builds nothing and makes no rules", "Keeps all services secret"], answer: 0 },
          { q: "How are public services such as roads and schools paid for?", options: ["Through taxes", "They are always free to provide", "By selling the roads"], answer: 0 }
        ]
      },
      {
        id: "d1219-4",
        title: "Tatami: The Traditional Japanese Floor",
        level: "★★☆",
        genre: "日本",
        text: "When you step into a traditional Japanese room, you may notice that the floor is not made of wood or carpet, but of large, firm mats with a soft, grassy smell. These are tatami mats, and for many centuries they have been the traditional flooring of Japanese homes. To this day, many houses keep at least one tatami room.\n\nA tatami mat is made from natural materials. Traditionally, it has a thick, firm core, which is then covered with a woven surface made from a kind of soft rush grass. This gives the mat its gentle green colour when new, its pleasant natural smell, and a surface that is firm but softer than a wooden floor. The edges are usually finished with a band of cloth.\n\nTatami mats come in a standard rectangular shape and size, and this has led to an interesting custom. In Japan, the size of a room is often measured not in metres, but by the number of tatami mats that would fit inside it. People might speak of a \"six-mat room,\" and everyone understands roughly how big that is.\n\nLiving with tatami shapes how a room is used. People usually remove their shoes and may sit or even sleep directly on the mats, so the floor is kept very clean.\n\nSo tatami is far more than simple flooring. With its natural materials, calm colour, and gentle smell, it is a quiet, comfortable foundation of the traditional Japanese home, shaping the very feel of the rooms we live in.",
        summaryJa: "畳、日本の伝統的な床について。伝統的な日本の部屋に足を踏み入れると、床が木やカーペットでなく、柔らかな草の匂いのする大きくしっかりした敷物でできていることに気づくかもしれない。これが畳で、何世紀もの間、日本の家の伝統的な床だった。今日でも、多くの家は少なくとも一つの畳の部屋を保つ。畳は自然の材料から作られる。伝統的に、厚くしっかりした芯があり、それが一種の柔らかいイグサから作られた織りの表面で覆われる。これが新しいときの優しい緑の色、心地よい自然な匂い、そして木の床より柔らかいがしっかりした面を与える。縁はたいてい布の帯で仕上げられる。畳は標準の長方形の形と大きさで作られ、これが面白い習慣を生んだ。日本では、部屋の広さがしばしばメートルでなく、中に収まる畳の枚数で測られる。人々は「六畳間」と言い、皆それがおおよそどれくらいの広さか分かる。畳とともに暮らすことは、部屋の使い方を形づくる。人々はたいてい靴を脱ぎ、畳に直に座ったり眠ったりさえするので、床はとても清潔に保たれる。畳は単純な床をはるかに超える。自然の材料、穏やかな色、優しい匂いで、伝統的な日本の家の静かで心地よい土台であり、私たちが暮らす部屋の感じそのものを形づくる。",
        quiz: [
          { q: "What is a tatami mat's surface traditionally made from?", options: ["A woven covering made from a kind of soft rush grass", "Plastic sheets", "Thin metal"], answer: 0 },
          { q: "How is the size of a room often measured in Japan?", options: ["By the number of tatami mats that would fit inside it", "By its weight", "By how many windows it has"], answer: 0 },
          { q: "How does living with tatami shape how a room is used?", options: ["People remove their shoes and may sit or sleep on the mats, keeping the floor clean", "People wear heavy boots indoors", "People never enter the room"], answer: 0 }
        ]
      },
      {
        id: "d1219-5",
        title: "How Does Our Memory Work?",
        level: "★★☆",
        genre: "科学・カルチャー",
        text: "Think of your favourite song, the face of a friend, or what you ate for breakfast. In an instant, your mind can bring back all of these. This amazing ability to store and recall information is called memory, and it is one of the most important things the human brain does. But how does our memory actually work?\n\nScientists often describe memory as having different stages. First, there is short-term memory. This holds a small amount of information for just a short time, perhaps a few seconds, such as a phone number you are about to dial. Short-term memory is like a small desk: useful, but with very limited space, and things on it are quickly cleared away.\n\nIf a piece of information is important, or if we go over it again and again, it can pass into long-term memory. This is the brain's vast, lasting store, where memories can stay for years or even a whole lifetime. Here the brain keeps everything from facts and skills to the events of our lives.\n\nHow do we move things into long-term memory? Repetition helps a great deal; this is why practising something again and again helps you remember it. Sleep is also very important, as the brain uses sleep to sort through the day and strengthen important memories.\n\nMemory is not perfect, however. We forget things, and our memories can even change over time.\n\nSo memory is the brain's remarkable system for storing and recalling our experiences, a living library that holds who we are and everything we have learned.",
        summaryJa: "記憶はどう働くのかについて。好きな歌、友人の顔、朝食に食べたものを思い浮かべよう。一瞬で、心はこれらすべてを呼び戻せる。情報を蓄え呼び出すこの驚くべき能力を記憶といい、人間の脳がする最も重要なことの一つだ。だが記憶は実際どう働くのか。科学者はしばしば記憶を異なる段階があるものとして説明する。まず、短期記憶がある。これは少量の情報をほんの短い間、おそらく数秒だけ保つ。今まさにかけようとする電話番号などだ。短期記憶は小さな机のようだ。役立つが、場所がとても限られ、その上のものは素早く片づけられる。情報が重要であれば、あるいは何度も繰り返せば、長期記憶に移れる。これは脳の広大で持続する蓄えで、記憶は何年も、あるいは一生さえとどまれる。ここで脳は、事実や技能から人生の出来事まで、すべてを保つ。どうやって長期記憶に移すのか。繰り返しが大いに助ける。だから何かを何度も練習すると覚える助けになる。睡眠もとても重要で、脳は睡眠を使ってその日を整理し、重要な記憶を強める。だが記憶は完璧ではない。私たちは物事を忘れ、記憶は時とともに変わりさえする。記憶は、経験を蓄え呼び出す脳の注目すべき仕組みで、私たちが誰か、学んだすべてを保つ、生きた図書館だ。",
        quiz: [
          { q: "What does short-term memory do?", options: ["Holds a small amount of information for just a short time", "Stores memories for a whole lifetime", "Controls the heartbeat"], answer: 0 },
          { q: "What helps move information into long-term memory?", options: ["Repetition — going over it again and again", "Forgetting it immediately", "Never thinking about it"], answer: 0 },
          { q: "Why is sleep important for memory?", options: ["The brain uses sleep to sort through the day and strengthen important memories", "Sleep erases all memories", "Sleep has no effect on memory"], answer: 0 }
        ]
      }
    ]
    },
    {
    date: "2026-12-18",
    passages: [
      {
        id: "d1218-1",
        title: "What Is a Bank?",
        level: "★★☆",
        genre: "ビジネス",
        text: "Almost everyone uses a bank, but few people stop to think about what a bank actually is and how it works. A bank is a business, but a very special one. Its main job is to look after people's money and to help money move safely around the economy.\n\nThe most familiar role of a bank is to keep our money safe. Instead of hiding cash at home, where it could be lost or stolen, people deposit their money in a bank. The bank keeps it secure, and the money can be taken out again whenever it is needed. Banks also make paying easy, through cards and electronic transfers, so we do not have to carry large amounts of cash.\n\nBut here is the clever part of how banks work. The bank does not simply lock all the deposited money away in a safe. Instead, it lends much of it out to other people and businesses who need it, for example, to buy a house or to start a company. These borrowers pay the money back over time, along with an extra charge called interest.\n\nThis lending is very useful for the whole economy, because it allows people and businesses to do things they could not afford all at once. The bank earns money from the interest on these loans, which is part of how it makes a profit.\n\nSo a bank is much more than a safe box for money. It keeps our money secure, makes payments easy, and, by carefully lending money to others, it helps the whole economy to grow.",
        summaryJa: "銀行とは何かについて。ほぼ誰もが銀行を使うが、銀行が実際何で、どう働くか、立ち止まって考える人は少ない。銀行は商いだが、とても特別なものだ。その主な仕事は、人々のお金を世話し、お金が経済の中を安全に動くのを助けることだ。銀行の最もなじみのある役割は、私たちのお金を安全に保つことだ。失くしたり盗まれたりしうる家に現金を隠す代わりに、人々はお金を銀行に預ける。銀行はそれを安全に保ち、必要なときいつでもまた引き出せる。銀行はカードや電子送金で支払いも容易にし、大金を持ち歩かずに済む。だがここが銀行の働きの巧妙な部分だ。銀行は預けられたお金をすべて金庫にただしまい込むのではない。代わりに、その多くを、それを必要とする他の人や会社に貸し出す。例えば家を買ったり会社を始めたりするために。この借り手は、利子と呼ばれる追加の料金とともに、時をかけてお金を返す。この貸し出しは経済全体にとても役立つ。人や会社が一度には払えないことをできるようにするからだ。銀行はこの融資の利子からお金を稼ぎ、それが利益を上げる仕方の一部だ。銀行はお金の金庫をはるかに超える。私たちのお金を安全に保ち、支払いを容易にし、他者に注意深くお金を貸すことで、経済全体の成長を助ける。",
        quiz: [
          { q: "What is the most familiar role of a bank?", options: ["To keep people's money safe", "To sell food", "To build roads"], answer: 0 },
          { q: "What does a bank do with much of the money people deposit?", options: ["It lends much of it to other people and businesses who need it", "It locks all of it away forever", "It burns it"], answer: 0 },
          { q: "What is 'interest' in the passage?", options: ["An extra charge borrowers pay back along with the money they borrowed", "A kind of free gift", "The name of a bank"], answer: 0 }
        ]
      },
      {
        id: "d1218-2",
        title: "How Does a Mirror Work?",
        level: "★★☆",
        genre: "テクノロジー",
        text: "Every morning, millions of people look into a mirror to check their appearance. A mirror shows us a clear, detailed picture of ourselves and the world around us. It seems completely ordinary, yet a mirror is doing something quite clever with light. So how does a simple piece of glass show us such a perfect reflection?\n\nTo understand a mirror, we first need to know that we see things because of light. Light from the sun or a lamp bounces off the objects around us and travels into our eyes, and that is how we see them. Most everyday surfaces are slightly rough, so they scatter this light in all directions. That is why you cannot see your reflection in a normal wall or a piece of wood.\n\nA mirror is different because it is extremely smooth and shiny. A typical mirror is made of a sheet of very flat glass with a thin layer of shiny metal coated onto the back. When light hits this smooth surface, it does not scatter. Instead, it bounces back in a neat, organised way, keeping the same pattern it had when it arrived.\n\nBecause the light bounces back without being jumbled up, the pattern of light that entered your eyes forms a clear image. So when you look in a mirror, the light that left your face travels to the mirror and bounces straight back to your eyes, showing you a picture of yourself.\n\nSo a mirror works simply by being smooth enough to reflect light in an orderly way, turning bouncing light into a perfect image.",
        summaryJa: "鏡はどう働くのかについて。毎朝、何百万もの人が身なりを確かめるため鏡をのぞく。鏡は、自分と周りの世界の、はっきりした詳細な絵を見せる。まったく普通に思えるが、鏡は光でかなり巧妙なことをしている。では単純なガラスの一片は、どうやってそんな完璧な反射を見せるのか。鏡を理解するには、まず、私たちが物を見るのは光のおかげだと知る必要がある。太陽やランプの光が周りの物に跳ね返り、目に入ってくる。そうして私たちはそれを見る。ほとんどの日常の表面はわずかに粗いので、この光をあらゆる方向に散らす。だから普通の壁や木の片には自分の姿が映らない。鏡は違う。非常に滑らかで光っているからだ。典型的な鏡は、とても平らなガラスの板の裏に、薄い光る金属の層が塗られてできている。光がこの滑らかな表面に当たると、散らない。代わりに、きちんと整った仕方で跳ね返り、届いたときと同じ型を保つ。光が乱されずに跳ね返るので、目に入った光の型がはっきりした像を結ぶ。だから鏡を見ると、顔を離れた光が鏡へ進み、まっすぐ目に跳ね返り、自分の絵を見せる。鏡は、光を整然と反射するほど滑らかであることで働き、跳ね返る光を完璧な像に変える。",
        quiz: [
          { q: "Why can't you see your reflection in a normal wall?", options: ["Its slightly rough surface scatters light in all directions", "Walls absorb all light", "Walls are too shiny"], answer: 0 },
          { q: "What is a typical mirror made of?", options: ["Very flat glass with a thin layer of shiny metal on the back", "Solid wood", "Thick cloth"], answer: 0 },
          { q: "What does a smooth mirror do to light that hits it?", options: ["It bounces the light back in a neat, organised way, keeping its pattern", "It jumbles the light up completely", "It makes the light disappear"], answer: 0 }
        ]
      },
      {
        id: "d1218-3",
        title: "Why Does the World Have Different Time Zones?",
        level: "★★★",
        genre: "世界情勢",
        text: "Imagine calling a friend in a faraway country, only to wake them in the middle of the night, because while it is afternoon for you, it is 3 a.m. for them. This happens because of time zones: different parts of the world keep different times. But why can the whole world not simply share one single time?\n\nThe reason lies in the turning of the Earth. Our planet is a giant ball that spins around once a day. Because of this, the sun can only shine on one half of the Earth at a time. When it is bright daytime where you live, it is dark night on the opposite side of the planet. It would make no sense for a clock to say 12 noon in a place where the sun is shining and also in a place where it is the middle of the night.\n\nSo, long ago, the world was divided into a series of time zones, like great stripes running from the North Pole to the South Pole. As you travel across them, the clock changes by about an hour in each zone. This clever system means that, almost everywhere, the clock roughly matches the sun: morning when the sun rises, noon when it is high, and night when it is dark.\n\nFor this to work, the countries of the world had to agree on the system together, deciding where the zones begin and end.\n\nSo the world has different time zones because the Earth is round and spinning, and keeping our clocks in step with the sun requires us all to share a clever, agreed plan.",
        summaryJa: "なぜ世界には異なる時間帯があるのかについて。遠い国の友人に電話して、真夜中に起こしてしまうと想像しよう。あなたには午後でも、相手には午前3時だからだ。これは時間帯のために起こる。世界の異なる場所が異なる時刻を保つのだ。だがなぜ世界全体が単に一つの時刻を共有できないのか。理由は地球の回転にある。私たちの惑星は、一日に一度回る巨大な球だ。このため、太陽は一度に地球の半分しか照らせない。あなたの住む所が明るい昼のとき、惑星の反対側は暗い夜だ。太陽が照る場所と、真夜中の場所の両方で、時計が正午を指すのは筋が通らない。だから昔、世界は一連の時間帯に分けられた。北極から南極まで走る大きな縞のように。それらを越えて旅すると、時計は各帯で約一時間変わる。この巧妙な仕組みは、ほぼどこでも時計がおおよそ太陽と合うことを意味する。太陽が昇れば朝、高ければ正午、暗ければ夜だ。これが働くため、世界の国々は仕組みに共に合意し、帯がどこで始まり終わるか決めねばならなかった。世界に異なる時間帯があるのは、地球が丸く回っているからで、時計を太陽と歩調を合わせ続けるには、私たち皆が巧妙な、合意された計画を分かち合う必要がある。",
        quiz: [
          { q: "Why can't the whole world share one single time?", options: ["The spinning Earth means it is day on one side and night on the other", "Clocks are too expensive", "Everyone wants a different time"], answer: 0 },
          { q: "What are time zones compared to in the passage?", options: ["Great stripes running from the North Pole to the South Pole", "Small circles around cities", "Lines under the sea"], answer: 0 },
          { q: "What does the time-zone system achieve?", options: ["Almost everywhere, the clock roughly matches the sun", "It makes every place dark at once", "It stops the Earth from spinning"], answer: 0 }
        ]
      },
      {
        id: "d1218-4",
        title: "Ikebana: The Japanese Art of Flower Arranging",
        level: "★★☆",
        genre: "日本",
        text: "In many parts of the world, arranging flowers means gathering a big, colourful bunch and placing them in a vase. In Japan, however, flower arranging has been raised to a thoughtful and disciplined art form, known as ikebana. The word can be translated as \"making flowers come alive,\" and that is exactly what this art tries to do.\n\nIkebana is very different from a simple bouquet. Rather than packing in as many flowers as possible, an ikebana arrangement often uses only a few carefully chosen stems, leaves, and branches. The aim is not to fill space, but to create a beautiful sense of balance, shape, and harmony.\n\nA key idea in ikebana is the importance of empty space. The spaces between the flowers and branches are considered just as important as the flowers themselves. This empty space gives the arrangement a feeling of calm and lets each part be truly seen. Lines, angles, and the natural shapes of the plants all play a vital role.\n\nCreating ikebana is a quiet, almost meditative activity. The arranger works slowly and with great care, paying close attention to each stem and to the arrangement as a whole. In this way, ikebana is not only about making something beautiful, but also about calming and focusing the mind.\n\nIkebana has been practised in Japan for centuries and is still loved and studied today.\n\nSo ikebana is far more than putting flowers in a vase. It is a peaceful art of balance and simplicity, finding deep beauty in just a few stems and the quiet space around them.",
        summaryJa: "生け花、日本の花を生ける芸術について。世界の多くの地域で、花を生けるとは、大きく色とりどりの束を集めて花瓶に入れることを意味する。だが日本では、花を生けることは、生け花として知られる思慮深く鍛錬された芸術の形に高められてきた。この語は「花を生き生きとさせる」と訳せ、まさにこの芸術が試みることだ。生け花は単純な花束とはまるで違う。できるだけ多くの花を詰め込むのでなく、生け花の作品はしばしば、注意深く選ばれた数本の茎・葉・枝だけを使う。目的は空間を満たすことでなく、美しい均衡・形・調和の感覚を作ることだ。生け花の鍵となる考えは、空いた空間の重要性だ。花と枝の間の空間は、花そのものと同じくらい重要と考えられる。この空いた空間が作品に静けさの感覚を与え、各部分が真に見られるようにする。線、角度、植物の自然な形、すべてが不可欠な役割を果たす。生け花を作ることは、静かで、ほとんど瞑想的な活動だ。生ける人はゆっくり大きな心遣いで働き、各茎と作品全体に細やかに注意を払う。こうして生け花は、美しい何かを作るだけでなく、心を静め集中させることでもある。生け花は日本で何世紀も行われ、今も愛され学ばれている。生け花は花瓶に花を入れることをはるかに超える。均衡と簡素の平和な芸術で、ほんの数本の茎とその周りの静かな空間に深い美を見出す。",
        quiz: [
          { q: "How is ikebana different from a simple bouquet?", options: ["It often uses only a few carefully chosen stems to create balance and harmony", "It uses as many flowers as possible", "It uses no plants at all"], answer: 0 },
          { q: "What is considered just as important as the flowers in ikebana?", options: ["The empty space between the flowers and branches", "The size of the room", "The price of the vase"], answer: 0 },
          { q: "Besides making something beautiful, what else is ikebana about?", options: ["Calming and focusing the mind", "Working as fast as possible", "Making a loud display"], answer: 0 }
        ]
      },
      {
        id: "d1218-5",
        title: "How Clever Are Crows?",
        level: "★★☆",
        genre: "科学・カルチャー",
        text: "When we think of clever animals, we often picture dolphins or chimpanzees. But some of the most intelligent creatures on Earth are birds, in particular the crow and its close relative, the raven. These common black birds, often ignored as they hop around our streets, have surprised scientists again and again with just how clever they can be.\n\nOne of the most amazing things about crows is their ability to use tools. In the wild, some crows bend twigs or pieces of wire into little hooks, which they use to pull insects out of narrow holes. Making and using a tool to solve a problem is a skill once thought to belong only to humans and a few apes.\n\nCrows also have excellent memories. Studies have shown that crows can remember the faces of individual humans for years, recognising a particular person who once treated them badly, or well. They can also remember places and events in great detail.\n\nOn top of this, crows are clever problem-solvers. In experiments, they have worked out how to complete puzzles with several steps to reach a reward, showing a kind of planning and reasoning that is rare in the animal world.\n\nCrows are also very social, living in groups and even seeming to share information with one another.\n\nSo the next time you see a crow watching you from a wall, remember that behind those dark eyes is one of nature's cleverest minds, a problem-solver, a tool-user, and a bird that may well remember your face.",
        summaryJa: "カラスはどれほど賢いのかについて。賢い動物と考えるとき、私たちはよくイルカやチンパンジーを思い描く。だが地球で最も知能の高い生き物のいくつかは鳥、とりわけカラスとその近縁のワタリガラスだ。街を跳ね回るのをよく無視される、このありふれた黒い鳥は、どれほど賢くなれるかで、科学者を何度も驚かせてきた。カラスの最も驚くべきことの一つは、道具を使う能力だ。野生で、一部のカラスは小枝や針金を小さな鉤に曲げ、それで狭い穴から昆虫を引き出す。問題を解くため道具を作り使うことは、かつて人間と少数の類人猿だけのものと思われた技だ。カラスは優れた記憶力も持つ。研究は、カラスが個々の人間の顔を何年も覚え、かつて悪く、あるいはよく接した特定の人を見分けられると示した。場所や出来事も細部まで覚えられる。その上、カラスは賢い問題解決者だ。実験で、報酬に達するのに数段階ある難問を解く方法を見つけ出し、動物の世界で稀な、一種の計画と推論を示した。カラスはとても社会的でもあり、群れで暮らし、互いに情報を分かち合うようにさえ見える。次に塀からあなたを見ているカラスを見たら、あの暗い目の奥に、自然の最も賢い心の一つ、問題解決者、道具使い、そしてあなたの顔を覚えているかもしれない鳥がいると思い出そう。",
        quiz: [
          { q: "What amazing ability do some crows show in the wild?", options: ["Using tools, such as bending twigs into hooks to reach insects", "Flying to the Moon", "Speaking human languages"], answer: 0 },
          { q: "What have studies shown about crows' memories?", options: ["They can remember individual human faces for years", "They forget everything in a day", "They cannot see faces at all"], answer: 0 },
          { q: "What did crows show in problem-solving experiments?", options: ["A kind of planning and reasoning, completing puzzles with several steps", "That they cannot solve any problems", "That they only act by luck"], answer: 0 }
        ]
      }
    ]
    },
    {
    date: "2026-12-17",
    passages: [
      {
        id: "d1217-1",
        title: "What Is Investing?",
        level: "★★☆",
        genre: "ビジネス",
        text: "Most people know that it is wise to save money, to keep it safe for the future. But money that simply sits in a box does not grow; in fact, over many years, rising prices can slowly make it worth less. This is where another powerful idea comes in: investing. Investing is a way of making your money work for you, so that it can grow over time.\n\nWhen you invest, you use your money to buy something that you hope will become more valuable, or that will earn you more money, in the future. For example, a person might invest by buying a small share of a company. If the company does well and grows, the value of their share grows too, and they can later sell it for more than they paid.\n\nPeople invest in many different things, such as parts of companies, property, or even their own education and skills, which can help them earn more.\n\nHowever, investing is different from saving in one important way: it involves risk. While savings in a bank are usually very safe, an investment can go down in value as well as up. The company you invested in might do badly. This is the trade-off: investing offers the chance of greater growth, but with more risk.\n\nBecause of this, wise investors are careful. They learn before they invest, and they often spread their money across several different things, so that one failure does not cost them everything.\n\nSo investing is putting your money to work, accepting some risk in the hope of greater reward over time.",
        summaryJa: "投資とは何かについて。ほとんどの人は、お金を貯めるのが賢いと知っている。将来のために安全に保つためだ。だが単に箱に入っているお金は増えない。実際、長い年月をかけ、物価の上昇がゆっくりその価値を下げうる。ここで別の強力な考えが登場する。投資だ。投資は、お金に自分のために働いてもらい、時とともに増やせるようにする方法だ。投資するとき、将来より価値が高くなる、あるいはより多くのお金を稼いでくれると期待するものを、お金を使って買う。例えば、会社の小さな持ち分を買って投資するかもしれない。会社がうまくいって成長すれば、持ち分の価値も増え、後で払ったより高く売れる。人々は、会社の一部、不動産、さらには自分の教育や技能など、多くの異なるものに投資する。技能は、より多く稼ぐ助けになりうる。だが投資は一つの重要な点で貯蓄と違う。危険を伴う。銀行の貯蓄はたいていとても安全だが、投資は価値が上がるだけでなく下がりもしうる。投資した会社がうまくいかないかもしれない。これが引き換えだ。投資はより大きな成長の機会を与えるが、より多くの危険を伴う。このため、賢い投資家は慎重だ。投資の前に学び、しばしばお金をいくつかの異なるものに分け、一つの失敗ですべてを失わないようにする。投資は、お金を働かせ、時とともにより大きな報酬を望んでいくらかの危険を受け入れることだ。",
        quiz: [
          { q: "What is investing?", options: ["Using your money to buy something you hope will grow in value over time", "Hiding money in a box forever", "Giving all your money away"], answer: 0 },
          { q: "How is investing different from saving?", options: ["Investing involves risk; its value can go down as well as up", "Investing is always completely safe", "Saving can never keep money safe"], answer: 0 },
          { q: "Why do wise investors often spread their money across several things?", options: ["So that one failure does not cost them everything", "To make investing more dangerous", "Because it is required by law"], answer: 0 }
        ]
      },
      {
        id: "d1217-2",
        title: "How Does GPS Know Where You Are?",
        level: "★★☆",
        genre: "テクノロジー",
        text: "When you open a map on your phone, a little blue dot appears, showing almost exactly where you are standing on the Earth. Your phone can guide you through a strange city, turn by turn, without ever getting lost. This seemingly magical ability comes from a system called GPS. But how can a small phone know its position so precisely, anywhere in the world?\n\nThe answer lies far above your head. High up in space, a group of special satellites is constantly circling the Earth. Each of these satellites does one simple thing: it continuously sends out a radio signal, like a tiny voice announcing the exact time and its own position in space.\n\nYour phone listens for these signals. Because the satellites are so far away, the signals take a tiny amount of time to travel down to your phone. By measuring exactly how long each signal took to arrive, your phone can work out how far away each satellite is.\n\nHere is the clever part. Knowing the distance to just one satellite is not enough, but if your phone can hear signals from several satellites at once, it can combine all this information. By working out its distance from four or more satellites, your phone can calculate its one exact position on the Earth where all those distances agree.\n\nAll of this happens in an instant, again and again, which is how the blue dot can follow you as you move.\n\nSo GPS works by timing signals from satellites in space, letting your phone pinpoint exactly where you are.",
        summaryJa: "GPSはどうやって現在地を知るのかについて。電話で地図を開くと、小さな青い点が現れ、地球上で自分が立っているほぼ正確な場所を示す。電話は、決して迷わず、見知らぬ街を曲がり角ごとに案内できる。この一見魔法のような能力は、GPSという仕組みから来る。だが小さな電話は、世界のどこでも、どうやってそれほど正確に位置を知れるのか。答えは頭上はるかにある。宇宙の高い所で、特別な衛星の一群が絶えず地球を回っている。この各衛星は一つの単純なことをする。絶えず電波の信号を送り出す。正確な時刻と宇宙での自らの位置を告げる小さな声のように。あなたの電話はこの信号を聴く。衛星はとても遠いので、信号が電話まで降りてくるのにわずかな時間がかかる。各信号が届くのにちょうどどれだけかかったか測ることで、電話は各衛星がどれだけ遠いか割り出せる。ここが巧妙だ。一つの衛星までの距離を知るだけでは足りないが、電話が一度に複数の衛星からの信号を聴ければ、このすべての情報を合わせられる。四つ以上の衛星からの距離を割り出すことで、電話は、そのすべての距離が一致する地球上の一つの正確な位置を計算できる。これらすべてが一瞬で、何度も起こり、だから青い点は動くあなたを追える。GPSは宇宙の衛星からの信号の時間を測って働き、電話に現在地を正確に突き止めさせる。",
        quiz: [
          { q: "What does each GPS satellite continuously do?", options: ["Send out a radio signal with the exact time and its position", "Take photographs of people", "Make phone calls"], answer: 0 },
          { q: "How does your phone work out how far away a satellite is?", options: ["By measuring how long the signal took to arrive", "By guessing randomly", "By weighing the satellite"], answer: 0 },
          { q: "Why does your phone need signals from several satellites?", options: ["To combine the distances and calculate its one exact position", "One satellite is too heavy", "To make the map colourful"], answer: 0 }
        ]
      },
      {
        id: "d1217-3",
        title: "Why Does Every Country Have a Flag?",
        level: "★★★",
        genre: "世界情勢",
        text: "At sporting events, outside government buildings, and at great international meetings, you will always see them: flags. Every country in the world has its own flag, a piece of coloured cloth with a unique design. These simple objects are taken very seriously by nations. But why does every country feel the need to have one, and why do flags matter so much?\n\nA flag is, above all, a symbol. In a single, simple design, it is meant to stand for an entire nation: its people, its history, and the values it holds dear. The colours and shapes on a flag are rarely chosen by accident. They often represent important things, such as the land, the sea, peace, courage, or events from the country's past. In this way, a whole nation's story can be captured in one piece of cloth.\n\nFlags are also powerful because they are instantly recognisable. A flag allows a country to represent itself clearly to the rest of the world without any words, which is useful in a world of many languages. This is why, at the United Nations or the Olympic Games, each country is shown by its flag.\n\nPerhaps most importantly, a flag creates a feeling of belonging and unity. When people see their flag, it can remind them that they are part of something larger than themselves, sharing a home with millions of others.\n\nSo a flag is far more than coloured cloth. It is a nation's face to the world, and a powerful symbol of the shared identity of its people.",
        summaryJa: "なぜどの国にも国旗があるのかについて。スポーツの催し、政府の建物の外、大きな国際会議で、必ずそれを目にする。旗だ。世界のどの国も、独自の意匠を持つ色のついた布、自国の旗を持つ。この単純な品は国々にとても真剣に扱われる。だがなぜどの国も一つ持つ必要を感じ、なぜ旗はそれほど大切なのか。旗は何より象徴だ。一つの単純な意匠で、国全体、つまりその人々・歴史・大切にする価値を表すことを意図する。旗の色や形は偶然に選ばれることはめったにない。しばしば重要なもの、例えば大地・海・平和・勇気・国の過去の出来事などを表す。こうして国全体の物語が一枚の布に捉えられる。旗は即座に見分けられるので強力でもある。旗は、言葉なしに、国が世界の他に自らをはっきり表せるようにし、多くの言語のある世界で役立つ。だから国際連合やオリンピックで、各国は旗で示される。おそらく最も重要なのは、旗が帰属と結束の感覚を作ることだ。人々は自分の旗を見ると、自分より大きな何かの一部であり、何百万もの他の人と故郷を分かち合っていると思い出せる。旗は色のついた布をはるかに超える。世界への国の顔であり、その人々の共有する独自性の強力な象徴だ。",
        quiz: [
          { q: "What is a flag, above all?", options: ["A symbol that stands for an entire nation, its people, history, and values", "A piece of clothing to wear", "A kind of map"], answer: 0 },
          { q: "Why are the colours and shapes on a flag important?", options: ["They often represent things like the land, sea, peace, or the country's past", "They are always chosen by accident", "They mean nothing at all"], answer: 0 },
          { q: "Why are flags useful at the United Nations or the Olympics?", options: ["Each country can represent itself clearly without words, in a world of many languages", "They keep the buildings warm", "They replace all the athletes"], answer: 0 }
        ]
      },
      {
        id: "d1217-4",
        title: "Bonsai: The Art of Miniature Trees",
        level: "★★☆",
        genre: "日本",
        text: "Imagine a tree, perhaps a pine or a maple, perfectly formed with a thick trunk, spreading branches, and a graceful shape, yet small enough to sit on a table in a shallow pot. This is a bonsai, a living tree kept in miniature. It is one of Japan's most admired and patient art forms.\n\nThe word bonsai means, roughly, \"planted in a pot.\" The goal of bonsai is not to create a sickly, stunted plant, but a healthy, tiny tree that looks like a beautiful, full-grown tree in nature, only in miniature. A good bonsai can make you feel as if you are looking at a majestic old tree on a distant mountain, shrunk down to the size of your hands.\n\nCreating a bonsai takes great skill and, above all, patience. The artist carefully controls the tree's growth over many years. They trim the branches and leaves, and they may gently bend the trunk into a pleasing shape, all to guide the little tree as it grows. A single bonsai can be cared for over many decades.\n\nIn fact, some famous bonsai trees are hundreds of years old. They are passed down carefully from one generation to the next, like treasured family heirlooms, each keeper adding to a story far longer than their own life.\n\nSo a bonsai is a beautiful meeting of nature and human care. It teaches patience and a deep respect for living things, capturing the grandeur of a mighty tree in a small, peaceful form.",
        summaryJa: "盆栽、小さな木の芸術について。木、おそらく松か楓を思い浮かべよう。太い幹、広がる枝、優美な形で完璧に整いながら、浅い鉢で卓に乗るほど小さい。これが盆栽、小さく保たれた生きた木だ。日本の最も称賛される忍耐強い芸術の形の一つだ。盆栽という語は、おおよそ「鉢に植えられた」を意味する。盆栽の目的は、病弱で発育の悪い植物を作ることでなく、自然の美しく成長しきった木のように見える、ただ小さいだけの、健康で小さな木を作ることだ。良い盆栽は、遠い山の雄大な老木を、手のひらの大きさに縮めて見ているように感じさせられる。盆栽を作るには大きな技と、何より忍耐が要る。芸術家は何年もかけて木の成長を注意深く制御する。枝や葉を刈り込み、幹をやさしく好ましい形に曲げるかもしれない。すべて、小さな木が育つのを導くためだ。一つの盆栽は何十年もかけて世話されうる。実際、有名な盆栽の木には数百年のものもある。大切な家宝のように、一世代から次へ注意深く受け継がれ、各世話人が自分の人生よりはるかに長い物語に加えていく。盆栽は自然と人間の心遣いの美しい出会いだ。忍耐と生き物への深い敬意を教え、力強い木の雄大さを小さく穏やかな形に捉える。",
        quiz: [
          { q: "What is a bonsai?", options: ["A healthy, living tree kept in miniature in a shallow pot", "A painting of a tree", "A sickly, dying plant"], answer: 0 },
          { q: "What does creating a bonsai require, above all?", options: ["Great skill and patience over many years", "A single afternoon", "A very large garden"], answer: 0 },
          { q: "What is said about some famous bonsai trees?", options: ["They are hundreds of years old and passed down through generations", "They are thrown away after a week", "They are made of plastic"], answer: 0 }
        ]
      },
      {
        id: "d1217-5",
        title: "How Do Spiders Make Their Webs?",
        level: "★★☆",
        genre: "科学・カルチャー",
        text: "On a cool morning, you might spot a spider's web covered in dew, glittering like a tiny net of jewels. These delicate, beautiful structures are not just lovely to look at; they are clever traps, built by spiders to catch their food. But how does a small spider create such a complex and perfect web?\n\nThe secret is a remarkable material called silk, which the spider makes inside its own body. At the back of its body are special organs that produce liquid silk. As the spider pulls this liquid out through tiny openings, it hardens into a fine, solid thread. Spider silk is astonishing: for its weight, it is incredibly strong, stronger even than steel of the same thickness, and yet it can also stretch.\n\nTo build a typical round web, the spider works in careful stages. First, it makes a strong outer frame and lays down lines that reach into the centre like the spokes of a wheel. These first threads are dry and strong, acting as the web's skeleton.\n\nThen comes the clever final step. The spider adds a spiral of a different kind of silk, this one covered in tiny drops of glue. This sticky spiral is the actual trap. When an insect flies into the web, it gets caught on the sticky threads. The spider, which can walk carefully on its own dry threads, then rushes out to catch its meal.\n\nSo a spider makes its web from its own amazing silk, building a strong, sticky trap with great skill, one of nature's finest tiny engineers.",
        summaryJa: "クモはどうやって巣を作るのかについて。涼しい朝、露に覆われ、小さな宝石の網のようにきらめくクモの巣を見つけるかもしれない。この繊細で美しい構造は、見て美しいだけでなく、クモが食べ物を捕るために作る巧妙なわなだ。だが小さなクモは、どうやってそんな複雑で完璧な巣を作るのか。秘密は、クモが自分の体の中で作る、絹という驚くべき材料だ。体の後ろに、液体の絹を作る特別な器官がある。クモがこの液体を小さな開口から引き出すと、細く固い糸に硬化する。クモの絹は驚異的だ。その重さに対し、信じがたく強く、同じ太さの鋼よりさえ強く、しかも伸びもする。典型的な丸い巣を作るため、クモは慎重な段階で働く。まず、強い外枠を作り、車輪の輻のように中心へ届く線を張る。この最初の糸は乾いて強く、巣の骨組みとして働く。それから巧妙な最後の段階が来る。クモは別の種類の絹の螺旋を加え、これは小さな糊の滴で覆われている。この粘つく螺旋が実際のわなだ。昆虫が巣に飛び込むと、粘つく糸に捕らえられる。自分の乾いた糸の上を注意深く歩けるクモは、それから急いで出て食事を捕らえる。クモは自分の驚くべき絹から巣を作り、大きな技で強く粘つくわなを築く。自然の最も優れた小さな技師の一つだ。",
        quiz: [
          { q: "What material does a spider use to make its web?", options: ["Silk, which it makes inside its own body", "Thin plastic from the ground", "Threads of metal"], answer: 0 },
          { q: "What is surprising about spider silk?", options: ["For its weight it is incredibly strong, yet it can also stretch", "It is extremely heavy and weak", "It melts in the morning dew"], answer: 0 },
          { q: "Which part of the web actually traps insects?", options: ["The spiral of silk covered in tiny drops of glue", "The dry outer frame only", "The dew on the web"], answer: 0 }
        ]
      }
    ]
    },
    {
    date: "2026-12-16",
    passages: [
      {
        id: "d1216-1",
        title: "What Is Marketing?",
        level: "★★☆",
        genre: "ビジネス",
        text: "Many people think that marketing simply means advertising, the posters and videos that try to sell us things. But advertising is only one small part of a much bigger and more interesting idea. Marketing is everything a company does to understand its customers and bring them the right products in the right way.\n\nAt the heart of good marketing is a simple question: what do people actually want and need? Before a company even makes a product, smart marketers study their customers carefully. They try to understand people's problems, wishes, and habits. A company that truly understands its customers can create products that people really want, instead of guessing and hoping.\n\nMarketing involves several important decisions, often working together. First, there is the product itself: what to make, and how to make it useful and appealing. Second, there is the price: setting it at a level that is fair to customers yet allows the company to survive. Third, there is the place: making sure the product is available where customers can easily buy it. And finally, there is promotion, which includes advertising, telling people the product exists and why they might like it.\n\nGood marketing benefits customers too, not just companies. When a business listens carefully to what people need, it creates better products and makes them easier to find.\n\nSo marketing is far more than just advertisements. It is the whole art of understanding customers and connecting them with products that genuinely improve their lives. At its best, it is really about listening to people.",
        summaryJa: "マーケティングとは何かについて。多くの人は、マーケティングとは単に広告、私たちに物を売ろうとするポスターや動画のことだと思っている。だが広告は、はるかに大きくより面白い考えの小さな一部にすぎない。マーケティングとは、会社が客を理解し、適切な商品を適切な仕方で届けるために行うすべてだ。良いマーケティングの中心には単純な問いがある。人々は実際、何を望み必要とするのか。会社が商品を作る前にさえ、賢いマーケターは客を注意深く研究する。人々の問題・願い・習慣を理解しようとする。客を真に理解する会社は、当て推量で望むのでなく、人々が本当に欲しがる商品を作れる。マーケティングは、しばしば協働するいくつかの重要な決定を含む。第一に商品そのもの。何を作り、どう役立ち魅力的にするか。第二に価格。客に公平でありながら会社が生き延びられる水準に設定する。第三に場所。客が容易に買える所で商品が手に入るようにする。そして最後に販促で、広告を含み、商品が存在すること、なぜ気に入るかもしれないかを人々に伝える。良いマーケティングは会社だけでなく客にも利益になる。会社が人々の必要を注意深く聞けば、より良い商品を作り、見つけやすくする。マーケティングは広告をはるかに超える。客を理解し、彼らの暮らしを真に良くする商品と結びつける技全体だ。最良のとき、それは実は人々に耳を傾けることだ。",
        quiz: [
          { q: "According to the passage, what is marketing?", options: ["Everything a company does to understand customers and bring them the right products", "Only the posters and videos that sell things", "A way to avoid customers"], answer: 0 },
          { q: "What question is at the heart of good marketing?", options: ["What do people actually want and need?", "How can we ignore our customers?", "How can we make the ugliest product?"], answer: 0 },
          { q: "Besides the product, what are other marketing decisions mentioned?", options: ["Price, place, and promotion", "Only the colour of the logo", "The names of the staff"], answer: 0 }
        ]
      },
      {
        id: "d1216-2",
        title: "How Does a Ballpoint Pen Work?",
        level: "★★☆",
        genre: "テクノロジー",
        text: "The ballpoint pen is one of the most common objects in the world. We use them every day to write notes, sign our names, and jot down ideas, almost without thinking. Yet inside this simple, cheap tool is a clever piece of design that solved a problem which had troubled writers for centuries.\n\nBefore the ballpoint, people often wrote with fountain pens, which used thin, wet ink. This ink could smudge easily, leak, and take time to dry. The ballpoint pen was invented to fix these problems, and the secret to how it works is hidden right in its name: a tiny ball.\n\nAt the very tip of the pen is a very small metal ball, usually made of hard metal, that fits perfectly into a socket but can still roll freely. Inside the pen is a narrow tube filled with thick, oily ink. The bottom of this ink supply rests against the top of the little ball.\n\nHere is the clever part. As you move the pen across the paper, the ball rolls. As it rolls, its top side is coated with ink from the tube above, and then, as the ball turns, it carries that ink down and lays it onto the paper. The rolling ball acts both as a tip that spreads the ink smoothly and as a plug that stops the rest of the ink from leaking out.\n\nSo a ballpoint pen works thanks to a tiny rolling ball that picks up thick ink and smoothly deposits it onto the page, a small, brilliant invention we use every day.",
        summaryJa: "ボールペンはどう働くのかについて。ボールペンは世界で最も一般的な品の一つだ。毎日、ほとんど考えずに、メモを書き、名前を署名し、思いつきを書き留めるのに使う。だがこの単純で安い道具の中には、何世紀も書く人を悩ませた問題を解決した、巧妙な設計の一片がある。ボールペンの前、人々はしばしば万年筆で書き、薄く濡れたインクを使った。このインクは簡単ににじみ、漏れ、乾くのに時間がかかった。ボールペンはこの問題を直すために発明され、その働きの秘密はまさにその名に隠れている。小さなボールだ。ペンのまさに先端に、たいてい硬い金属でできたとても小さな金属のボールがあり、受け口にぴたりとはまるが、なお自由に転がれる。ペンの中には、濃く油っぽいインクで満たされた細い管がある。このインクの供給の底が、小さなボールの上部に当たっている。ここが巧妙だ。ペンを紙の上で動かすと、ボールが転がる。転がると、その上側が上の管からインクで覆われ、それからボールが回ると、そのインクを下へ運び紙に乗せる。転がるボールは、インクを滑らかに広げる先端としても、残りのインクが漏れ出るのを止める栓としても働く。ボールペンは、濃いインクを拾い紙に滑らかに置く小さな転がるボールのおかげで働く。毎日使う、小さく見事な発明だ。",
        quiz: [
          { q: "What is at the very tip of a ballpoint pen?", options: ["A tiny metal ball that can roll freely", "A small brush", "A drop of water"], answer: 0 },
          { q: "What kind of ink does a ballpoint pen use?", options: ["Thick, oily ink", "Thin, wet ink like a fountain pen", "No ink at all"], answer: 0 },
          { q: "What two jobs does the rolling ball do?", options: ["Spreads the ink smoothly and plugs the tube so ink does not leak", "Cuts the paper and makes noise", "Heats the ink and dries the page"], answer: 0 }
        ]
      },
      {
        id: "d1216-3",
        title: "How Do Countries Work Together in Space?",
        level: "★★★",
        genre: "世界情勢",
        text: "Space is vast, mysterious, and incredibly difficult and expensive to reach. Exploring it is one of the greatest challenges humans have ever taken on. Because it is so hard, space has become a surprising and inspiring example of countries from all over the world working together, rather than apart.\n\nOne of the most famous examples is a large space station that orbits high above the Earth. This remarkable laboratory was not built by a single country. Instead, several nations, which do not always agree on other matters, joined together to build and run it. Astronauts from many different countries live and work on it side by side, carrying out scientific experiments that benefit everyone.\n\nCountries have also agreed on important rules for space. Long ago, the nations of the world agreed that space does not belong to any single country. No nation can claim the Moon or a planet as its own. Space, they agreed, should be explored peacefully, for the good of all humankind.\n\nThis cooperation makes great sense. Sharing the enormous costs and risks allows countries to achieve things in space that would be too difficult for any one of them alone. By combining their best scientists, money, and ideas, nations can reach further than they ever could by themselves.\n\nOf course, countries also compete in space, and not everything is shared. But the spirit of cooperation remains strong.\n\nSo in the challenge of space, we see humanity at some of its best, different nations looking up at the same stars and choosing to reach them together.",
        summaryJa: "国々は宇宙でどう協力するのかについて。宇宙は広大で、神秘的で、到達するのが信じがたく難しく費用がかかる。それを探ることは、人間が引き受けた最大の挑戦の一つだ。あまりに難しいので、宇宙は、世界中の国々が離れてでなく共に働く、意外で心を鼓舞する例になった。最も有名な例の一つは、地球のはるか上を回る大きな宇宙ステーションだ。この注目すべき実験室は、一国で造られたのではない。代わりに、他の事柄では常に一致するわけではないいくつもの国が、力を合わせて造り運営した。多くの異なる国からの宇宙飛行士が、並んでそこで暮らし働き、皆の利益になる科学実験を行う。国々は宇宙の重要な規則にも合意した。昔、世界の国々は、宇宙はどの一国にも属さないと合意した。どの国も月や惑星を自国のものと主張できない。宇宙は、全人類の善のために、平和に探られるべきだと合意した。この協力は大いに理にかなう。莫大な費用と危険を分かち合うことで、国々はどの一国だけでは難しすぎることを宇宙で達成できる。最良の科学者・お金・考えを合わせることで、国々は単独でなれるよりはるかに遠くへ届ける。もちろん、国々は宇宙で競いもし、すべてが共有されるわけではない。だが協力の精神は強いままだ。宇宙の挑戦に、私たちは人類の最良の姿の一端を見る。異なる国々が同じ星々を見上げ、共にそこへ届こうと選ぶ姿だ。",
        quiz: [
          { q: "Why has space become an example of countries working together?", options: ["It is so hard and expensive that sharing costs and risks makes sense", "It is very cheap and easy", "One country owns all of space"], answer: 0 },
          { q: "What did nations long ago agree about space?", options: ["Space does not belong to any single country and should be explored peacefully", "The first country there owns the Moon", "No one may ever go to space"], answer: 0 },
          { q: "What is one benefit of combining scientists, money, and ideas?", options: ["Nations can reach further than any one of them could alone", "It makes space travel impossible", "It keeps all the knowledge secret"], answer: 0 }
        ]
      },
      {
        id: "d1216-4",
        title: "Shodo: The Art of Japanese Calligraphy",
        level: "★★☆",
        genre: "日本",
        text: "In most of the world, handwriting is simply a practical way to record words. But in Japan, writing can also be a respected and beautiful art form. This art of writing is called shodo, which means \"the way of writing,\" and it turns simple characters into works of graceful, living beauty.\n\nTo practise shodo, an artist uses a few traditional tools: a soft brush, a stick of black ink, a stone to grind the ink with water, and special paper. The writer dips the brush in ink and then, in one flowing motion, paints the characters onto the paper. Unlike typing or ordinary writing, each stroke must be made with care, confidence, and the right amount of ink and pressure.\n\nWhat makes shodo an art is that a single character can be written in countless different ways. The thickness of the lines, the speed of the brush, the balance of the shapes, all of these express the feeling and spirit of the writer at that moment. A master can make a character look powerful, gentle, or full of energy. Importantly, a stroke cannot be fixed or painted over, so each work captures a single, unrepeatable moment.\n\nShodo is still widely taught and practised in Japan. Many children learn it at school, and it is a popular tradition to write one's hopes for the new year in beautiful calligraphy.\n\nSo shodo is far more than neat handwriting. It is a quiet, disciplined art in which a brush, ink, and a calm mind turn simple words into something beautiful.",
        summaryJa: "書道、日本の書の芸術について。世界の多くで、手書きは単に言葉を記録する実用的な方法だ。だが日本では、書くことは敬われる美しい芸術の形にもなりうる。この書く芸術を書道といい、「書く道」を意味し、単純な文字を優美で生き生きとした美の作品に変える。書道を行うには、芸術家はいくつかの伝統的な道具を使う。柔らかい筆、黒い墨の棒、水で墨をする硯、そして特別な紙だ。書き手は筆を墨に浸し、それから一つの流れる動きで、文字を紙に描く。打つことや普通の書くことと違い、各画は、心遣い・自信・適切な量の墨と筆圧で行われねばならない。書道を芸術にするのは、一つの文字が数えきれぬ異なる仕方で書けることだ。線の太さ、筆の速さ、形の均衡、これらすべてが、その瞬間の書き手の気持ちと精神を表す。達人は文字を、力強く、やさしく、あるいは活力に満ちて見せられる。重要なことに、画は直したり塗り重ねたりできないので、各作品は一つの、繰り返せない瞬間を捉える。書道は日本で今も広く教えられ行われる。多くの子どもが学校で学び、新年の願いを美しい書で書くのは人気の伝統だ。書道はきれいな手書きをはるかに超える。筆・墨・静かな心が単純な言葉を美しい何かに変える、静かで鍛錬された芸術だ。",
        quiz: [
          { q: "What does the word 'shodo' mean?", options: ["The way of writing", "The art of cooking", "The sound of music"], answer: 0 },
          { q: "What makes shodo an art?", options: ["A single character can be written in countless ways that express the writer's spirit", "Every character must look exactly the same", "It uses a computer to print letters"], answer: 0 },
          { q: "Why does each work capture a single, unrepeatable moment?", options: ["A stroke cannot be fixed or painted over", "The paper disappears at once", "The ink never dries"], answer: 0 }
        ]
      },
      {
        id: "d1216-5",
        title: "Why Do Cats Purr?",
        level: "★★☆",
        genre: "科学・カルチャー",
        text: "Anyone who has stroked a happy, relaxed cat knows the gentle, rumbling sound it makes: the purr. It is one of the most soothing sounds in the animal world, and we usually think of it as a clear sign that a cat is content. But how does a cat actually make this sound, and does purring really only mean happiness?\n\nFirst, how is a purr made? For a long time this was a mystery, but scientists now believe the sound comes from the cat's voice box, in the throat. Special muscles there vibrate very quickly, opening and closing the space through which the cat breathes. As air passes in and out over these fast-moving muscles, it creates the familiar rumbling sound, both as the cat breathes in and as it breathes out. That is why a purr can seem almost continuous.\n\nFor a long time, people assumed cats purr only when they are happy, and this is often true. A cat purring on your lap is usually a contented cat. But the full story is more surprising. Cats also sometimes purr when they are frightened, unwell, or in pain.\n\nWhy would they do this? Scientists think that purring may also be a way for a cat to calm and comfort itself during stressful times. Some even believe the gentle vibrations might help the cat's body to heal.\n\nSo a cat's purr is more complex than it seems. It is usually a sound of happiness, but it can also be a cat's own quiet way of soothing and healing itself.",
        summaryJa: "なぜ猫はのどを鳴らすのかについて。幸せでくつろいだ猫をなでたことのある人なら、その出すやさしくゴロゴロ鳴る音を知っている。のどを鳴らす音だ。動物の世界で最も心を和ませる音の一つで、たいてい猫が満ち足りている明らかなしるしと考える。だが猫は実際どうやってこの音を出すのか、そしてのどを鳴らすのは本当に幸せだけを意味するのか。まず、のどの音はどう作られるのか。長い間これは謎だったが、科学者は今、音は猫の喉の声帯から来ると考える。そこの特別な筋肉が非常に速く振動し、猫が呼吸する空間を開いたり閉じたりする。この速く動く筋肉の上を空気が出入りすると、あの聞き慣れたゴロゴロ音を作る。猫が息を吸うときも吐くときもだ。だからのどの音はほとんど途切れないように思える。長い間、人々は猫は幸せなときだけのどを鳴らすと思い込み、これはしばしば本当だ。膝の上でのどを鳴らす猫はたいてい満ち足りた猫だ。だが全体の話はもっと意外だ。猫は怖がっているとき、具合が悪いとき、痛いときにも、時にのどを鳴らす。なぜそうするのか。科学者は、のどを鳴らすことは、つらい時に猫が自分を落ち着かせ慰める方法でもあるかもしれないと考える。やさしい振動が猫の体を癒す助けになるかもしれないと信じる人さえいる。猫ののどの音は見かけより複雑だ。たいてい幸せの音だが、猫自身が静かに自分を和らげ癒す方法でもありうる。",
        quiz: [
          { q: "Where do scientists believe the purring sound comes from?", options: ["Fast-vibrating muscles in the cat's voice box", "The cat's tail", "The cat's stomach only"], answer: 0 },
          { q: "Why can a purr seem almost continuous?", options: ["It is made both as the cat breathes in and as it breathes out", "The cat never stops to breathe", "It is a recording"], answer: 0 },
          { q: "Besides happiness, when else might a cat purr?", options: ["When it is frightened, unwell, or in pain, possibly to comfort itself", "Only when it is asleep", "Never for any other reason"], answer: 0 }
        ]
      }
    ]
    }
  ] };
