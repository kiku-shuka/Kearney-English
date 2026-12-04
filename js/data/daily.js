/* デイリー配信リーディング
 * 毎朝の自動ルーチンがこのファイルを丸ごと上書き生成する（直近 7 日分を保持）。
 * days は日付降順。各 day = { date: "YYYY-MM-DD", passages: [readingPassages と同スキーマ + genre] }
 * このファイル以外は手書きデータであり、ルーチンは触らない。
 */
window.KE_DATA = window.KE_DATA || {};

KE_DATA.dailyReading = { days: [
    {
    date: "2026-12-04",
    passages: [
      {
        id: "d1204-1",
        title: "What Is Competition in Business?",
        level: "★★☆",
        genre: "ビジネス",
        text: "Imagine you want to buy a new pair of shoes. You walk down a busy shopping street and find not one shoe shop, but five, all selling similar shoes and all hoping that you will choose them. This situation, where several businesses are all trying to win the same customers, is called competition. It is one of the most important forces in the world of business.\n\nWhy does competition matter so much? The answer is that it pushes businesses to do better. If a shop knows that a customer can easily walk next door to a rival, it cannot afford to be lazy. To win your money, each shop must offer something attractive. One might lower its prices. Another might offer shoes of higher quality. A third might give friendlier service, or invent a clever new design.\n\nIn this way, competition tends to be very good for customers. Because businesses are fighting for our attention, we usually enjoy better products, lower prices, and more choice than we would if only one company existed.\n\nCompetition also encourages new ideas. A company that wants to stay ahead of its rivals must keep improving and inventing, which is one reason why products such as phones and computers keep getting better over time.\n\nOf course, competition can be hard for the businesses themselves, since they must work constantly to keep their customers.\n\nSo competition is the healthy rivalry between businesses. By pushing companies to improve, lower prices, and invent, it quietly works to the benefit of us all.",
        summaryJa: "ビジネスにおける競争とは何かについて。新しい靴を一足買いたいと想像しよう。にぎやかな商店街を歩くと、靴屋が一軒でなく五軒あり、どれも似た靴を売り、あなたに選んでほしいと願っている。この、幾つもの企業が同じ客を勝ち取ろうとする状況を競争という。商いの世界で最も重要な力の一つだ。なぜ競争はそれほど大切なのか。答えは、企業により良くするよう迫るからだ。客がすぐ隣の競合へ歩いて行けると店が知っていれば、怠けてはいられない。あなたのお金を勝ち取るため、各店は何か魅力的なものを差し出さねばならない。ある店は値を下げるかもしれない。別の店はより高い品質の靴を出すかもしれない。三軒目はより親切な接客をしたり、巧妙な新しい意匠を考え出したりするかもしれない。こうして競争はたいてい客にとても良い。企業が私たちの注目を争うので、たいてい一社しかない場合より良い商品・低い値段・多くの選択肢を楽しめる。競争は新しい考えも促す。競合の先を行きたい会社は改良し発明し続けねばならず、これが電話や計算機のような商品が時とともに良くなり続ける一因だ。もちろん競争は企業自身には厳しい。客を保つため絶えず働かねばならないからだ。競争は企業間の健全な競い合いだ。会社に改良・値下げ・発明を迫り、静かに私たち皆の利益のために働く。",
        quiz: [
          { q: "What is competition in business?", options: ["Several businesses all trying to win the same customers", "A single shop with no rivals", "A tax on shops"], answer: 0 },
          { q: "Why is competition usually good for customers?", options: ["Businesses offer better products, lower prices, and more choice", "Prices always rise", "There is less to choose from"], answer: 0 },
          { q: "Why does competition encourage new ideas?", options: ["Companies must keep improving and inventing to stay ahead of rivals", "Companies stop trying once they have rivals", "New ideas are forbidden"], answer: 0 }
        ]
      },
      {
        id: "d1204-2",
        title: "How Does a Refrigerator Work?",
        level: "★★☆",
        genre: "テクノロジー",
        text: "In almost every kitchen there is a machine that quietly keeps our food cold and fresh, day and night: the refrigerator. We open it countless times without thinking about it, but how does this box actually make the air inside so cold? The surprising answer is that a refrigerator does not create cold at all. Instead, it cleverly moves heat from the inside to the outside.\n\nThe secret is a special liquid, called a refrigerant, that flows through pipes all around the fridge. This liquid has a very useful property: it can turn into a gas and back into a liquid easily. And here is the key idea: when a liquid turns into a gas, it absorbs heat from everything around it.\n\nInside the fridge, the cold refrigerant flows through pipes and turns into a gas, drinking up the heat from the food and air inside. This makes the inside cold. The gas, now carrying that heat, is pumped to pipes on the outside or back of the fridge. There, it is squeezed and turns back into a liquid, releasing the heat it collected into your kitchen.\n\nThis is why the back of a refrigerator often feels warm. The machine is simply carrying heat out of the cold box and dumping it into the room.\n\nThe refrigerant then flows back inside to collect more heat, repeating the cycle again and again.\n\nSo a refrigerator keeps your food cold not by making cold, but by patiently moving heat away, a clever trick that has transformed the way we store food.",
        summaryJa: "冷蔵庫の仕組みについて。ほぼどの台所にも、昼も夜も静かに食べ物を冷たく新鮮に保つ機械がある。冷蔵庫だ。何も考えず数えきれぬほど開けるが、この箱は実際どうやって中の空気をそれほど冷たくするのか。意外な答えは、冷蔵庫は冷たさを作りはしないということだ。代わりに、巧妙に熱を内から外へ移す。秘密は、冷媒と呼ばれる特別な液体で、冷蔵庫中の管を流れる。この液体はとても役立つ性質を持つ。容易に気体になり、また液体に戻れる。そして鍵となる考えはこうだ。液体が気体になるとき、周りのすべてから熱を吸う。冷蔵庫の中で、冷たい冷媒が管を流れて気体になり、中の食べ物や空気から熱を吸い上げる。これで中が冷たくなる。その熱を運ぶ気体は、冷蔵庫の外側や背面の管へ押し送られる。そこで圧縮されて液体に戻り、集めた熱を台所へ放つ。だから冷蔵庫の背面はよく温かく感じる。機械は冷たい箱から熱を運び出し、部屋に捨てているだけだ。それから冷媒は中へ戻ってさらに熱を集め、この循環を何度も繰り返す。冷蔵庫は冷たさを作るのでなく、辛抱強く熱を運び去って食べ物を冷たく保つ。食べ物の保存の仕方を変えた巧妙な工夫だ。",
        quiz: [
          { q: "How does a refrigerator keep food cold?", options: ["By moving heat from the inside to the outside", "By creating cold from nothing", "By blowing in cold air from outside"], answer: 0 },
          { q: "What happens when the refrigerant turns into a gas inside the fridge?", options: ["It absorbs heat from the food and air inside", "It adds heat to the food", "It turns into water"], answer: 0 },
          { q: "Why does the back of a refrigerator often feel warm?", options: ["The heat collected from inside is released there", "It is close to the oven", "The light inside heats it"], answer: 0 }
        ]
      },
      {
        id: "d1204-3",
        title: "How Does International Trade Work?",
        level: "★★★",
        genre: "世界情勢",
        text: "Look around your home, and you will find objects from all over the world. Your phone might be designed in one country and built in another. Your coffee may come from a warm land far away, and your car from yet another nation. This everyday mixing of goods from across the globe is the result of international trade, the buying and selling of products between countries.\n\nBut why do countries trade at all? Why not simply make everything at home? The answer is that different countries are good at different things. Some have warm climates perfect for growing coffee or fruit. Others have rich supplies of oil, or skilled workers and factories that build excellent machines. No single country can produce everything well, or cheaply.\n\nSo countries do what makes sense: each concentrates on what it does best, and then trades with others for the things it lacks. When a country sells its goods to another country, this is called an export. When it buys goods from abroad, that is an import. A healthy flow of exports and imports lets each nation enjoy a far wider range of goods than it could ever make alone.\n\nTrade also brings countries closer together. When nations depend on one another for goods, they have good reasons to stay on friendly terms.\n\nOf course, trade can be complicated, and countries sometimes disagree about its rules. But at its heart, international trade is beautifully simple: by sharing what we each do best, the whole world ends up richer.",
        summaryJa: "国際貿易はどう働くのかについて。家の中を見回せば、世界中からの品が見つかる。電話はある国で設計され、別の国で作られたかもしれない。珈琲は遠い暖かい土地から、車はさらに別の国から来るかもしれない。この、地球中からの品が日常で混ざり合うことは、国際貿易、つまり国々の間の商品の売買の結果だ。だがなぜ国々は貿易するのか。なぜ単にすべてを自国で作らないのか。答えは、異なる国が異なることを得意とするからだ。珈琲や果物を育てるのに完璧な暖かい気候を持つ国もある。豊かな石油や、優れた機械を作る熟練した労働者や工場を持つ国もある。一国だけですべてを上手に、安くは作れない。だから国々は理にかなうことをする。各国が最も得意なことに集中し、足りないものを他国と交易する。国が自国の品を別の国に売ることを輸出という。外国から品を買うことを輸入という。輸出と輸入の健全な流れは、各国が単独で作れるよりずっと広い種類の品を楽しめるようにする。貿易は国々を近づけもする。品で互いに頼り合うと、友好を保つ十分な理由ができる。もちろん貿易は複雑でありえ、国々はその規則で対立することもある。だが根本では国際貿易は美しく単純だ。各自が最も得意なことを分かち合うことで、世界全体が豊かになる。",
        quiz: [
          { q: "Why do countries trade with one another?", options: ["Different countries are good at different things and cannot produce everything well", "Every country can make everything cheaply", "Trading is required by one world government"], answer: 0 },
          { q: "What is it called when a country sells its goods to another country?", options: ["An export", "An import", "A tax"], answer: 0 },
          { q: "How does trade bring countries closer together?", options: ["Depending on one another for goods gives them reasons to stay friendly", "It forces them to stop talking", "It makes them identical"], answer: 0 }
        ]
      },
      {
        id: "d1204-4",
        title: "Kotatsu: The Japanese Heated Table",
        level: "★★☆",
        genre: "日本",
        text: "When winter arrives in Japan and the air turns cold, many families gather around a very special piece of furniture to stay warm. It looks like a low wooden table, but it hides a cosy secret. This wonderful invention is called a kotatsu, and for many people it is the warm heart of the home in winter.\n\nSo what exactly is a kotatsu? It is a low table with a small electric heater attached underneath it. Over the frame of the table, before the tabletop is placed on top, a thick blanket or quilt is spread. When you sit on the floor and slip your legs under the blanket, the warmth from the heater is trapped all around you, keeping your lower body beautifully snug.\n\nTraditional Japanese houses were often not heated throughout, so the kotatsu offered a clever solution: instead of warming the whole room, it warms the people directly. It uses little energy and feels wonderfully comforting on a cold day.\n\nThe kotatsu is more than just a heater, though. It is a place where the family naturally comes together. People gather around it to eat, chat, watch television, read, or even doze off. Many Japanese people have fond memories of winter afternoons spent under the warm blanket, perhaps with a cat curled up nearby.\n\nSo the kotatsu is a simple but brilliant idea. It keeps people warm, saves energy, and gently draws the whole family together in the cold of winter.",
        summaryJa: "こたつ、日本の暖かい机について。日本に冬が来て空気が冷たくなると、多くの家族が暖まるためにとても特別な家具の周りに集まる。低い木の机に見えるが、心地よい秘密を隠している。この素晴らしい発明をこたつといい、多くの人にとって冬の家の暖かい中心だ。では、こたつとは正確には何か。下に小さな電気の暖房が取りつけられた低い机だ。机の枠の上に、天板を乗せる前に、厚い毛布か掛け布団を広げる。床に座って足を毛布の下に滑り込ませると、暖房の暖かさが周りに閉じ込められ、下半身がとても心地よく暖まる。伝統的な日本の家はしばしば全体は暖房されなかったので、こたつは巧妙な解決を与えた。部屋全体を暖める代わりに、人を直に暖める。ほとんどエネルギーを使わず、寒い日に素晴らしく心地よく感じる。だがこたつは暖房以上だ。家族が自然に集まる場だ。人々はその周りに集まって食べ、話し、テレビを見、本を読み、うたた寝さえする。多くの日本人が、暖かい毛布の下で過ごした冬の午後の、おそらく近くで丸くなった猫との、懐かしい思い出を持つ。こたつは単純だが見事な考えだ。人を暖め、エネルギーを省き、冬の寒さの中で家族全体をやさしく引き寄せる。",
        quiz: [
          { q: "What is a kotatsu?", options: ["A low table with a small electric heater underneath and a blanket", "A type of cooking pot", "A winter coat"], answer: 0 },
          { q: "How does a kotatsu save energy?", options: ["It warms the people directly instead of the whole room", "It uses no electricity and burns wood", "It only works in summer"], answer: 0 },
          { q: "Besides keeping people warm, what else does the kotatsu do?", options: ["It draws the family together to eat, chat, and relax", "It cleans the floor", "It cooks the dinner"], answer: 0 }
        ]
      },
      {
        id: "d1204-5",
        title: "Why Do We Sleep?",
        level: "★★☆",
        genre: "科学・カルチャー",
        text: "Every single night, we lie down, close our eyes, and spend hours in a strange state in which we are barely aware of the world around us. We spend about a third of our entire lives doing it. This is sleep, something so normal that we rarely stop to wonder about it. But why exactly do we, and almost all animals, need to sleep?\n\nScientists are still studying sleep, but they have learned that it does many important jobs for the body and mind. One of the most important is rest and repair. While you sleep, your body works quietly to repair itself, to grow, and to build up energy for the next day. This is why you often feel so much better after a good night's sleep when you are tired or unwell.\n\nSleep is also vital for the brain. During the day, your brain takes in a huge amount of information. Scientists believe that while you sleep, the brain sorts through this information, strengthens important memories, and clears away waste. In a sense, sleep helps to tidy up your mind.\n\nThis is why sleep matters so much for learning. Students who sleep well often remember their lessons better than those who stay up all night.\n\nWhen we do not get enough sleep, we feel tired, grumpy, and find it hard to think clearly.\n\nSo although sleep may look like doing nothing, it is really a busy and essential time. It quietly repairs our bodies and organises our minds, preparing us for each new day.",
        summaryJa: "なぜ眠るのかについて。毎晩、私たちは横になり、目を閉じ、周りの世界をほとんど意識しない奇妙な状態で何時間も過ごす。人生全体の約三分の一をそれに費やす。これが睡眠で、あまりに普通なので、ほとんど立ち止まって不思議に思わない。だがなぜ私たちは、そしてほぼすべての動物は、眠る必要があるのか。科学者はまだ睡眠を研究中だが、それが体と心に多くの重要な仕事をすると分かってきた。最も重要なものの一つは休息と修復だ。眠る間、体は静かに自らを修復し、成長し、翌日のためのエネルギーを蓄えようと働く。だから疲れていたり具合が悪かったりするとき、ぐっすり眠った後にずっと気分が良くなることが多い。睡眠は脳にも不可欠だ。昼の間、脳は膨大な量の情報を取り込む。科学者は、眠る間に脳がこの情報を整理し、重要な記憶を強め、老廃物を片づけると考えている。ある意味、睡眠は心を片づける助けになる。だから睡眠は学習にとても大切だ。よく眠る生徒は、徹夜する生徒より授業をよく覚えていることが多い。十分眠らないと、疲れ、不機嫌になり、はっきり考えるのが難しくなる。睡眠は何もしていないように見えても、実は忙しく不可欠な時だ。静かに体を修復し心を整理し、新しい一日に備えさせる。",
        quiz: [
          { q: "What is one of the most important jobs that sleep does for the body?", options: ["Rest and repair — the body repairs itself and builds up energy", "Making the body colder", "Stopping the heart"], answer: 0 },
          { q: "What do scientists believe the brain does while you sleep?", options: ["Sorts information, strengthens memories, and clears away waste", "Forgets everything learned that day", "Stops working completely forever"], answer: 0 },
          { q: "Why does sleep matter for learning?", options: ["Students who sleep well often remember their lessons better", "Sleep erases all lessons", "Learning only happens while awake all night"], answer: 0 }
        ]
      }
    ]
    },
    {
    date: "2026-12-03",
    passages: [
      {
        id: "d1203-1",
        title: "What Is a Franchise?",
        level: "★★☆",
        genre: "ビジネス",
        text: "Have you ever noticed that the same fast-food restaurant, coffee shop, or convenience store can be found in many different cities, and even in different countries? Each shop looks the same, sells the same products, and uses the same name. Often, this is possible because of a clever business idea called a franchise.\n\nA franchise is an arrangement between two sides. On one side is a successful company that has built a popular brand, a proven way of doing business, and a well-known name. On the other side is a person, often called the franchisee, who wants to run their own shop but would like to use that successful brand.\n\nHere is how it works. The company allows the person to open a shop using its name, its products, and its methods. In return, the person pays the company a fee, and usually a share of the money the shop earns. The company also teaches the owner how to run the business properly, so that every shop keeps the same high standard.\n\nThis idea has advantages for both sides. The shop owner gets to start a business with a trusted name and a ready-made plan, instead of building everything alone. The company, meanwhile, can spread to many new places quickly without paying for every shop itself.\n\nThis is why familiar shops seem to appear everywhere. So a franchise is really a partnership: one side lends its famous name and know-how, and the other side brings the energy to run a new shop.",
        summaryJa: "フランチャイズとは何かについて。同じファストフード店、喫茶店、コンビニが多くの異なる都市、さらには異なる国で見つかると気づいたことはないだろうか。どの店も同じに見え、同じ商品を売り、同じ名前を使う。しばしばこれは、フランチャイズという巧妙な商いの考えのおかげで可能になる。フランチャイズは二者の取り決めだ。一方は、人気の商標、実証済みの商いの仕方、よく知られた名前を築いた成功した会社だ。他方は、しばしば加盟者と呼ばれる人で、自分の店を営みたいが、その成功した商標を使いたい人だ。仕組みはこうだ。会社はその人に、自社の名前・商品・方法を使って店を開くことを許す。見返りにその人は会社に料金を払い、たいてい店の稼ぎの一部も払う。会社はまた店主に商いの正しい営み方を教え、どの店も同じ高い水準を保つ。この考えは双方に利点がある。店主は、すべてを独りで築く代わりに、信頼される名前と出来合いの計画で商いを始められる。一方会社は、店ごとに自ら払わずに、多くの新しい場所へ素早く広がれる。だから見慣れた店がどこにでも現れるように見える。フランチャイズは実は協業だ。一方が有名な名前と知識を貸し、他方が新しい店を営む活力を持ち込む。",
        quiz: [
          { q: "What is a franchise?", options: ["An arrangement where a person runs a shop using a successful company's brand and methods", "A shop that has no name", "A government office"], answer: 0 },
          { q: "What does the shop owner give the company in return?", options: ["A fee and usually a share of the money the shop earns", "Nothing at all", "Their own house"], answer: 0 },
          { q: "What is one advantage for the company?", options: ["It can spread to many new places quickly without paying for every shop itself", "It has to build each shop alone", "It loses its brand name"], answer: 0 }
        ]
      },
      {
        id: "d1203-2",
        title: "How Do Satellites Watch the Earth?",
        level: "★★☆",
        genre: "テクノロジー",
        text: "Far above our heads, hundreds of kilometres up in space, hundreds of machines are silently circling our planet. These are satellites. While some satellites help with phone calls or television, a great many of them have a special job: to look down and watch the Earth itself. But how do they do this, and why is it so useful?\n\nA satellite that watches the Earth is placed into an orbit, a path that lets it travel around the planet again and again without falling. From this high position, it has a wide and clear view of the land, the oceans, and the clouds below.\n\nThese satellites carry special instruments, a little like very powerful cameras. Some take detailed pictures of the ground. Others do not just see ordinary light; they can measure heat, moisture, or the colour of the sea, gathering information that human eyes could never notice from so far away.\n\nThe information they collect is extremely useful. Weather satellites watch storms and clouds, helping forecasters tell us if rain is coming. Other satellites track the health of forests and crops, measure the melting of ice, and help make the maps we use every day.\n\nBecause a satellite can see a huge area at once, and can pass over the same place regularly, it can watch how our planet changes over time.\n\nSo Earth-watching satellites are like patient eyes in the sky. They help us understand our weather, care for our environment, and see the whole planet as one connected world.",
        summaryJa: "人工衛星はどうやって地球を見ているのかについて。頭上はるか、宇宙の何百キロも上で、何百もの機械が静かに私たちの惑星を回っている。人工衛星だ。電話やテレビを助ける衛星もあるが、その多くには特別な仕事がある。見下ろして地球そのものを見ることだ。だがどうやって、なぜそれがそれほど役立つのか。地球を見る衛星は軌道に置かれる。落ちずに惑星の周りを何度も巡る道だ。この高い位置から、下の陸・海・雲を広くはっきり見渡せる。この衛星は特別な機器を積む。とても強力なカメラのようなものだ。地面の詳細な写真を撮るものもある。普通の光を見るだけでなく、熱・湿り・海の色を測り、これほど遠くから人の目では決して気づけない情報を集めるものもある。集める情報はきわめて役立つ。気象衛星は嵐や雲を見張り、予報士が雨の到来を伝える助けになる。他の衛星は森林や作物の健康を追い、氷の融解を測り、毎日使う地図を作る助けになる。衛星は一度に広大な地域を見られ、同じ場所を定期的に通れるので、惑星が時とともにどう変わるかを見張れる。地球を見る衛星は、空の忍耐強い目のようだ。天気を理解し、環境を世話し、惑星全体を一つのつながった世界として見る助けになる。",
        quiz: [
          { q: "What special job do many satellites have?", options: ["To look down and watch the Earth", "To cook food in space", "To carry people to the Moon every day"], answer: 0 },
          { q: "What can some Earth-watching instruments measure besides ordinary light?", options: ["Heat, moisture, or the colour of the sea", "The taste of food", "The sound of music"], answer: 0 },
          { q: "Why can a satellite watch how the planet changes over time?", options: ["It can see a huge area and pass over the same place regularly", "It never moves at all", "It stays on the ground"], answer: 0 }
        ]
      },
      {
        id: "d1203-3",
        title: "What Is a Treaty?",
        level: "★★★",
        genre: "世界情勢",
        text: "When two friends make an important promise to each other, they might shake hands, or perhaps write it down so that neither forgets. Countries do something similar. When nations decide to agree on something important, they often create a formal written agreement called a treaty.\n\nA treaty is a serious, official promise between two or more countries. The leaders or representatives of each nation discuss carefully what they want to agree on. Once they are happy with the words, they sign the document, and their countries promise to follow what it says. Because a treaty is written down and signed, it is much stronger and clearer than a spoken promise.\n\nCountries make treaties about many different things. Some treaties are about peace, ending a conflict or promising not to attack one another. Others are about trade, allowing countries to buy and sell goods more easily. Still others deal with shared problems that no single country can solve alone, such as protecting the oceans, caring for the environment, or exploring space.\n\nTreaties matter because our world is deeply connected. Many challenges and opportunities cross borders, and treaties give nations a trusted way to work together and to keep their word.\n\nOf course, a treaty depends on trust. It works only if the countries that sign it keep their promises. When they do, treaties can bring years of peace and cooperation.\n\nSo a treaty is, at heart, a written promise between nations, a powerful tool that lets the countries of the world build agreements they can rely on.",
        summaryJa: "条約とは何かについて。二人の友が互いに重要な約束をするとき、握手するか、どちらも忘れぬよう書き留めるかもしれない。国々も似たことをする。国家が重要な何かに合意すると決めると、しばしば条約と呼ばれる正式な書面の合意を作る。条約は、二つ以上の国の間の真剣で公式な約束だ。各国の指導者や代表が、何に合意したいか慎重に論じる。言葉に満足すると、文書に署名し、その国々は書かれた内容に従うと約束する。条約は書き留められ署名されるので、口頭の約束よりずっと強く明確だ。国々は多くの異なることについて条約を作る。平和についての条約もあり、争いを終えたり互いに攻めないと約束したりする。貿易についてのものもあり、国々が品をより容易に売買できるようにする。一国だけでは解けない共有の問題を扱うものもあり、海を守る、環境を世話する、宇宙を探るなどだ。条約が大切なのは、世界が深くつながっているからだ。多くの課題や好機が国境を越え、条約は国々が協力し約束を守る信頼できる方法を与える。もちろん条約は信頼に頼る。署名した国々が約束を守ってこそ働く。守れば、条約は長年の平和と協力をもたらしうる。条約は要するに国家間の書面の約束で、世界の国々が頼れる合意を築ける強力な道具だ。",
        quiz: [
          { q: "What is a treaty?", options: ["A formal written agreement between two or more countries", "A kind of map", "A spoken joke between friends"], answer: 0 },
          { q: "Why is a treaty stronger than a spoken promise?", options: ["Because it is written down and signed", "Because it is kept secret", "Because it is said very loudly"], answer: 0 },
          { q: "What does a treaty ultimately depend on?", options: ["Trust — the countries keeping their promises", "The weather", "The size of each country"], answer: 0 }
        ]
      },
      {
        id: "d1203-4",
        title: "Toshikoshi Soba: New Year's Eve Noodles",
        level: "★★☆",
        genre: "日本",
        text: "On the last evening of the year, the thirty-first of December, millions of families across Japan share a simple but meaningful meal. They sit down together to eat a warm bowl of soba, long thin noodles made from buckwheat. This special New Year's Eve dish is called toshikoshi soba, which means \"year-crossing noodles.\"\n\nWhy noodles, and why on this particular night? The tradition carries several gentle meanings. One idea comes from the shape of the noodles. Because soba noodles are long and thin, people eat them hoping for a long and healthy life in the year to come.\n\nThere is a second, lovely meaning. Soba noodles are quite soft and break easily when you bite them. For this reason, eating them on New Year's Eve is said to represent cutting off the hardships, worries, and bad luck of the old year, so that you can start the new year fresh and free.\n\nThe dish itself is simple and comforting. The noodles are usually served in a warm, savoury broth, sometimes with toppings such as green onion, tempura, or a slice of fish cake. Families often eat them late in the evening, as the old year comes to a close.\n\nEating toshikoshi soba is a quiet, thoughtful custom, very different from a loud party. It is a peaceful moment of reflection shared with loved ones.\n\nSo these humble noodles are much more than a late-night snack. They are a warm wish for long life and a clean, hopeful start to the new year.",
        summaryJa: "年越しそばについて。年の最後の夕べ、十二月三十一日、日本中の何百万もの家族が、単純だが意味深い食事を分かち合う。皆で座り、温かい一杯のそば、蕎麦から作る長く細い麺を食べる。この特別な大晦日の料理を年越しそばといい、「年を越す麺」を意味する。なぜ麺で、なぜこの特別な夜なのか。この伝統は幾つかの穏やかな意味を持つ。一つの考えは麺の形から来る。そばの麺は長く細いので、人々は来る年の長く健やかな命を願って食べる。二つ目の素敵な意味がある。そばの麺はかなり柔らかく、噛むと容易に切れる。このため、大晦日に食べることは、古い年の苦労・心配・悪運を断ち切り、新しい年を新たに自由に始められるよう表すと言われる。料理そのものは単純で心地よい。麺はたいてい温かく風味豊かな汁で供され、時に葱・天ぷら・かまぼこの一切れなどの具が添えられる。家族はよく、古い年が終わりに近づく夜遅くに食べる。年越しそばを食べるのは、騒がしい宴とはまるで違う、静かで思慮深い習慣だ。愛する人と分かち合う平和な省みの時だ。この質素な麺は夜食以上だ。長い命と、新しい年への清く希望に満ちた始まりへの、温かい願いだ。",
        quiz: [
          { q: "What does 'toshikoshi soba' mean?", options: ["Year-crossing noodles", "Morning rice", "Summer sweets"], answer: 0 },
          { q: "Why do people eat long, thin soba noodles on New Year's Eve?", options: ["Hoping for a long and healthy life in the coming year", "Because they are the cheapest food", "To stay awake all night"], answer: 0 },
          { q: "What is said to be represented by the noodles breaking easily?", options: ["Cutting off the hardships and bad luck of the old year", "Breaking the dishes for fun", "Making the meal last longer"], answer: 0 }
        ]
      },
      {
        id: "d1203-5",
        title: "How Do We Measure Time So Precisely?",
        level: "★★☆",
        genre: "科学・カルチャー",
        text: "We all use clocks every day, but have you ever wondered how a clock actually keeps time? And how can some special clocks be so accurate that they would not lose even a single second in millions of years? The answer lies in a simple idea: to measure time, you need to count something that repeats at a perfectly steady rate.\n\nThink of an old pendulum clock. The pendulum swings back and forth, and each swing takes the same amount of time. The clock simply counts these steady swings to measure the passing seconds. A modern wristwatch uses the same idea, but instead of a swinging pendulum, it uses a tiny piece of quartz crystal that vibrates very fast when a small electric current passes through it. Counting these rapid, regular vibrations gives very accurate time.\n\nBut scientists wanted to measure time even more precisely, so they looked at something astonishingly steady: atoms. Tiny atoms naturally vibrate at an incredibly fast and regular rate, always the same. A clock that counts these atomic vibrations is called an atomic clock, and it is the most accurate kind of clock we have.\n\nWhy does such precision matter? Surprisingly, it affects daily life. The satellite systems that help your phone find its location depend on atomic clocks. Without such precise timekeeping, the maps on our phones would not work properly.\n\nSo measuring time is really the art of counting something steady, from a slow swinging pendulum to the invisible, perfectly regular beat of an atom.",
        summaryJa: "どうやってそれほど精密に時間を測るのかについて。私たちは毎日時計を使うが、時計が実際にどう時を刻むか考えたことはあるだろうか。そしてなぜ、ある特別な時計は何百万年に一秒も狂わぬほど正確なのか。答えは単純な考えにある。時間を測るには、完全に一定の割合で繰り返す何かを数える必要がある。古い振り子時計を考えよう。振り子は前後に揺れ、各揺れは同じ時間がかかる。時計はこの一定の揺れを数えて、過ぎる秒を測るだけだ。現代の腕時計も同じ考えを使うが、揺れる振り子でなく、小さな電流が通ると非常に速く振動する水晶の小片を使う。この速く規則的な振動を数えると、とても正確な時間が得られる。だが科学者はさらに精密に測りたかったので、驚くほど一定の何か、原子に目を向けた。小さな原子は自然に、信じがたく速く規則的な割合で、常に同じく振動する。この原子の振動を数える時計を原子時計といい、私たちの持つ最も正確な時計だ。なぜそんな精密さが大切なのか。意外にも日常に影響する。電話の位置を見つける助けになる衛星の仕組みは原子時計に頼る。そんな精密な計時がなければ、電話の地図はきちんと働かない。時間を測ることは、ゆっくり揺れる振り子から、原子の見えない完全に規則的な拍動まで、一定の何かを数える技だ。",
        quiz: [
          { q: "What do you need to count in order to measure time?", options: ["Something that repeats at a perfectly steady rate", "The number of people in a room", "The colour of the sky"], answer: 0 },
          { q: "What does a modern wristwatch use to keep time?", options: ["A tiny piece of quartz crystal that vibrates very fast", "A swinging pendulum", "A burning candle"], answer: 0 },
          { q: "Why does very precise timekeeping matter in daily life?", options: ["Satellite systems that find your phone's location depend on it", "It makes clocks look nicer", "It has no effect on daily life"], answer: 0 }
        ]
      }
    ]
    },
    {
    date: "2026-12-02",
    passages: [
      {
        id: "d1202-1",
        title: "What Is a Supply Chain?",
        level: "★★☆",
        genre: "ビジネス",
        text: "Think about a simple chocolate bar sitting in a shop. It seems like an ordinary object, but to reach that shelf, it has travelled through a long and complicated journey. The whole path that a product takes, from the very beginning to the moment you buy it, is called a supply chain.\n\nLet us follow our chocolate bar. First, cocoa beans must be grown on farms, often in warm countries far away. Then the beans are collected and sold to a company that turns them into chocolate. This factory also needs other ingredients, like sugar and milk, which come from their own farms and suppliers. Once the chocolate bar is made and wrapped, it must be packed into boxes, loaded onto trucks or ships, and carried to shops all around the world. Finally, a shop worker places it on the shelf, ready for you.\n\nEvery one of these steps, the farmers, the factories, the trucks, the shops, is a link in the supply chain. If just one link is broken, perhaps a ship is delayed or a crop fails, the whole chain can be affected, and the product may not arrive on time.\n\nBecause of this, companies work very hard to manage their supply chains smoothly. They plan carefully to make sure that materials, factories, and transport all work together.\n\nSo a supply chain is the hidden journey behind every product we use. The next time you pick something off a shelf, remember the long chain of people and steps that brought it to you.",
        summaryJa: "サプライチェーン（供給の連鎖）とは何かについて。店に置かれた単純な板チョコを思い浮かべよう。ありふれた品に見えるが、その棚に届くまでに、長く複雑な旅をしてきた。商品がたどる道の全体、ごく初めから買う瞬間までを、サプライチェーンという。板チョコを追ってみよう。まずカカオ豆が農場で育てられねばならない。しばしば遠い暖かい国だ。次に豆が集められ、チョコに変える会社に売られる。この工場は砂糖や牛乳など他の材料も要り、それらも各自の農場や供給者から来る。チョコができて包まれると、箱に詰められ、トラックや船に積まれ、世界中の店へ運ばれる。最後に店員が棚に置き、あなたの用意が整う。これらの各段階、農家・工場・トラック・店は、連鎖の輪だ。たった一つの輪が切れれば、例えば船が遅れたり作物が不作だったりすれば、連鎖全体が影響を受け、商品が間に合わないかもしれない。だから会社は供給の連鎖を滑らかに管理しようと懸命に働く。材料・工場・輸送がすべて連携するよう、慎重に計画する。サプライチェーンは、使うすべての商品の背後の見えない旅だ。次に棚から何かを取るとき、それを届けた長い人と段階の連鎖を思い出そう。",
        quiz: [
          { q: "What is a supply chain?", options: ["The whole path a product takes from the beginning to when you buy it", "A type of metal chain", "A shop's cash register"], answer: 0 },
          { q: "What can happen if one link in the chain is broken?", options: ["The whole chain can be affected and the product may be late", "The product becomes free", "Nothing changes at all"], answer: 0 },
          { q: "Why do companies work hard to manage supply chains?", options: ["To make sure materials, factories, and transport all work together", "To make products disappear", "To avoid selling anything"], answer: 0 }
        ]
      },
      {
        id: "d1202-2",
        title: "How Does a Touchscreen Work?",
        level: "★★☆",
        genre: "テクノロジー",
        text: "The screen of a modern phone or tablet feels almost magical. You touch it with your finger, and it instantly knows exactly where you pressed, letting you tap buttons, type messages, and slide pictures across the glass. But how does a flat sheet of glass know where your finger is?\n\nMost modern touchscreens use a clever idea based on electricity. The surface of the screen is covered with a thin, invisible layer that can carry a tiny electric charge. This layer holds a small, even amount of electricity all across the screen.\n\nHere is the clever part. The human body also conducts electricity. So when your finger touches the glass, it draws away a tiny bit of the screen's electric charge at that exact spot. The device is constantly measuring the electricity across the whole screen. When it notices a small change at one point, it knows that is where your finger is touching.\n\nThe screen is like a fine grid, and the device can work out the position of the change very precisely. It can even follow your finger as it moves, which is how sliding and swiping work. Clever screens can also notice two or more fingers at once, letting you zoom in and out.\n\nBecause this method relies on the electricity in your skin, it usually does not work if you wear thick gloves, since the glove blocks the connection.\n\nSo a touchscreen works by sensing the tiny electrical change your finger makes. It is a beautiful example of invisible science working silently under your fingertips.",
        summaryJa: "タッチスクリーンの仕組みについて。現代の電話やタブレットの画面はほとんど魔法のように感じる。指で触れると、どこを押したか即座に正確に分かり、ボタンを押し、メッセージを打ち、ガラスの上で絵を滑らせられる。だが平らなガラスの板はどうして指の位置を知るのか。現代のタッチスクリーンの多くは、電気に基づく巧妙な考えを使う。画面の表面は、小さな電荷を運べる薄く見えない層で覆われている。この層は画面全体に小さく均一な量の電気を保つ。ここが巧妙だ。人の体も電気を通す。だから指がガラスに触れると、そのまさにその点で画面の電荷をほんの少し引き去る。装置は絶えず画面全体の電気を測っている。ある点で小さな変化に気づくと、そこが指の触れている所だと分かる。画面は細かい格子のようで、装置は変化の位置をとても正確に割り出せる。指が動くのを追うこともでき、これが滑らせる操作の仕組みだ。巧妙な画面は二本以上の指を同時に気づくこともでき、拡大縮小ができる。この方法は皮膚の電気に頼るので、厚い手袋をすると、手袋がつながりを遮るため、たいてい働かない。タッチスクリーンは、指が作る小さな電気の変化を感知して働く。指先の下で静かに働く見えない科学の美しい例だ。",
        quiz: [
          { q: "What does a modern touchscreen's surface hold?", options: ["A small, even amount of electric charge across the screen", "A layer of water", "Tiny moving gears"], answer: 0 },
          { q: "What happens when your finger touches the glass?", options: ["It draws away a tiny bit of the screen's electric charge at that spot", "It heats the whole screen", "It adds colour to the glass"], answer: 0 },
          { q: "Why might a touchscreen not work with thick gloves?", options: ["The glove blocks the electrical connection with your skin", "The glove is too warm", "The screen cannot see the glove's colour"], answer: 0 }
        ]
      },
      {
        id: "d1202-3",
        title: "What Is the United Nations?",
        level: "★★★",
        genre: "世界情勢",
        text: "Our world is made up of around two hundred different countries, each with its own people, government, and ideas. With so many nations sharing one planet, problems and disagreements are bound to happen. To help countries talk to one another and work together peacefully, almost all of them belong to a single great organisation: the United Nations.\n\nThe United Nations, often shortened to the UN, was created after the Second World War, a terrible conflict that affected the whole world. Nations wanted to build a place where countries could discuss their problems with words instead of weapons, and so prevent such wars from happening again. Today, nearly every country in the world is a member.\n\nThe UN gives countries a place to meet and talk. Representatives from all the member nations gather to discuss the great issues of the day, such as peace, health, poverty, and the environment. When countries disagree, the UN tries to help them find a peaceful solution through discussion.\n\nThe UN does much more than talk, however. It also runs many programmes that help people around the world. It sends food to regions suffering from hunger, helps children get an education, fights diseases, and assists people who have had to flee their homes.\n\nOf course, with so many different countries, the UN cannot solve every problem, and nations do not always agree. But it remains a vital place where the world can come together.\n\nSo the United Nations is, above all, a meeting place for humanity, built on the simple hope that talking is better than fighting.",
        summaryJa: "国際連合（国連）とは何かについて。私たちの世界は約二百の異なる国からなり、各国に独自の人々・政府・考えがある。これほど多くの国が一つの惑星を分け合えば、問題や対立は起こらざるをえない。国々が互いに話し、平和に協力するのを助けるため、ほぼすべての国が一つの大きな組織に属する。国際連合だ。国際連合、しばしば国連と略されるものは、第二次世界大戦の後に作られた。世界全体に影響した恐ろしい争いだ。国々は、武器でなく言葉で問題を論じ、そうした戦争の再発を防げる場を築きたかった。今日、世界のほぼすべての国が加盟国だ。国連は国々が会って話す場を与える。全加盟国の代表が集まり、平和・健康・貧困・環境など当代の大きな問題を論じる。国々が対立すると、国連は話し合いで平和的な解決を見つける手助けをしようとする。だが国連は話す以上のことをする。世界中の人を助ける多くの事業も運営する。飢えに苦しむ地域に食料を送り、子どもが教育を受けるのを助け、病気と闘い、家を追われた人を支える。もちろん、これほど多くの国があるので、国連はすべての問題を解けず、国々は常に一致するわけではない。それでも世界が集える不可欠な場であり続ける。国連は何より、話す方が戦うよりよいという単純な希望の上に築かれた人類の集いの場だ。",
        quiz: [
          { q: "Why was the United Nations created?", options: ["So countries could discuss problems with words instead of weapons", "To build a new country", "To sell goods between shops"], answer: 0 },
          { q: "What is one thing the UN does besides talking?", options: ["It runs programmes that send food, fight diseases, and help children learn", "It builds cars", "It makes films"], answer: 0 },
          { q: "What simple hope is the UN built on?", options: ["That talking is better than fighting", "That every country should be the same", "That weapons solve problems"], answer: 0 }
        ]
      },
      {
        id: "d1202-4",
        title: "Oseibo: Year-End Gifts of Thanks",
        level: "★★☆",
        genre: "日本",
        text: "As the year comes to an end in December, a thoughtful custom appears in shops and homes across Japan. People carefully choose gifts to send to those they wish to thank. This warm tradition of giving year-end presents is called oseibo.\n\nThe idea behind oseibo is gratitude. Throughout the year, many people help and support us: a kind boss, a helpful teacher, a family doctor, or dear relatives. Oseibo is a way of saying thank you to these people for their care and kindness over the past year. It is less about the gift itself and more about expressing heartfelt appreciation.\n\nWhat do people give? Oseibo gifts are usually practical, everyday items that a household can enjoy. Popular choices include fine food and drink, such as beautiful fruit, sweets, cooking oil, ham, or tea. The gift is often nicely wrapped and sent during the first half of December.\n\nTraditionally, people would visit in person to deliver their gift and bow politely. Today, because life is busy, many people order oseibo from department stores and have it delivered directly, though the feeling of thanks remains just as important.\n\nTogether with the summer gift-giving custom called ochugen, oseibo marks one of the two main gift seasons in Japan.\n\nSo oseibo is a gentle and graceful way of closing the year. It is a reminder to pause, think of the people who have helped us, and thank them warmly before the new year begins.",
        summaryJa: "お歳暮、年末の感謝の贈り物について。十二月に年が終わりに近づくと、思いやりのある習慣が日本中の店や家に現れる。人々は感謝したい相手に送る贈り物を丁寧に選ぶ。この年末の贈り物を贈る温かい伝統をお歳暮という。お歳暮の背後の考えは感謝だ。一年を通じ、多くの人が私たちを助け支える。親切な上司、助けてくれる先生、かかりつけの医師、大切な親族。お歳暮は、過ぎた一年の世話と親切への礼をこうした人に言う方法だ。贈り物そのものより、心からの感謝を表すことが大切だ。何を贈るのか。お歳暮の品はたいてい、家庭で楽しめる実用的な日用品だ。人気の選択は、美しい果物、菓子、食用油、ハム、茶など、よい食べ物や飲み物だ。品はよく美しく包まれ、十二月の前半に送られる。昔は人が直に訪ねて品を届け、礼儀正しく頭を下げた。今は暮らしが忙しいので、多くの人が百貨店でお歳暮を注文し直に配達させるが、感謝の気持ちは変わらず大切だ。お中元という夏の贈り物の習慣と並び、お歳暮は日本の二大贈り物の季節の一つを示す。お歳暮は、年を閉じる穏やかで優美な方法だ。立ち止まり、助けてくれた人を思い、新年の前に温かく礼を言う合図だ。",
        quiz: [
          { q: "What is the main idea behind oseibo?", options: ["Showing gratitude to people who have helped you during the year", "Winning a competition", "Selling old items"], answer: 0 },
          { q: "What kind of gifts are usually given for oseibo?", options: ["Practical, everyday items like fine food and drink", "Cars and houses", "Live animals"], answer: 0 },
          { q: "When is oseibo usually sent?", options: ["During the first half of December", "In the middle of summer", "On New Year's Day"], answer: 0 }
        ]
      },
      {
        id: "d1202-5",
        title: "How Does Our Sense of Smell Work?",
        level: "★★☆",
        genre: "科学・カルチャー",
        text: "Imagine walking into a kitchen and immediately smelling fresh bread, or catching the scent of flowers in a garden. Our sense of smell can bring us great pleasure, warn us of danger, and even stir powerful memories. But how does the nose actually detect all these different smells?\n\nThe secret is that smells are made of tiny, invisible particles floating in the air. When something has a smell, it is releasing these particles, which drift through the air around it. When you breathe in, these particles travel up into your nose along with the air.\n\nHigh up inside your nose is a special patch of cells that act as smell detectors. These cells are covered in tiny receptors, each shaped to catch particular kinds of particles, a little like locks waiting for the right keys. When a smell particle fits into a matching receptor, that cell sends a signal to the brain.\n\nYour brain then does the clever work. It receives the pattern of signals from many different smell cells and recognises it as a particular smell, such as coffee, rain, or roses. Humans can tell apart a huge number of different smells in this way.\n\nSmell is also closely linked to memory and emotion in the brain, which is why a single scent can suddenly bring back a strong memory from long ago.\n\nSo your sense of smell works by catching tiny particles from the air and turning them into signals your brain can understand. It is a quiet but powerful window onto the world around you.",
        summaryJa: "嗅覚はどう働くのかについて。台所に入ってすぐ焼きたてのパンの匂いを嗅ぎ、庭で花の香りを捉えると想像しよう。嗅覚は大きな喜びをもたらし、危険を知らせ、強い記憶さえ呼び起こす。だが鼻はどうやってこれらの異なる匂いを感知するのか。秘密は、匂いが空気中に漂う小さく見えない粒でできていることだ。何かに匂いがあるとき、それはこの粒を放ち、周りの空気を漂う。息を吸うと、この粒が空気とともに鼻の中へ上っていく。鼻の奥高くに、匂いの感知器として働く特別な細胞の一画がある。この細胞は小さな受容体で覆われ、各受容体は特定の種類の粒を捉える形をしている。ちょうど正しい鍵を待つ錠のようだ。匂いの粒が合う受容体にはまると、その細胞は脳に信号を送る。次に脳が巧妙な仕事をする。多くの異なる匂い細胞からの信号の型を受け取り、珈琲・雨・薔薇など特定の匂いと認める。人はこうして膨大な数の異なる匂いを見分けられる。嗅覚は脳の中で記憶や感情とも密に結びつき、だから一つの香りが昔の強い記憶を突然呼び戻せる。嗅覚は、空気中の小さな粒を捉え、脳が分かる信号に変えて働く。周りの世界への静かだが強力な窓だ。",
        quiz: [
          { q: "What are smells made of?", options: ["Tiny, invisible particles floating in the air", "Small drops of coloured water", "Beams of light"], answer: 0 },
          { q: "What do the smell receptors in your nose do?", options: ["Catch particular kinds of particles, like locks waiting for the right keys", "Make noise when you breathe", "Produce new smells"], answer: 0 },
          { q: "Why can a single scent suddenly bring back an old memory?", options: ["Smell is closely linked to memory and emotion in the brain", "Smells are stored in the nose forever", "Memories are made in the nose"], answer: 0 }
        ]
      }
    ]
    },
    {
    date: "2026-12-01",
    passages: [
      {
        id: "d1201-1",
        title: "What Is Advertising?",
        level: "★★☆",
        genre: "ビジネス",
        text: "Every day, almost everywhere you look, someone is trying to tell you about a product. You see posters on the street, videos before an online clip, bright signs in shop windows, and messages on your phone. All of these are examples of advertising. But what exactly is it, and why do companies spend so much money on it?\n\nAdvertising is the way companies tell people about their products or services, and try to persuade them to buy. When a company makes something new, a problem appears: how will anyone know that it exists? A wonderful product is useless if nobody has ever heard of it. Advertising solves this problem by spreading the message far and wide.\n\nGood advertising usually tries to do a few things. First, it makes people aware that a product exists. Second, it explains why the product might be useful or enjoyable. And third, it tries to make the product feel attractive, so that people want it and remember its name.\n\nCompanies advertise in many places: on television, on websites, in newspapers, on buses, and on social media. They often pay famous people to use their products, or create catchy songs and clever pictures to catch our attention.\n\nOf course, as customers, it is wise to think carefully. Advertising shows us the best side of a product, not its faults. A smart shopper enjoys the clever ideas but still asks, \"Do I really need this?\"\n\nSo advertising is simply the art of telling people about products, and gently persuading them. It is a powerful and unavoidable part of the modern world.",
        summaryJa: "広告とは何かについて。ほぼどこを見ても、毎日、誰かがあなたに商品を伝えようとしている。街のポスター、オンライン動画の前の映像、店先の明るい看板、電話に届くメッセージ。すべて広告の例だ。だが広告とは正確には何で、なぜ会社はそれに多額を使うのか。広告とは、会社が人々に自社の商品やサービスを伝え、買うよう説得しようとする方法だ。会社が新しいものを作ると、問題が生じる。それが存在すると誰が知るのか。素晴らしい商品も、誰も聞いたことがなければ役に立たない。広告はこの問題を、遠く広くメッセージを広めて解決する。よい広告はたいてい幾つかのことをしようとする。第一に、商品の存在に気づかせる。第二に、なぜ役立つか楽しいかを説明する。第三に、商品を魅力的に感じさせ、人々が欲しがり名前を覚えるようにする。会社はテレビ、ウェブサイト、新聞、バス、交流サイトなど多くの場で広告する。有名な人に商品を使ってもらったり、覚えやすい歌や巧みな絵で注意を引いたりする。もちろん、客として慎重に考えるのが賢い。広告は商品の最もよい面を見せ、欠点は見せない。賢い買い手は巧みな工夫を楽しみつつ、「本当にこれが要るか」と問う。広告とは、人々に商品を伝え、やさしく説得する技だ。現代世界の強力で避けがたい一部だ。",
        quiz: [
          { q: "What is advertising?", options: ["The way companies tell people about products and persuade them to buy", "A way to make products for free", "A kind of tax"], answer: 0 },
          { q: "What problem does advertising solve for a new product?", options: ["Letting people know the product exists", "Making the product cheaper to build", "Removing all its faults"], answer: 0 },
          { q: "What does the passage say a smart shopper does?", options: ["Enjoys the clever ideas but still asks if they really need it", "Buys everything advertised", "Never looks at any advertising"], answer: 0 }
        ]
      },
      {
        id: "d1201-2",
        title: "How Does a Zipper Work?",
        level: "★★☆",
        genre: "テクノロジー",
        text: "Look at a jacket, a bag, or a pair of trousers, and you will probably find a zipper. With a single easy pull, it joins two edges together tightly, and with another pull, it opens them again. It is one of the most common and useful inventions in the world. But how does this simple-looking device actually work?\n\nThe secret of the zipper lies in its teeth. Along each of the two sides, there is a row of small teeth, usually made of metal or plastic. If you look closely, you will see that each tooth has a little bump on top and a small hollow underneath. The teeth on the two sides are designed to fit neatly into each other, like tiny hooks.\n\nBut the teeth cannot join by themselves. That is the job of the little part you hold and pull, called the slider. Inside the slider are clever, Y-shaped channels. As you pull the slider up, it guides the two rows of teeth together and presses them so that each tooth locks firmly into the space between two teeth on the other side.\n\nWhen you pull the slider down instead, the channels inside do the opposite. They gently force the locked teeth apart again, and the zipper opens.\n\nSo a zipper works by hooking two rows of teeth together, one pair at a time, guided by the moving slider. The next time you zip up your coat on a cold day, you can admire the simple but brilliant engineering working right under your fingers.",
        summaryJa: "ファスナー（ジッパー）の仕組みについて。上着やかばん、ズボンを見れば、たいていファスナーが見つかる。一度さっと引くだけで二つの縁をぴたりと合わせ、もう一度引けばまた開く。世界で最も一般的で便利な発明の一つだ。だがこの単純に見える装置はどう働くのか。ファスナーの秘密は歯にある。二つの側それぞれに、小さな歯の列が並ぶ。たいてい金属か樹脂だ。よく見ると、各歯は上に小さな突起、下に小さなくぼみがある。二側の歯は、小さな鉤のように、互いにきちんとはまるよう作られている。だが歯だけでは合わさらない。それが、手で持って引く小さな部分、スライダーの仕事だ。スライダーの中には巧妙なY字の通り道がある。スライダーを上へ引くと、二列の歯を導いて合わせ、押しつけ、各歯が反対側の二歯の間の空間にしっかりはまる。代わりにスライダーを下へ引くと、中の通り道が逆を行う。かみ合った歯をやさしく引き離し、ファスナーが開く。ファスナーは、動くスライダーに導かれ、二列の歯を一対ずつかみ合わせて働く。寒い日に上着を閉めるとき、指の下で働く単純だが見事な工学に感心できる。",
        quiz: [
          { q: "Where does the secret of the zipper lie?", options: ["In its two rows of small teeth that hook together", "In a hidden battery", "In a small magnet"], answer: 0 },
          { q: "What is the job of the slider?", options: ["To guide the teeth together or apart as it moves", "To cut the fabric", "To colour the zipper"], answer: 0 },
          { q: "What happens when you pull the slider down?", options: ["The channels force the locked teeth apart and the zipper opens", "The teeth lock together more tightly", "Nothing happens at all"], answer: 0 }
        ]
      },
      {
        id: "d1201-3",
        title: "What Do Embassies Do?",
        level: "★★★",
        genre: "世界情勢",
        text: "In many capital cities around the world, you can find grand buildings flying the flags of foreign countries. These are embassies. An embassy is an official office that one country keeps in another country. For example, Japan has an embassy in France, and France has an embassy in Japan. But what is the purpose of these offices, and why does nearly every country have them?\n\nAn embassy has several important jobs. Perhaps the most important is to represent its home country and to build a good relationship between the two nations. The leader of an embassy, called an ambassador, speaks for their country, carries messages between the two governments, and works to solve problems peacefully through discussion rather than conflict.\n\nAn embassy also helps its own citizens when they are abroad. Imagine a traveller who loses their passport, or who has a serious emergency in a foreign land. They can go to their country's embassy for help and advice. In this way, the embassy acts like a helpful home base far from home.\n\nEmbassies do other useful work too. They help people from the other country apply to visit, encourage trade and business between the two nations, and share culture, such as art, language, and food.\n\nBecause an embassy represents another country, it is treated with special respect, and its staff follow special international rules.\n\nSo embassies are quiet but vital bridges between nations. Through them, countries talk to one another, help their travelling citizens, and build the friendly ties that keep our connected world running smoothly.",
        summaryJa: "大使館は何をするのかについて。世界の多くの首都で、外国の旗を掲げた立派な建物が見つかる。これが大使館だ。大使館とは、ある国が別の国に置く公式の事務所だ。例えば日本はフランスに大使館を持ち、フランスは日本に大使館を持つ。だがこの事務所の目的は何で、なぜほぼすべての国が持つのか。大使館には幾つかの重要な仕事がある。おそらく最も重要なのは、母国を代表し、二国間のよい関係を築くことだ。大使館の長、大使と呼ばれる人は、自国を代弁し、二政府の間でメッセージを運び、対立でなく話し合いで問題を平和に解こうと働く。大使館はまた、自国の市民が外国にいるとき助ける。旅行者がパスポートを失くす、外国で重大な緊急事態に遭う、と想像しよう。自国の大使館に助言と助けを求めに行ける。こうして大使館は、家から遠い頼れる拠点のように働く。大使館は他の役立つ仕事もする。相手国の人の訪問申請を助け、二国間の貿易や商いを促し、芸術・言語・食などの文化を分かち合う。大使館は他国を代表するので、特別な敬意で扱われ、職員は特別な国際規則に従う。大使館は国々の間の静かだが不可欠な橋だ。これを通じ、国々は互いに話し、旅する市民を助け、つながった世界を滑らかに保つ友好の絆を築く。",
        quiz: [
          { q: "What is an embassy?", options: ["An official office that one country keeps in another country", "A large shopping centre", "A type of airport"], answer: 0 },
          { q: "How does an embassy help its own citizens abroad?", options: ["It gives help and advice, for example if they lose a passport", "It sells them houses", "It teaches them to fly planes"], answer: 0 },
          { q: "What is one way an embassy builds good relations?", options: ["The ambassador carries messages and solves problems through discussion", "By closing its doors to everyone", "By starting conflicts"], answer: 0 }
        ]
      },
      {
        id: "d1201-4",
        title: "Bonenkai: The Year-End Party",
        level: "★★☆",
        genre: "日本",
        text: "As December arrives in Japan and the year draws to a close, a cheerful custom fills restaurants across the country: the bonenkai. The word bonenkai can be translated as a \"forget-the-year gathering.\" It is a party, usually held in December, where groups of people come together to eat, drink, and happily leave the troubles of the past year behind them.\n\nWho holds these parties? Almost everyone. Companies often hold a bonenkai for their workers, giving colleagues a chance to relax together away from the office. Groups of friends, clubs, and teams hold them too. For many people, December is a busy month filled with several of these gatherings.\n\nThe idea behind the bonenkai is warm and simple. The year may have had its difficulties, its stresses, and its disappointments. The bonenkai is a chance to put all of that aside, to thank one another for the hard work of the year, and to enjoy good food and good company. People laugh, share stories, and look forward to a fresh start in the new year.\n\nA typical bonenkai takes place at a restaurant, with plenty of food and drink shared around a table. The mood is relaxed and friendly, and even people who are usually quite formal at work can chat and laugh freely.\n\nSo the bonenkai is more than just a party. It is a lovely way of closing the year with gratitude and good cheer, releasing old worries, and strengthening the bonds between the people we work and live alongside.",
        summaryJa: "忘年会について。日本に十二月が来て年が終わりに近づくと、明るい習慣が全国の飲食店を満たす。忘年会だ。忘年会という語は「年を忘れる集まり」と訳せる。たいてい十二月に開かれる宴で、人々が集まって食べ、飲み、過ぎた年の苦労を楽しく後にする。誰がこの宴を開くのか。ほぼ皆だ。会社はよく従業員のために忘年会を開き、同僚が職場を離れて一緒にくつろぐ機会を与える。友人の集まり、クラブ、チームも開く。多くの人にとって十二月は、こうした集まりが幾つも詰まった忙しい月だ。忘年会の背後の考えは温かく単純だ。年には困難や緊張や失望があったかもしれない。忘年会は、それをすべて脇に置き、一年の労を互いに感謝し、よい食事とよい仲間を楽しむ機会だ。人々は笑い、話を分かち合い、新年の新たな始まりを楽しみにする。典型的な忘年会は飲食店で、食べ物と飲み物を卓の周りで分け合って行う。雰囲気はくつろいで親しげで、職場では堅い人も自由に話し笑える。忘年会は宴以上だ。感謝と上機嫌で年を閉じ、古い心配を手放し、共に働き暮らす人との絆を強める素敵な方法だ。",
        quiz: [
          { q: "What does the word 'bonenkai' mean?", options: ["A 'forget-the-year gathering'", "A spring flower festival", "A type of exam"], answer: 0 },
          { q: "When is a bonenkai usually held?", options: ["In December, as the year draws to a close", "In early spring", "In the middle of summer"], answer: 0 },
          { q: "What is the main idea behind a bonenkai?", options: ["To leave the year's troubles behind and thank one another", "To start a new business", "To compete for prizes"], answer: 0 }
        ]
      },
      {
        id: "d1201-5",
        title: "How Do Snowflakes Form?",
        level: "★★☆",
        genre: "科学・カルチャー",
        text: "On a cold winter day, you might catch a single snowflake on your glove and notice something amazing: it is a tiny, perfect star of ice, with six delicate arms. People often say that no two snowflakes are exactly alike. But how are these beautiful shapes created, high up in the clouds?\n\nA snowflake begins its life inside a cloud, where the air is very cold and full of tiny drops of water and water vapour. For a snowflake to start, it needs something tiny to form around, often a microscopic speck of dust. Water vapour freezes onto this speck, creating a very small crystal of ice.\n\nHere is the key to the snowflake's beauty. Because of the way water molecules join together when they freeze, ice crystals naturally grow with six sides. This is why almost every snowflake has six arms.\n\nAs the tiny crystal is blown around the cloud, more water vapour freezes onto it, and it slowly grows larger. Its exact shape depends on the temperature and the amount of moisture it passes through on its journey. Since every snowflake takes a slightly different path, each one grows into a slightly different pattern. That is why they all look unique.\n\nWhen the crystal finally becomes heavy enough, it falls gently to the ground as a snowflake.\n\nSo each snowflake is a tiny record of its own journey through the clouds. The next time snow falls, remember that every single flake is a small, six-sided work of natural art.",
        summaryJa: "雪の結晶はどうできるのかについて。寒い冬の日、手袋に一片の雪を受け、驚くべきものに気づくかもしれない。小さく完全な氷の星で、六本の繊細な腕がある。二つの雪の結晶はまったく同じではない、とよく言われる。だがこの美しい形は、雲の高い所でどう作られるのか。雪の結晶は雲の中で生を始める。そこは空気がとても冷たく、小さな水滴と水蒸気に満ちている。結晶が始まるには、周りに形づくる何か小さなもの、しばしば目に見えぬ塵の粒が要る。水蒸気がこの粒に凍りつき、とても小さな氷の結晶ができる。ここが結晶の美しさの鍵だ。水の分子が凍るとき結びつく仕方のため、氷の結晶は自然に六つの側で育つ。だからほぼすべての雪の結晶に六本の腕がある。小さな結晶が雲の中を吹き回されるうち、さらに水蒸気が凍りつき、ゆっくり大きくなる。その正確な形は、旅の途中で通る温度と湿りの量による。どの結晶もわずかに違う道を行くので、それぞれわずかに違う模様に育つ。だから皆、唯一に見える。結晶がついに十分重くなると、雪として地にそっと落ちる。各結晶は、雲を抜けた自らの旅の小さな記録だ。次に雪が降るとき、一片一片が小さな六角形の自然の芸術だと思い出そう。",
        quiz: [
          { q: "What does a snowflake need to start forming around?", options: ["Something tiny, often a microscopic speck of dust", "A drop of oil", "A piece of metal"], answer: 0 },
          { q: "Why do almost all snowflakes have six arms?", options: ["Because of the way water molecules join when they freeze", "Because people cut them that way", "Because of the colour of the cloud"], answer: 0 },
          { q: "Why does each snowflake look unique?", options: ["Each one takes a slightly different path and grows a different pattern", "They are all painted by hand", "They are all exactly the same"], answer: 0 }
        ]
      }
    ]
    },
    {
    date: "2026-11-30",
    passages: [
      {
        id: "d1130-1",
        title: "What Is Insurance?",
        level: "★★☆",
        genre: "ビジネス",
        text: "Life is full of risks. A house could catch fire, a car could crash, or a person could suddenly become ill and unable to work. Such events are usually rare, but if they happen, they can cost a huge amount of money, far more than most people could easily afford. To protect against these big, frightening costs, people use a clever idea called insurance.\n\nThe basic idea of insurance is simple: many people share a risk together. Each person pays a small amount of money regularly to an insurance company. This payment is called a premium. The company collects these payments from a large number of people and keeps the money in a big pool.\n\nHere is the clever part. Most of those people will be lucky and will not suffer a disaster. But a few, unluckily, will. When one of them does, for example, if their house burns down, the insurance company pays them a large sum from the shared pool, enough to help them recover.\n\nIn this way, the small payments of the many help to cover the huge loss of the few. Everyone pays a little to protect themselves against a disaster that would be impossible to pay for alone.\n\nThere is insurance for many things: homes, cars, health, travel, and more. People hope they will never need to use it, but they feel safer knowing it is there.\n\nSo insurance is a way of turning a frightening, uncertain risk into a small, manageable cost. It is a powerful example of how people, by sharing a risk together, can protect one another from disaster.",
        summaryJa: "保険とは何かについて。人生は危険に満ちている。家が火事になる、車が衝突する、人が突然病気で働けなくなる、など。こうした出来事はたいてい稀だが、起これば、多くの人が簡単には払えないほど、莫大な費用がかかりうる。この大きく恐ろしい費用に備えるため、人々は保険という巧妙な考えを使う。保険の基本の考えは単純だ。多くの人が一緒に危険を分かち合う。各人が定期的に少額を保険会社に払う。この支払いを保険料という。会社は多数の人からこの支払いを集め、大きな溜まりにお金を保つ。ここが巧妙だ。その多くは運よく災難に遭わない。だが少数は不運にも遭う。一人が遭うと、例えば家が焼ければ、保険会社は共有の溜まりから大きな金額を払い、立ち直るのを助ける。こうして多数の小さな支払いが、少数の巨大な損失を賄う助けになる。皆が少し払って、一人では払えない災難から身を守る。家・車・健康・旅行など多くのものに保険がある。使わずに済むことを願うが、あると知って安心できる。恐ろしく不確かな危険を、小さく扱える費用に変える方法だ。",
        quiz: [
          { q: "What is the basic idea of insurance?", options: ["Many people share a risk together by paying small amounts into a pool", "One person pays for everyone's holidays", "A way to avoid all taxes"], answer: 0 },
          { q: "What is a 'premium'?", options: ["The small payment each person makes regularly to the insurance company", "A kind of disaster", "A free gift"], answer: 0 },
          { q: "How does insurance help after a disaster?", options: ["The company pays the unlucky person a large sum from the shared pool", "It makes the disaster worse", "It takes more money away"], answer: 0 }
        ]
      },
      {
        id: "d1130-2",
        title: "How Does a Thermostat Work?",
        level: "★★☆",
        genre: "テクノロジー",
        text: "On a cold winter day, a home with central heating stays at a comfortable, steady temperature. The heating switches on when the house gets too cold, and switches off again once it is warm enough, all by itself. You do not have to watch it constantly. The small device that controls all this, acting like the brain of the heating system, is called a thermostat.\n\nThe job of a thermostat is simple but important: to keep a room at a temperature you choose. You set your desired temperature, say twenty degrees, and the thermostat works to keep the room close to that number. To do this, it must be able to do two things: sense the current temperature, and switch the heating on or off.\n\nFirst, sensing. Inside the thermostat is a part that reacts to heat and cold. In older types, this was often a strip made of two different metals joined together. Because the two metals expand by different amounts when warmed, the strip bends as the temperature changes. Modern thermostats usually use an electronic sensor instead, but the goal is the same: to measure the temperature accurately.\n\nThen, switching. The thermostat constantly compares the room's temperature with the one you set. If the room grows colder than your chosen temperature, the thermostat switches the heating on. Once the room warms up and reaches your temperature, it switches the heating off again.\n\nBy repeating this simple check, on and off, again and again, the thermostat keeps your home at a steady, comfortable warmth, quietly saving energy and keeping you comfortable without any effort from you.",
        summaryJa: "サーモスタット（温度調節器）の仕組みについて。寒い冬の日、セントラルヒーティングのある家は快適で一定の温度に保たれる。家が冷えすぎると暖房が入り、十分暖まると切れる、すべてひとりでに。絶えず見張る必要はない。これを制御する小さな装置、暖房系の頭脳のように働くものをサーモスタットという。サーモスタットの仕事は単純だが重要だ。部屋を選んだ温度に保つことだ。希望の温度、例えば二十度を設定すると、サーモスタットは部屋をその数値に近く保とうと働く。そのために二つのことができねばならない。今の温度を感知することと、暖房を入れたり切ったりすることだ。まず感知。サーモスタットの中には、熱と冷たさに反応する部分がある。古い型では、二つの異なる金属を貼り合わせた板のことが多かった。二つの金属は温まると膨らむ量が違うので、温度が変わると板が曲がる。現代のものはたいてい電子センサーを使うが、目的は同じ、温度を正確に測ることだ。次に切り替え。サーモスタットは絶えず部屋の温度と設定温度を比べる。部屋が設定より冷えれば暖房を入れ、達すれば切る。この単純な確認を繰り返し、家を一定の快適な暖かさに保ち、静かにエネルギーを省く。",
        quiz: [
          { q: "What is the job of a thermostat?", options: ["To keep a room at the temperature you choose", "To make the room as cold as possible", "To play music"], answer: 0 },
          { q: "What two things must a thermostat be able to do?", options: ["Sense the temperature and switch the heating on or off", "Cook food and clean floors", "Count people and open doors"], answer: 0 },
          { q: "What does the thermostat do if the room gets colder than your chosen temperature?", options: ["It switches the heating on", "It switches the heating off", "It does nothing"], answer: 0 }
        ]
      },
      {
        id: "d1130-3",
        title: "How Do Countries Make Air Travel Safe and Possible?",
        level: "★★★",
        genre: "世界情勢",
        text: "Every single day, tens of thousands of airplanes take off and land all around the world, carrying millions of people safely across borders and oceans. A plane might begin its journey in one country, fly over several others, and land in a place thousands of kilometres away. This incredible global system seems to run smoothly, but it is only possible because the countries of the world work closely together.\n\nThink about the challenges. A pilot flying between countries must be able to talk clearly to control towers in different nations. Planes built in one country must be safe to fly in all others. And no country wants dangerous or unexpected aircraft entering its skies. To solve these problems, nations have agreed on a huge set of shared rules and standards.\n\nFor example, countries have agreed that pilots and air traffic controllers around the world will speak to each other in one common language, usually English, to avoid dangerous misunderstandings. They have agreed on common safety rules for how aircraft must be built and checked. They have also agreed on the invisible roads in the sky that planes follow, and on how to hand over control of a plane safely as it crosses from one country's airspace into another's.\n\nTravelers, too, pass through this system of agreements, showing passports and following rules that countries have accepted together.\n\nSo the simple act of flying from one country to another rests on a vast, mostly invisible web of international cooperation. It is a powerful, everyday example of how nations, by agreeing on shared rules, can achieve together what none could do alone.",
        summaryJa: "国々はどうやって航空旅行を安全に、可能にしているのかについて。毎日、何万もの飛行機が世界中で離着陸し、何百万もの人を国境や海を越えて安全に運ぶ。飛行機はある国で旅を始め、いくつもの国の上を飛び、何千キロも離れた場所に着くかもしれない。この驚くべき世界的な仕組みは滑らかに動くように見えるが、世界の国々が密に協力してのみ可能だ。課題を考えよう。国々の間を飛ぶ操縦士は、異なる国の管制塔とはっきり話せねばならない。ある国で作られた飛行機は他のすべての国でも安全に飛べねばならない。どの国も危険な・予期せぬ航空機が自国の空に入るのを望まない。これらを解決するため、国々は膨大な共有の規則と標準に合意した。例えば、危険な誤解を避けるため、世界中の操縦士と管制官が一つの共通言語、たいてい英語で話すと合意した。航空機の作り方や点検の共通安全規則にも合意した。飛行機がたどる空の見えない「道」や、ある国の空域から別の国へ越える際に飛行機の管制を安全に引き継ぐ方法にも合意した。旅行者もパスポートを示しこの合意の仕組みを通る。国々が共有の規則に合意し、一国ではできないことを共に達成する日常の例だ。",
        quiz: [
          { q: "Why is a common language used by pilots and controllers?", options: ["To avoid dangerous misunderstandings between different nations", "Because other languages are banned", "To make flying slower"], answer: 0 },
          { q: "What have countries agreed about aircraft?", options: ["Common safety rules for how planes must be built and checked", "That planes need no checks", "That each country builds totally different planes"], answer: 0 },
          { q: "What does global air travel rest on?", options: ["A vast web of international cooperation and shared rules", "The decisions of one single country", "No rules at all"], answer: 0 }
        ]
      },
      {
        id: "d1130-4",
        title: "Tanabata: The Star Festival",
        level: "★★☆",
        genre: "日本",
        text: "On a summer evening in Japan, you may see something charming: bamboo branches set up in streets and homes, covered with hundreds of colourful paper strips fluttering in the breeze. On each strip, someone has written a wish. This is part of Tanabata, the beautiful Star Festival, one of the most poetic celebrations in Japan.\n\nTanabata is based on an old and romantic legend about the stars. The story tells of two lovers, represented by two bright stars in the summer sky. According to the legend, these two were separated and allowed to meet only once a year, on this single special night, when they cross the great river of stars we call the Milky Way.\n\nBecause the festival is connected to this story of a wish coming true, it has become a time for people to make their own wishes. The custom is to write a wish on a small, colourful strip of paper, called a tanzaku, and to tie it to a branch of bamboo. People wish for success in their studies, good health, happiness, or a dream they hope to achieve.\n\nThe result is beautiful. Bamboo branches become covered in these cheerful strips of paper, along with other handmade decorations, turning streets and shopping centres into a sea of gentle colour.\n\nSo Tanabata is more than just a festival. It is a lovely blend of an ancient star legend and the simple, universal human act of making a wish and hoping, just for a moment, that it might come true.",
        summaryJa: "七夕、星祭りについて。日本の夏の夕べ、心温まる光景を目にするかもしれない。通りや家に立てられた竹の枝が、そよ風に揺れる何百もの色とりどりの短冊で覆われている。各短冊には願い事が書かれている。これが七夕、美しい「星祭り」の一部で、日本で最も詩的な祝いの一つだ。七夕は星にまつわる古くロマンチックな伝説に基づく。物語は、夏の空の二つの明るい星で表される二人の恋人を語る。伝説によれば、二人は引き離され、年に一度、この特別な夜だけ会うことを許される。天の川と呼ぶ星の大河を渡るのだ。祭りがこの願いがかなう物語に結びつくため、人々が自分の願いをする時になった。習慣は、短冊という小さな色とりどりの紙に願いを書き、竹の枝に結ぶことだ。学業の成功、健康、幸せ、かなえたい夢を願う。結果は美しい。竹の枝がこの陽気な紙の短冊や手作りの飾りで覆われ、通りや商業施設を穏やかな色の海に変える。七夕は祭り以上だ。古い星の伝説と、願いをかけ一瞬それがかなうことを望む普遍的な行為の、美しい融合だ。",
        quiz: [
          { q: "What is Tanabata based on?", options: ["An old legend about two lovers represented by stars", "A famous battle", "A cooking contest"], answer: 0 },
          { q: "What is the custom during Tanabata?", options: ["Writing a wish on a paper strip and tying it to a bamboo branch", "Eating only rice", "Sleeping all day"], answer: 0 },
          { q: "According to the legend, how often do the two star lovers meet?", options: ["Only once a year, on this special night", "Every day", "Never"], answer: 0 }
        ]
      },
      {
        id: "d1130-5",
        title: "How Do Our Muscles Work?",
        level: "★★☆",
        genre: "科学・カルチャー",
        text: "Every movement your body makes, from lifting a heavy box to blinking your eye, is powered by muscles. You have hundreds of them all over your body. But how do these muscles actually move your bones, allowing you to walk, run, and pick things up?\n\nThe secret is surprisingly simple: a muscle can only do one thing. It can pull, by squeezing itself shorter. This is called contracting. A muscle cannot push. It can only shorten and pull, or relax and let go. When a muscle contracts, it pulls on the bone it is attached to, and that part of your body moves.\n\nBut this creates a puzzle. If a muscle can only pull a bone one way, how do you move it back again? The clever answer is that muscles work in pairs. Think about your arm. To bend your elbow, a muscle on the top of your upper arm contracts and pulls your lower arm up. To straighten your arm again, that muscle relaxes, and a different muscle, on the underside of your arm, contracts and pulls your arm back down.\n\nSo for most movements, one muscle pulls in one direction, while its partner pulls in the opposite direction. By taking turns to contract and relax, these pairs of muscles can move your body smoothly back and forth.\n\nMuscles also need energy to work, which is why we feel tired after a lot of exercise, and why we must eat food to fuel them.\n\nSo the next time you move, remember the amazing teamwork happening inside you: hundreds of muscles, pulling in pairs, quietly moving your body all day long.",
        summaryJa: "筋肉はどう働くのかについて。重い箱を持ち上げることから目をまばたくことまで、体のあらゆる動きは筋肉で動かされる。体中に何百もある。だがこの筋肉はどうやって骨を動かし、歩き、走り、物を持ち上げさせるのか。秘密は意外に単純だ。筋肉は一つのことしかできない。自分を縮めて引くことだ。これを収縮という。筋肉は押せない。縮んで引くか、緩めて放すだけだ。筋肉が収縮すると、つながった骨を引き、その体の部分が動く。だがここで謎が生じる。筋肉が骨を一方向にしか引けないなら、どうやって元に戻すのか。巧妙な答えは、筋肉が対で働くことだ。腕を考えよう。肘を曲げるには、上腕の上側の筋肉が収縮して前腕を上へ引く。再び腕を伸ばすには、その筋肉が緩み、別の筋肉、腕の下側のものが収縮して腕を下へ引き戻す。だからほとんどの動きで、一つの筋肉が一方向に引き、相棒が反対方向に引く。収縮と弛緩を交代で行い、対の筋肉が体を滑らかに前後に動かせる。筋肉は働くのにエネルギーも要る。だから運動後に疲れ、食べて補給せねばならない。何百もの筋肉が対で引き、一日中静かに体を動かす見事な連携だ。",
        quiz: [
          { q: "What is the one thing a muscle can do?", options: ["Pull, by contracting (squeezing itself shorter)", "Push, by growing longer", "Nothing at all"], answer: 0 },
          { q: "Why do muscles work in pairs?", options: ["One pulls a bone one way; its partner pulls it the opposite way", "To make the body heavier", "They do not work in pairs"], answer: 0 },
          { q: "Why do we feel tired after a lot of exercise?", options: ["Muscles need energy to work, which gets used up", "Muscles disappear", "Exercise adds new bones"], answer: 0 }
        ]
      }
    ]
    },
    {
    date: "2026-11-29",
    passages: [
      {
        id: "d1129-1",
        title: "What Is Bookkeeping?",
        level: "★★☆",
        genre: "ビジネス",
        text: "Imagine running a small shop. Every day, money comes in as customers buy things, and money goes out to pay for new stock, rent, and wages. At the end of the month, could you say exactly how much you earned, how much you spent, and whether you made a profit? Without careful records, it would be almost impossible. This is why every business, large or small, needs bookkeeping.\n\nBookkeeping is simply the task of recording all the money that flows into and out of a business, carefully and in order. A bookkeeper writes down every sale the business makes, and every cost it pays. Today, this is usually done using a computer, but the basic idea is the same as it was hundreds of years ago: keep a clear, honest record of every penny.\n\nWhy does this matter so much? First, good records let a business know whether it is actually making money or losing it. Without them, a company could be in trouble without even realising it. Second, bookkeeping helps a business make good decisions. By looking at the records, owners can see which products sell well, and where they are spending too much.\n\nBookkeeping is also essential for paying taxes correctly. Governments require businesses to show records of their income, and good bookkeeping makes this possible.\n\nSo although it may sound dull, bookkeeping is the quiet foundation of every successful business. It is like keeping a detailed diary of a company's money, a clear record that turns confusion into understanding, and guesswork into sound, confident decisions.",
        summaryJa: "簿記とは何かについて。小さな店を営むと想像しよう。毎日、客が物を買ってお金が入り、新しい在庫や家賃、賃金を払ってお金が出る。月末に、いくら稼ぎいくら使い、利益が出たか正確に言えるだろうか。入念な記録がなければほぼ不可能だ。だからどの事業も、大小を問わず簿記が要る。簿記とは単に、事業に出入りするすべてのお金を、丁寧に順序立てて記録する作業だ。簿記係は事業のすべての売上と、払うすべての費用を書き留める。今日はたいていコンピューターで行うが、基本の考えは何百年も前と同じだ。一円ごとの明確で正直な記録を残すこと。なぜそれほど重要なのか。第一に、良い記録があれば、事業が実際に儲かっているか損をしているか分かる。なければ、気づかぬうちに苦境に陥りうる。第二に、簿記は良い判断を助ける。記録を見れば、どの商品がよく売れ、どこで使いすぎているか分かる。税金を正しく払うにも不可欠だ。政府は事業に収入の記録を示すよう求め、良い簿記がそれを可能にする。地味に聞こえても、成功する事業の静かな土台だ。会社のお金の詳しい日記のようなものだ。",
        quiz: [
          { q: "What is bookkeeping?", options: ["Recording all the money that flows into and out of a business", "A kind of library", "Selling books only"], answer: 0 },
          { q: "Why does bookkeeping matter?", options: ["It lets a business know if it is making money and helps it make good decisions", "It makes products cheaper", "It replaces the need for customers"], answer: 0 },
          { q: "Why is bookkeeping essential for taxes?", options: ["Governments require businesses to show records of their income", "Taxes are never paid", "It hides money from everyone"], answer: 0 }
        ]
      },
      {
        id: "d1129-2",
        title: "How Does an Elevator Work?",
        level: "★★☆",
        genre: "テクノロジー",
        text: "Tall buildings would be almost useless without one brilliant invention. Imagine having to climb the stairs to the fortieth floor of an office building every day. The machine that solves this problem, lifting us smoothly and safely up and down, is the elevator. But how does it carry such heavy loads so easily?\n\nThe most important idea behind many elevators is a clever trick called a counterweight. The elevator car, the box you stand in, hangs from strong steel cables. These cables run up and over a wheel at the top of the building, and then down to a heavy weight on the other side, called the counterweight.\n\nThis counterweight is designed to weigh about the same as the elevator car when it is partly full. Think of two children of similar weight on a seesaw. Because they balance each other, only a small push is needed to move them up or down. In the same way, the counterweight balances the car. This means the motor does not have to lift the full, heavy weight of the car by itself. It only needs to provide a gentle extra pull, which saves a huge amount of energy.\n\nA motor at the top turns the wheel, pulling the cables one way or the other to raise or lower the car.\n\nSafety is extremely important. Elevators have powerful brakes that grip the rails and stop the car instantly if anything goes wrong. There are usually several strong cables, too, so the car is held safely even if one were to fail.\n\nSo an elevator is a masterpiece of clever balance, quietly making our tall modern cities possible.",
        summaryJa: "エレベーターの仕組みについて。高い建物は、ある見事な発明なしではほぼ役に立たない。毎日オフィスビルの四十階まで階段を上らねばならないと想像しよう。この問題を解決し、私たちを滑らかに安全に上下させる機械がエレベーターだ。だがどうやってそれほど重い荷を楽に運ぶのか。多くのエレベーターの最も重要な考えは、釣り合いおもり（カウンターウェイト）という巧妙な工夫だ。乗るかごは丈夫な鋼のケーブルからつるされる。ケーブルは建物の上部の車輪を越えて上り、反対側の重いおもり、釣り合いおもりへ下る。このおもりは、かごがある程度人を乗せたときとほぼ同じ重さになるよう作られる。シーソーに乗る同じくらいの体重の二人の子を思い浮かべよう。互いに釣り合うので、上下させるのに小さな力で足りる。同様に、おもりがかごと釣り合う。だからモーターはかごの重い全重量を一人で持ち上げなくてよい。わずかな追加の引きを与えればよく、大量のエネルギーを省く。上部のモーターが車輪を回し、ケーブルを一方へ引いてかごを上下させる。安全も極めて重要だ。異常時に即座にかごを止める強力なブレーキがある。丈夫なケーブルも通常複数ある。巧妙な釣り合いの傑作だ。",
        quiz: [
          { q: "What is the clever trick behind many elevators?", options: ["A counterweight that balances the elevator car", "A giant spring under the floor", "A balloon that lifts the car"], answer: 0 },
          { q: "Why does the counterweight help?", options: ["It balances the car, so the motor needs only a gentle extra pull", "It makes the car heavier", "It plays music"], answer: 0 },
          { q: "How do elevators stay safe?", options: ["Powerful brakes grip the rails, and there are usually several strong cables", "They have no safety features", "They stop only once a day"], answer: 0 }
        ]
      },
      {
        id: "d1129-3",
        title: "What Does the Red Cross Do?",
        level: "★★★",
        genre: "世界情勢",
        text: "In times of terrible suffering, whether in a war, an earthquake, or a flood, one symbol appears again and again, bringing help and hope: a simple red cross on a white background. This is the sign of the Red Cross, one of the largest and most respected humanitarian movements in the world, dedicated to helping people in their worst moments.\n\nThe Red Cross began more than 150 years ago, after a man saw the terrible suffering of wounded soldiers left without help on a battlefield. He had a powerful idea: that even in war, the wounded deserve care, no matter which side they are on. From this idea grew a worldwide movement.\n\nThe work of the Red Cross is enormous. In times of war, it helps care for the wounded and sick, visits prisoners to check they are treated fairly, and tries to reconnect families separated by conflict. When disasters strike, its volunteers rush in to provide food, water, shelter, and medical aid to those who have lost everything.\n\nA key idea guides all this work: the Red Cross is neutral. It helps anyone in need, on any side of a conflict, without taking sides. This neutrality is why its symbol is trusted and protected, even in the middle of a war.\n\nMuch of its vast work is carried out by volunteers, ordinary people who give their time to help strangers.\n\nSo the Red Cross stands for a simple, powerful belief: that every human being, in their moment of greatest need, deserves help and dignity, regardless of who they are or where they come from.",
        summaryJa: "赤十字は何をするのかについて。戦争や地震、洪水など、ひどい苦しみの時に、助けと希望をもたらす一つの象徴が何度も現れる。白地に赤い十字という簡素な印だ。これが赤十字の印で、世界最大級の、最も尊敬される人道的運動の一つ、人々の最悪の瞬間に助けることに尽くす組織だ。赤十字は百五十年以上前、ある男が戦場で助けもなく放置された負傷兵のひどい苦しみを見た後に始まった。彼は力強い考えを抱いた。戦争でさえ、負傷者はどちらの側であれ手当てに値する、と。この考えから世界規模の運動が育った。赤十字の活動は膨大だ。戦時には負傷者や病人の手当てを助け、捕虜を訪ねて公正に扱われているか確かめ、紛争で離ればなれになった家族の再会を試みる。災害が起きれば、ボランティアが駆けつけ、すべてを失った人々に食料・水・住まい・医療を提供する。すべての活動を導く鍵は中立だ。赤十字はどちらの側にもつかず、必要とする誰をも助ける。この中立ゆえ、その印は戦争の最中でさえ信頼され守られる。活動の多くはボランティアが担う。誰もが最も必要とする瞬間に助けと尊厳に値するという信念を表す。",
        quiz: [
          { q: "What idea did the founder of the Red Cross have?", options: ["Even in war, the wounded deserve care, no matter which side they are on", "Only one army should be helped", "No one should ever be helped"], answer: 0 },
          { q: "What does the Red Cross do when disasters strike?", options: ["Provides food, water, shelter, and medical aid to those who lost everything", "Sells the disaster area", "Does nothing"], answer: 0 },
          { q: "Why is the Red Cross's neutrality important?", options: ["It helps anyone in need without taking sides, so its symbol is trusted even in war", "It only helps the winning side", "It takes payment first"], answer: 0 }
        ]
      },
      {
        id: "d1129-4",
        title: "Senbei: Japanese Rice Crackers",
        level: "★★☆",
        genre: "日本",
        text: "Among the many snacks enjoyed in Japan, few are as common and as loved as senbei, the traditional Japanese rice cracker. Found in every supermarket and often served with green tea to a guest, senbei are a simple but satisfying part of everyday life. With their crisp bite and savoury taste, they are quite different from the sweet snacks popular in many other countries.\n\nSenbei are usually made from rice. The rice is cooked, pounded, and shaped into thin, round cakes, which are then dried and baked or grilled until they become hard and crisp. Unlike many Western snacks, the most classic senbei are not sweet but savoury, often flavoured with soy sauce, which gives them a rich, salty taste and a lovely brown colour.\n\nThere are countless kinds of senbei. Some are brushed with soy sauce and grilled over a fire. Some are wrapped in a strip of dried seaweed. Others are flavoured with salt, or made spicy, or mixed with other ingredients. Each region of Japan often has its own special, local style.\n\nThe tradition of making senbei is very old, and in some towns you can still find shops where they are grilled by hand, one by one, filling the street with a delicious smell.\n\nSo senbei are much more than a simple snack. Crisp, savoury, and endlessly varied, they are a small, delicious piece of Japanese food culture, the perfect, humble companion to a quiet cup of tea.",
        summaryJa: "煎餅、日本の米菓について。日本で楽しまれる多くの菓子の中で、煎餅、伝統的な日本の米の菓子ほど身近で愛されるものは少ない。どのスーパーにもあり、客に緑茶とともによく出される煎餅は、簡素だが満足できる日常の一部だ。パリッとした歯ごたえと塩気のある味で、多くの他国で人気の甘い菓子とはかなり違う。煎餅はたいてい米から作る。米を炊き、ついて薄い丸い形にし、乾かして固くパリッとなるまで焼く。多くの西洋の菓子と違い、最も古典的な煎餅は甘くなく塩気があり、しばしば醤油で味付けされ、豊かな塩味と美しい茶色を与える。煎餅には無数の種類がある。醤油を塗って火で焼いたもの、海苔を巻いたもの、塩味のもの、辛いもの、他の材料を混ぜたものもある。日本の各地方にはしばしば独自の地元の様式がある。煎餅作りの伝統はとても古く、町によっては一枚ずつ手で焼く店がまだあり、通りをおいしそうな香りで満たす。煎餅は単なる菓子以上だ。パリッとして塩気があり、限りなく多様で、日本の食文化の小さなおいしい一片だ。",
        quiz: [
          { q: "What are senbei usually made from?", options: ["Rice, baked or grilled until hard and crisp", "Chocolate and sugar", "Potatoes and cheese"], answer: 0 },
          { q: "How are the most classic senbei different from many Western snacks?", options: ["They are savoury, not sweet, often flavoured with soy sauce", "They are much sweeter", "They are always frozen"], answer: 0 },
          { q: "What can you still find in some towns?", options: ["Shops where senbei are grilled by hand, one by one", "Factories that make only sweets", "Shops with no senbei at all"], answer: 0 }
        ]
      },
      {
        id: "d1129-5",
        title: "How Do We Keep Our Balance?",
        level: "★★☆",
        genre: "科学・カルチャー",
        text: "Think about all the things your body does without you even trying. You can stand on one leg, ride a bicycle, or walk along a narrow path without falling over. You keep your balance automatically, moment by moment. But how does your body know when it is tilting, and how does it stop you from toppling over? The answer lies in a hidden sense that most people never think about.\n\nDeep inside each of your ears, beyond the part you hear with, is a tiny and remarkable system that controls your balance. It is made of small, looping tubes and little chambers, all filled with fluid.\n\nHere is the clever part. When you move your head, this fluid moves too, sloshing gently inside the tubes. Inside, there are tiny, sensitive hairs that feel the fluid moving. From the way the fluid flows, these sensors can tell your brain exactly how your head is tilting and turning, whether you are leaning forward, nodding, or spinning around.\n\nYour brain combines this information with what your eyes see and what your feet feel on the ground. In an instant, it works out your position and sends quick messages to your muscles, telling them to make tiny adjustments to keep you upright.\n\nThis all happens so fast and so automatically that we never notice it, until something goes wrong. This is also why spinning around quickly can make you feel dizzy: the fluid keeps moving even after you stop, confusing your brain for a moment.\n\nSo keeping your balance is a quiet miracle, performed every second by a hidden sense deep inside your ears.",
        summaryJa: "私たちはどうやってバランスを保つのかについて。意識せずに体が行うすべてを考えてみよう。片足で立ち、自転車に乗り、細い道を転ばず歩ける。自動的に、一瞬一瞬バランスを保つ。だが体はどうやって傾いていると分かり、どうやって倒れるのを防ぐのか。答えは、ほとんどの人が考えない隠れた感覚にある。各耳の奥深く、聞くための部分の向こうに、バランスを司る小さく見事な仕組みがある。小さな輪状の管と小部屋でできて、すべて液体で満たされている。ここが巧妙だ。頭を動かすと、この液体も動き、管の中で静かに揺れる。中には液体の動きを感じる小さく敏感な毛がある。液体の流れ方から、これらのセンサーは、頭がどう傾き回っているか、前に傾いているか、うなずいているか、回っているかを脳に正確に伝える。脳はこの情報を、目が見るものと足が地面で感じるものと組み合わせる。一瞬で位置を割り出し、筋肉に素早い指令を送り、わずかな調整をさせて体を起こしたまま保つ。あまりに速く自動的なので、異常が起きるまで気づかない。だから速く回るとめまいがする。止めても液体が動き続け、一瞬脳を混乱させるのだ。耳の奥の隠れた感覚が毎秒行う静かな奇跡だ。",
        quiz: [
          { q: "Where is the system that controls our balance?", options: ["Deep inside each ear, beyond the hearing part", "In the stomach", "In the fingertips"], answer: 0 },
          { q: "How do the balance sensors work?", options: ["Tiny hairs feel fluid moving in looping tubes as the head tilts and turns", "They taste the air", "They count footsteps"], answer: 0 },
          { q: "Why can spinning around make you feel dizzy?", options: ["The fluid keeps moving even after you stop, confusing your brain", "Your eyes close", "Your ears grow bigger"], answer: 0 }
        ]
      }
    ]
    },
    {
    date: "2026-11-28",
    passages: [
      {
        id: "d1128-1",
        title: "How Does Online Shopping Work?",
        level: "★★☆",
        genre: "ビジネス",
        text: "Not long ago, buying something meant travelling to a shop, choosing an item from the shelf, and carrying it home. Today, millions of people buy things without leaving their homes at all. With a few taps on a phone, a product can appear at your door a day or two later. This is online shopping, and behind its simple, magical convenience lies a huge and carefully organised system.\n\nIt begins with the website or app, a kind of digital shop. Here, instead of walking down aisles, you look through pictures and descriptions of products. You can search for exactly what you want, compare prices, and read reviews from other customers, all in a few seconds.\n\nWhen you decide to buy, you pay electronically, usually with a card or a phone app. The moment your order is placed, a message is sent to a large building called a warehouse, far away. Inside this warehouse, workers, and increasingly robots, find your item among thousands of others, pack it into a box, and prepare it for its journey.\n\nThen the delivery begins. Your package travels by truck, and sometimes by plane, passing through sorting centres until it reaches a driver who brings it to your door.\n\nThis whole system depends on speed and organisation. Companies compete to deliver faster and more cheaply than ever before.\n\nOnline shopping has changed the world of business forever. It offers amazing choice and convenience, though it also means fewer visits to local shops. Behind every simple click to buy, a remarkable chain of computers, warehouses, and vehicles springs quietly into action.",
        summaryJa: "オンラインショッピングの仕組みについて。少し前まで、何かを買うとは店へ行き、棚から品を選び、家へ持ち帰ることだった。今や何百万もの人が、家を一歩も出ずに物を買う。スマホを数回触れるだけで、一、二日後に商品が玄関に現れる。これがオンラインショッピングで、その単純で魔法のような便利さの裏には、巨大で入念に組織された仕組みがある。始まりはウェブサイトやアプリ、デジタルの店だ。ここでは通路を歩く代わりに、商品の写真と説明を見る。欲しい物を検索し、値段を比べ、他の客の評価を読める、すべて数秒で。買うと決めると電子的に、たいていカードやスマホアプリで払う。注文した瞬間、遠くの倉庫という大きな建物にメッセージが送られる。この倉庫の中で、作業員、そしてますます増えるロボットが、何千もの中からあなたの品を見つけ、箱に詰め、旅の支度をする。それから配達が始まる。荷物はトラック、時に飛行機で運ばれ、仕分け拠点を通り、玄関へ届ける運転手に届く。この仕組み全体は速さと組織に頼る。企業はより速く安く届けようと競う。業界を永遠に変えた。素晴らしい選択と便利さを与えるが、地元の店を訪れる機会は減る。",
        quiz: [
          { q: "What happens the moment you place an online order?", options: ["A message is sent to a warehouse to find and pack your item", "The shop closes", "Nothing happens for a year"], answer: 0 },
          { q: "Who finds your item in the warehouse?", options: ["Workers, and increasingly robots", "Only the customer", "No one; it stays there"], answer: 0 },
          { q: "What does the whole online shopping system depend on?", options: ["Speed and organisation", "Being as slow as possible", "Having no computers"], answer: 0 }
        ]
      },
      {
        id: "d1128-2",
        title: "How Do Rockets Reach Space?",
        level: "★★☆",
        genre: "テクノロジー",
        text: "To send a satellite, a telescope, or a person into space, we need to escape the pull of the Earth. This is extraordinarily difficult. The Earth's gravity constantly pulls everything down towards it, and to break free, a machine must travel faster and push harder than almost anything else humans build. The machine that does this is the rocket.\n\nThe basic idea behind a rocket is surprisingly simple, and you can feel it yourself. If you blow up a balloon and let it go, it zooms around the room. As the air rushes out of the back, the balloon is pushed in the opposite direction, forwards. A rocket works on exactly this principle.\n\nInstead of air, a rocket burns a huge amount of fuel very quickly, creating a powerful stream of hot gas. This gas is forced out of the bottom of the rocket at tremendous speed. As the gas shoots downward, it pushes the rocket upward with equal force. This pushing force is called thrust, and it must be strong enough to lift the enormous weight of the rocket and overcome gravity.\n\nBecause rockets need so much fuel, they are mostly giant fuel tanks. They are often built in sections, called stages. As each stage uses up its fuel, it is dropped away, making the rocket lighter so it can keep accelerating.\n\nReaching space takes just a few minutes of burning, but a huge amount of planning and power. From launch to orbit, a rocket is one of the most powerful and dramatic machines ever built, carrying our dreams and our discoveries up beyond the sky.",
        summaryJa: "ロケットはどうやって宇宙へ達するのかについて。衛星や望遠鏡、人を宇宙へ送るには、地球の引力から脱しなければならない。これは極めて難しい。地球の重力はあらゆるものを常に下へ引き、振り切るには、人間が作るほぼ何よりも速く進み強く押さねばならない。これを行う機械がロケットだ。ロケットの基本の考えは意外に単純で、自分で感じられる。風船を膨らませて放すと部屋中を飛び回る。空気が後ろから勢いよく出ると、風船は反対方向、前へ押される。ロケットはまさにこの原理で働く。空気の代わりに、ロケットは大量の燃料を非常に速く燃やし、熱いガスの強力な流れを作る。このガスがロケットの底からものすごい速さで押し出される。ガスが下へ噴き出すと、同じ力でロケットを上へ押す。この押す力を推力といい、ロケットの巨大な重さを持ち上げ重力に打ち勝つほど強くなければならない。燃料が大量に要るので、ロケットはほぼ巨大な燃料タンクだ。段という部分に分けて作られることが多い。各段が燃料を使い切ると切り離され、軽くなって加速を続けられる。宇宙に達するのは数分の燃焼だが、膨大な計画と力が要る。",
        quiz: [
          { q: "What simple example shows how a rocket works?", options: ["A balloon that zooms forward as air rushes out the back", "A stone falling to the ground", "A floating cloud"], answer: 0 },
          { q: "What is 'thrust'?", options: ["The pushing force that lifts the rocket as gas shoots downward", "A kind of fuel tank", "The color of the rocket"], answer: 0 },
          { q: "Why are rockets built in sections, or stages?", options: ["Each stage is dropped when empty, making the rocket lighter to keep accelerating", "To make them look nicer", "So they can carry more passengers"], answer: 0 }
        ]
      },
      {
        id: "d1128-3",
        title: "How Do Countries Bring Clean Water to Everyone?",
        level: "★★★",
        genre: "世界情勢",
        text: "When you feel thirsty, you can probably turn on a tap and drink clean, safe water without a second thought. It is easy to forget that, for millions of people around the world, this simple act is not possible. In many places, clean water is scarce, and the water people do have may be dirty and full of germs that cause terrible diseases. Bringing clean, safe water to everyone on Earth is one of the world's most important challenges.\n\nThe problem is not always a lack of water itself. Often, the water is there, but it is not safe to drink, or it is very far away. In some villages, people, often women and children, must walk for hours every day just to collect water, which may still make them sick.\n\nSo how is the world working to solve this? There are several key efforts. One is building wells, which reach clean water deep underground, close to where people live. Another is building systems to clean dirty water and to carry it safely in pipes. Teaching people about hygiene, such as the importance of clean water for washing, is also vital.\n\nThis work is often done by governments, international organisations, and charities working together. Richer nations help pay for projects in poorer regions.\n\nProgress has been real and encouraging. Over the years, billions more people have gained access to clean water. Yet much work remains. Clean water is not a luxury; it is a basic human need, and ensuring that everyone, everywhere can drink safely is a goal worth striving for.",
        summaryJa: "国々はどうやって皆に清潔な水を届けるのかについて。喉が渇けば、たいてい蛇口をひねり、何気なく清潔で安全な水を飲める。世界中の何百万もの人にとってこの単純な行為ができないことを忘れがちだ。多くの場所で清潔な水は乏しく、手に入る水も汚れていて、ひどい病気を起こす細菌に満ちていることがある。地球上の皆に清潔で安全な水を届けることは、世界で最も重要な課題の一つだ。問題は必ずしも水自体の不足ではない。しばしば水はあるが、飲むには安全でない、あるいはとても遠い。村によっては、人々、しばしば女性や子どもが、水を汲むためだけに毎日何時間も歩かねばならず、その水で病気になることさえある。では世界はどう解決しようとしているのか。いくつかの重要な取り組みがある。一つは井戸を掘ることで、人々の暮らす近くで地下深くの清潔な水に達する。もう一つは汚れた水をきれいにし、管で安全に運ぶ仕組みを作ることだ。衛生、例えば洗うための清潔な水の大切さを教えることも重要だ。政府・国際機関・慈善団体が協力して行うことが多い。豊かな国が貧しい地域の事業を助ける。進歩は本物だ。だがなお課題は多い。清潔な水は贅沢でなく、基本的な人間の必要だ。",
        quiz: [
          { q: "What is often the real problem with water?", options: ["The water is there but not safe to drink, or very far away", "There is never any water at all", "Water is too cheap"], answer: 0 },
          { q: "What is one key effort to provide clean water?", options: ["Building wells that reach clean water deep underground", "Removing all the water", "Making water more expensive"], answer: 0 },
          { q: "Who often does this work?", options: ["Governments, international organisations, and charities together", "Only one person", "No one at all"], answer: 0 }
        ]
      },
      {
        id: "d1128-4",
        title: "Geta: Japan's Traditional Wooden Sandals",
        level: "★★☆",
        genre: "日本",
        text: "If you watch people wearing traditional clothing at a Japanese summer festival, you may hear a distinctive sound: a cheerful karan, koron as they walk. This pleasant clacking comes from their footwear, a kind of traditional wooden sandal called geta. For hundreds of years, geta have been a familiar part of Japanese life.\n\nA geta is quite different from a normal shoe. It is made of a flat wooden base, held onto the foot by a cloth strap that passes between the big toe and the second toe. Underneath the wooden base are usually two wooden teeth, which raise the whole sandal a few centimetres off the ground.\n\nThese raised teeth are very practical. In the past, roads were often muddy or wet, and the height of the geta kept the wearer's feet, and the bottom of their beautiful kimono, clean and dry above the dirt. In snow or rain, this was especially useful.\n\nThe famous clacking sound of geta comes from these wooden teeth tapping against hard ground. To many Japanese people, this sound brings back warm memories of summer festivals, firework displays, and relaxed evenings in a light cotton kimono.\n\nToday, most people wear modern shoes in daily life. But geta are still worn on special occasions, especially with traditional clothing at summer festivals or when staying at a traditional inn.\n\nSo geta are more than just old-fashioned footwear. They are a simple, clever design, and their gentle, clacking music remains one of the charming, nostalgic sounds of a Japanese summer.",
        summaryJa: "下駄、日本の伝統的な木のサンダルについて。日本の夏祭りで伝統的な装いの人々を見ると、特徴的な音が聞こえるかもしれない。歩くときの陽気な「カラン、コロン」という音だ。この心地よいカランという音は、下駄という伝統的な木のサンダルの履物から来る。何百年も、下駄は日本の生活の身近な一部だった。下駄は普通の靴とかなり違う。平らな木の台でできて、親指と人さし指の間を通る布の鼻緒で足に留める。木の台の下にはたいてい二本の木の「歯」があり、サンダル全体を地面から数センチ持ち上げる。この高い歯はとても実用的だ。昔、道はしばしばぬかるみや濡れていて、下駄の高さが履く人の足と美しい着物の裾を、汚れの上に清潔で乾いたまま保った。雪や雨では特に役立った。下駄の有名なカランという音は、この木の歯が硬い地面を叩くことから来る。多くの日本人にとって、この音は夏祭りや花火、薄い浴衣で過ごすくつろいだ夕べの温かい思い出を呼び起こす。今日、多くの人は日常で現代の靴を履く。だが下駄は特別な時、特に夏祭りの伝統的な装いや旅館の滞在でなお履かれる。",
        quiz: [
          { q: "What is a geta?", options: ["A traditional wooden sandal, raised on wooden 'teeth'", "A kind of winter boot", "A type of hat"], answer: 0 },
          { q: "Why were the raised 'teeth' of geta practical?", options: ["They kept the feet and kimono clean and dry above muddy ground", "They made the wearer run faster", "They played music by themselves"], answer: 0 },
          { q: "When are geta still worn today?", options: ["On special occasions, like summer festivals or at a traditional inn", "Only when swimming", "Never at all"], answer: 0 }
        ]
      },
      {
        id: "d1128-5",
        title: "What Is a Supernova?",
        level: "★★☆",
        genre: "科学・カルチャー",
        text: "Stars seem eternal. Night after night, they shine in the same patterns, looking as if they will last forever. But stars are not truly eternal. They are born, they live for a very long time, and eventually they die. For some of the largest stars, this death is one of the most powerful and dramatic events in the entire universe: a gigantic explosion called a supernova.\n\nA star shines because, deep inside it, a constant and powerful reaction produces enormous energy, pushing outward. At the same time, the star's own huge gravity pulls everything inward. For most of a star's life, these two forces are balanced.\n\nBut a very large star eventually runs out of the fuel for its inner reaction. When this happens, the outward push suddenly stops, and gravity wins. The star collapses inward in an instant. This sudden, violent collapse causes a colossal explosion, blasting the star's outer layers into space. For a short time, a single exploding star can shine as brightly as billions of ordinary stars put together.\n\nThough a supernova is a death, it is also a kind of beginning. The explosion scatters important materials, the very atoms needed to make planets and even living things, across space. In fact, many of the materials in our own bodies were created inside ancient stars and spread by supernovas long ago.\n\nSo a supernova is far more than a distant explosion. It is the dramatic death of a giant star, and, remarkably, the source of the very stuff from which new worlds, and we ourselves, are made.",
        summaryJa: "超新星（スーパーノヴァ）とは何かについて。星は永遠に見える。夜ごと同じ並びで輝き、永遠に続くように見える。だが星は本当に永遠ではない。生まれ、とても長く生き、やがて死ぬ。最も大きな星の一部にとって、この死は宇宙全体で最も強力で劇的な出来事の一つ、超新星という巨大な爆発だ。星が輝くのは、その奥深くで絶え間ない強力な反応が膨大なエネルギーを生み、外へ押すからだ。同時に、星自身の巨大な重力があらゆるものを内へ引く。星の一生のほとんどで、この二つの力は釣り合っている。だが非常に大きな星はやがて内部の反応の燃料を使い果たす。すると外への押しが突然止まり、重力が勝つ。星は一瞬で内へ崩れる。この突然で激しい崩壊が途方もない爆発を起こし、星の外層を宇宙へ吹き飛ばす。短い間、一つの爆発する星が、普通の星を何十億も合わせたほど明るく輝ける。超新星は死だが、ある種の始まりでもある。爆発は重要な物質、惑星や生き物さえ作るのに必要な原子を宇宙へまき散らす。実際、私たちの体の多くの物質は、昔の星の中で作られ、はるか昔に超新星でまき散らされた。新しい世界の素なのだ。",
        quiz: [
          { q: "What two forces are balanced in a star for most of its life?", options: ["An outward push from its reaction and the inward pull of gravity", "Heat and cold water", "Wind and rain"], answer: 0 },
          { q: "What causes a supernova?", options: ["A very large star runs out of fuel, so gravity makes it collapse and explode", "The star gets wet", "Another star hits it"], answer: 0 },
          { q: "Why is a supernova also a kind of beginning?", options: ["It scatters materials needed to make planets and living things", "It creates nothing new", "It makes the universe smaller"], answer: 0 }
        ]
      }
    ]
    }
  ] };
