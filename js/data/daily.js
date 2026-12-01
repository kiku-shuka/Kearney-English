/* デイリー配信リーディング
 * 毎朝の自動ルーチンがこのファイルを丸ごと上書き生成する（直近 7 日分を保持）。
 * days は日付降順。各 day = { date: "YYYY-MM-DD", passages: [readingPassages と同スキーマ + genre] }
 * このファイル以外は手書きデータであり、ルーチンは触らない。
 */
window.KE_DATA = window.KE_DATA || {};

KE_DATA.dailyReading = { days: [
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
    },
    {
    date: "2026-11-27",
    passages: [
      {
        id: "d1127-1",
        title: "What Is Black Friday?",
        level: "★★☆",
        genre: "ビジネス",
        text: "Once a year, usually in late November, something remarkable happens in the world of shopping. Shops both large and small offer enormous discounts, and crowds of excited customers rush to buy things at very low prices. Online, websites are flooded with special deals. This great day of bargains has a famous name: Black Friday.\n\nBlack Friday takes place on the day after Thanksgiving, an important autumn holiday in the United States. For many people, this marks the unofficial start of the Christmas shopping season. Shops hope to attract huge numbers of customers with their biggest discounts of the year, and shoppers hope to buy gifts and expensive items at a lower cost.\n\nWhere does the name come from? One popular explanation is about money. Businesses keep records of their profits and losses. Traditionally, a loss was written in red ink, and a profit in black. The idea is that on this very busy shopping day, so many sales are made that shops finally move into the black, meaning they start to make a clear profit.\n\nIn the past, Black Friday meant huge crowds rushing into physical shops the moment they opened. Today, much of the shopping has moved online, and the sales often last for several days, or even the whole week.\n\nWhat began as an American tradition has now spread to many countries around the world. For better or worse, Black Friday has become a global event, a powerful reminder of how a single day of sales can change the shopping habits of millions of people.",
        summaryJa: "ブラックフライデーとは何かについて。年に一度、たいてい十一月下旬、買い物の世界で注目すべきことが起こる。大小の店が巨大な割引を出し、興奮した客の群れがとても安い値段で物を買おうと押し寄せる。ネットでも特別なお得が殺到する。この大安売りの日には有名な名がある。ブラックフライデーだ。ブラックフライデーは、米国の大切な秋の祝日、感謝祭の翌日に行われる。多くの人にとって、これはクリスマス商戦の非公式な始まりを告げる。店は年で最大の割引で膨大な客を引きつけようとし、買い物客は贈り物や高価な物を安く買おうとする。名の由来は何か。有力な一説はお金に関わる。企業は損益の記録をつける。伝統的に損は赤インク、利益は黒で書かれた。この非常に忙しい買い物の日に、とても多く売れて店がついに「黒字になる」、つまり明確な利益を出し始める、という考えだ。昔は開店した途端に実店舗へ群衆が殺到することを意味した。今や多くがネットに移り、セールは数日、時に一週間続く。米国の伝統が今や世界中に広がった。たった一日のセールが何百万人の買い物習慣を変えうると示す。",
        quiz: [
          { q: "When does Black Friday take place?", options: ["On the day after Thanksgiving, in late November", "On New Year's Day", "In the middle of summer"], answer: 0 },
          { q: "What does Black Friday mark for many people?", options: ["The unofficial start of the Christmas shopping season", "The end of all shopping", "A national day of rest"], answer: 0 },
          { q: "What is one popular explanation for the name?", options: ["Shops make so many sales that they move 'into the black,' meaning a clear profit", "The sky turns black", "Everyone wears black"], answer: 0 }
        ]
      },
      {
        id: "d1127-2",
        title: "How Do Barcodes Work?",
        level: "★★☆",
        genre: "テクノロジー",
        text: "Look at almost any product in a shop, and you will find it: a small rectangle of black lines of different widths, printed on the packaging. This is a barcode. At the checkout, a shop assistant passes it over a scanner, there is a quick beep, and the price appears instantly. It seems simple, but a barcode is a clever way of writing information in a form that a machine can read very quickly.\n\nThe key idea is that a barcode is a code made of lines. The pattern of black bars and the white spaces between them is not just decoration. It represents a number, usually the unique number that identifies that particular product. Thick lines, thin lines, and the gaps between them are arranged in a careful pattern that stands for the digits of this number.\n\nSo how does the machine read it? The scanner shines a beam of light, often a red laser, across the barcode. The black bars absorb the light, while the white spaces reflect it back. A sensor in the scanner detects this pattern of reflected light, measuring where the light bounces back strongly and where it does not. In this way, it reads the pattern of bars and spaces and turns it back into the number.\n\nThe scanner then sends this number to the shop's computer, which looks it up to find the product's name and price.\n\nSo a barcode is simply a number written in light and dark stripes. It is a small, brilliant invention that has made shopping faster and helped shops keep track of millions of products with ease.",
        summaryJa: "バーコードの仕組みについて。店のほぼどの商品を見ても見つかる。包装に印刷された、幅の異なる黒い線の小さな長方形だ。これがバーコードだ。レジで店員がスキャナーの上を通すと、素早くピッと鳴り、値段が即座に現れる。単純に見えるが、バーコードは機械がとても速く読める形で情報を書く巧妙な方法だ。鍵となる考えは、バーコードが線でできた符号だということだ。黒い棒と間の白い空間の模様は、単なる飾りではない。ある数字、たいていその特定の商品を識別する固有の番号を表す。太い線、細い線、その間の隙間が、この番号の各桁を表す入念な模様に並ぶ。では機械はどう読むのか。スキャナーは光の筋、しばしば赤いレーザーをバーコードに当てる。黒い棒は光を吸収し、白い空間は反射して返す。スキャナーのセンサーがこの反射光の模様を感知し、どこで光が強く跳ね返りどこで返らないかを測る。こうして棒と空間の模様を読み、番号に戻す。スキャナーはこの番号を店のコンピューターに送り、商品名と値段を調べる。要するに、光と暗の縞で書かれた番号だ。買い物を速くし、商品管理を容易にした見事な発明だ。",
        quiz: [
          { q: "What does the pattern of lines in a barcode represent?", options: ["A number, usually the one that identifies that product", "Just decoration", "The shop's address"], answer: 0 },
          { q: "How does the scanner read a barcode?", options: ["It shines light; black bars absorb it and white spaces reflect it back", "It takes a photo and prints it", "It weighs the product"], answer: 0 },
          { q: "What does the scanner do with the number it reads?", options: ["It sends it to the computer, which finds the product's name and price", "It throws it away", "It changes the price randomly"], answer: 0 }
        ]
      },
      {
        id: "d1127-3",
        title: "What Are Human Rights?",
        level: "★★★",
        genre: "世界情勢",
        text: "Imagine being told that you were not allowed to say what you think, or to follow your own beliefs. Imagine being punished without a fair trial, or being treated cruelly simply because of who you are. Most people feel, deep down, that this would be wrong. This feeling points to one of the most important ideas in the modern world: human rights.\n\nHuman rights are the basic rights and freedoms that belong to every single person, simply because they are human. They are not given by a government or earned through hard work. The idea is that every person is born with them, and no one should be allowed to take them away. Importantly, they belong to everyone equally, regardless of their country, their religion, their wealth, or their background.\n\nWhat are these rights? They include the right to life and safety, the freedom to think and speak, the right to be treated fairly and equally under the law, and the right to basic things like food, shelter, and education.\n\nAfter the terrible suffering of past wars, the countries of the world came together and wrote down a list of these rights, agreeing that they should be protected everywhere. This was a historic moment, a shared promise about how all human beings deserve to be treated.\n\nOf course, human rights are not always respected, and in many places people still struggle for them. But the idea itself remains powerful and hopeful. It says that every person, no matter who they are, has a basic dignity that deserves respect, and this belief continues to guide the world toward a fairer future.",
        summaryJa: "人権とは何かについて。自分の考えを言うことも、自分の信念に従うことも許されないと告げられると想像しよう。公正な裁判なしに罰せられ、ただ自分が何者かという理由で残酷に扱われると想像しよう。ほとんどの人は心の奥で、これは間違っていると感じる。この感覚は現代世界で最も重要な考えの一つ、人権を指している。人権とは、人間であるというだけで、一人一人に属する基本的な権利と自由だ。政府が与えるものでも、努力で得るものでもない。すべての人が生まれながらに持ち、誰もそれを奪えてはならない、という考えだ。重要なのは、国・宗教・富・生い立ちにかかわらず、万人に等しく属することだ。これらの権利とは何か。生命と安全の権利、考え話す自由、法の下で公正かつ平等に扱われる権利、そして食料・住まい・教育といった基本的なものへの権利を含む。過去の戦争のひどい苦しみの後、世界の国々が集まりこれらの権利の一覧を書き記し、どこでも守られるべきだと合意した。歴史的な瞬間、全人類がどう扱われるべきかの共有の約束だった。常に尊重されるわけではなく、多くの場所で人々はなお人権を求めて闘う。だが考え自体は力強く希望に満ちる。",
        quiz: [
          { q: "What are human rights?", options: ["Basic rights and freedoms that belong to every person, just for being human", "Rights only for rich people", "Rewards you must earn through work"], answer: 0 },
          { q: "Who do human rights belong to?", options: ["Everyone equally, regardless of country, religion, wealth, or background", "Only citizens of one country", "Only powerful leaders"], answer: 0 },
          { q: "What did the countries of the world do after past wars?", options: ["They wrote down a list of rights and agreed to protect them everywhere", "They ignored the problem", "They removed all rights"], answer: 0 }
        ]
      },
      {
        id: "d1127-4",
        title: "Shoji: Japanese Paper Sliding Doors",
        level: "★★☆",
        genre: "日本",
        text: "Step inside a traditional Japanese house, and you will notice that the walls are not quite what you might expect. Instead of solid, fixed walls, many of the inner dividers are light screens that can slide smoothly to one side. The most beautiful of these are called shoji: wooden frames filled in not with glass, but with soft white paper.\n\nA shoji screen is made of a delicate grid of thin wooden strips, over which a special, strong paper is stretched. The result is a panel that is light, graceful, and, most importantly, able to let light pass through it. During the day, sunlight shines softly through the white paper, filling the room with a gentle, even glow, without the harsh glare of direct sun.\n\nBecause shoji slide along grooves in the floor and ceiling, they are wonderfully flexible. A single large room can be divided into smaller spaces by sliding the screens closed, or opened up into one big area by sliding them aside. In this way, a Japanese home can easily change to suit the season or the moment.\n\nShoji also connect the inside of a house with the garden and nature outside. When slid open, they frame a view of the garden like a living picture.\n\nThis clever design reflects important ideas in Japanese culture: a love of natural materials, a preference for soft, gentle light, and a flexible, uncluttered way of using space. The shoji is simple, beautiful, and practical, a quiet work of art that forms the very walls of the traditional Japanese home.",
        summaryJa: "障子、日本の紙の引き戸について。伝統的な日本の家に入ると、壁が予想とは少し違うことに気づく。固定された固い壁の代わりに、内側の仕切りの多くは、片側へ滑らかに滑らせられる軽い建具だ。中でも最も美しいものを障子と呼ぶ。ガラスでなく柔らかな白い紙を張った木の枠だ。障子は細い木の桟の繊細な格子でできて、その上に特別で丈夫な紙が張られる。できあがるのは、軽く優美で、何より光を通せる板だ。昼間、日光が白い紙を柔らかく通り、直射日光のまぶしさなしに、部屋を穏やかで均一な明るさで満たす。障子は床と天井の溝に沿って滑るので、見事に柔軟だ。一つの大きな部屋を、障子を閉じて小さな空間に分けたり、脇へ寄せて一つの広い空間に開いたりできる。こうして日本の家は季節や場面に合わせて容易に変わる。障子は家の内側と外の庭や自然もつなぐ。開ければ庭の眺めを生きた絵のように縁取る。自然素材への愛、柔らかな光の好み、柔軟で簡素な空間の使い方を映す。簡素で美しく実用的な、静かな芸術だ。",
        quiz: [
          { q: "What is a shoji screen made of?", options: ["A wooden frame filled with soft white paper", "Thick stone", "Solid metal"], answer: 0 },
          { q: "Why is a room with shoji filled with a gentle glow?", options: ["Sunlight shines softly through the white paper", "There are many electric lamps", "The paper is painted black"], answer: 0 },
          { q: "Why are shoji wonderfully flexible?", options: ["They slide to divide a room or open it into one big space", "They are fixed and never move", "They are very heavy"], answer: 0 }
        ]
      },
      {
        id: "d1127-5",
        title: "Why Do We Have Two Eyes?",
        level: "★★☆",
        genre: "科学・カルチャー",
        text: "We have two eyes, two ears, and one nose. Having two ears helps us tell which direction a sound comes from. But why do we have two eyes, sitting so close together and both pointing forward? If they both look at the same thing, why not just have one? The answer reveals a wonderful trick that our brain performs every moment, giving us a special power: the ability to see the world in three dimensions.\n\nHere is the key. Although your two eyes are close together, they are not in exactly the same place. Your left eye sees the world from a point a few centimetres to the left of your right eye. This means each eye sees a slightly different view. You can prove this easily: hold up one finger, and look at it while closing one eye, then the other. The finger seems to jump from side to side, because each eye sees it against a slightly different background.\n\nYour clever brain takes these two slightly different pictures and combines them into a single image. By comparing the small differences between the two views, the brain can judge how far away things are. This gives us depth perception, the ability to see that some things are near and others are far.\n\nThis power is incredibly useful. It helps us catch a ball, pour water into a glass, or judge the distance of a step without falling.\n\nSo having two eyes is not just a spare in case one is damaged. It is the secret to seeing a rich, deep, three-dimensional world, built by a brain cleverly combining two flat pictures into one.",
        summaryJa: "なぜ私たちは目が二つあるのかについて。私たちは目が二つ、耳が二つ、鼻が一つある。耳が二つあると音がどの方向から来るか分かる。だがなぜ目は二つあり、こんなに近くに並び、両方前を向くのか。両方同じ物を見るなら、一つでよいのでは。答えは、脳が毎瞬間行う見事な技を明かす。世界を三次元で見る特別な力を与えるのだ。鍵はこうだ。二つの目は近いが、まったく同じ場所にはない。左目は右目より数センチ左の点から世界を見る。つまり各目はわずかに異なる光景を見る。簡単に確かめられる。指を一本立て、片目を閉じて見て、次にもう片方で見る。指が左右に跳ぶように見える。各目がわずかに異なる背景に対して指を見るからだ。賢い脳はこの二つのわずかに異なる像を取り、一つの像に合わせる。二つの眺めの小さな違いを比べ、物がどれだけ遠いか判断できる。これが奥行き知覚、近い物と遠い物を見分ける力だ。この力はとても役立つ。ボールを捕らえ、コップに水を注ぎ、転ばず段差の距離を測るのを助ける。目が二つあるのは予備のためだけでない。豊かで奥行きある三次元の世界を見る秘密だ。",
        quiz: [
          { q: "Why do our two eyes each see a slightly different view?", options: ["They are in slightly different places, a few centimetres apart", "They point in opposite directions", "One eye is much bigger"], answer: 0 },
          { q: "What does the brain do with the two different pictures?", options: ["It combines them and judges how far away things are", "It throws one away", "It keeps them completely separate"], answer: 0 },
          { q: "What is 'depth perception' useful for?", options: ["Catching a ball, pouring water, or judging the distance of a step", "Hearing sounds better", "Smelling food"], answer: 0 }
        ]
      }
    ]
    },
    {
    date: "2026-11-26",
    passages: [
      {
        id: "d1126-1",
        title: "What Is a Startup?",
        level: "★★☆",
        genre: "ビジネス",
        text: "We often hear news about young companies that seem to grow from nothing into something huge in just a few years. Many of the technology companies we use every day began this way. Such a new, ambitious company, built around a fresh idea and hoping to grow very quickly, is often called a startup.\n\nA startup is more than just any new small business. A person who opens a local bakery is starting a business, but we would not usually call it a startup. The special feature of a startup is its goal: to find a brand-new idea, product, or way of doing things, and then to grow it as fast as possible, often to a very large size.\n\nBecause startups try to do something new, they involve a lot of risk. The idea might not work, or customers might not want it. Many startups fail. But if the idea does work, the rewards can be enormous.\n\nIn the early days, a startup is often just a few people with a big dream, working long hours with very little money. To grow, they frequently need investment, money from other people who believe in the idea and hope to share in its future success.\n\nWhat drives a startup is usually a desire to solve a problem in a new way, or to change how something is done. The people who build them are willing to take a big chance in the hope of creating something important.\n\nSo a startup is a young company built on a bold new idea, taking great risks in the hope of achieving great and rapid growth.",
        summaryJa: "スタートアップとは何かについて。わずか数年で何もないところから巨大なものに成長するように見える若い会社のニュースをよく耳にする。私たちが毎日使う技術企業の多くはこうして始まった。新しい着想を中心に築かれ、とても速く成長しようとする、こうした新しく野心的な会社をしばしばスタートアップと呼ぶ。スタートアップは単なる新しい小さな事業以上のものだ。地元のパン屋を開く人は事業を始めているが、普通それをスタートアップとは呼ばない。スタートアップの特別な点はその目標にある。まったく新しい着想・製品・やり方を見つけ、できる限り速く、しばしば非常に大きな規模へ成長させることだ。新しいことをしようとするため、スタートアップは多くの危険を伴う。着想がうまくいかない、客が欲しがらないかもしれない。多くは失敗する。だが着想が当たれば報酬は莫大になりうる。初期には、大きな夢を持つ数人が、ごくわずかな資金で長時間働くことが多い。成長には、着想を信じ将来の成功を分かち合いたい人からのお金、投資が頻繁に必要だ。新しい方法で問題を解決したい、何かのやり方を変えたいという思いが動かす。大きな賭けに出る会社だ。",
        quiz: [
          { q: "What is the special feature of a startup?", options: ["Its goal to find a brand-new idea and grow it very fast, often to a large size", "To stay small forever", "To copy an old business exactly"], answer: 0 },
          { q: "Why do startups involve a lot of risk?", options: ["They try something new, which might not work or customers might not want", "They never try anything new", "They are guaranteed to succeed"], answer: 0 },
          { q: "What is 'investment' for a startup?", options: ["Money from others who believe in the idea and hope to share in its success", "A tax the startup must pay", "A free gift with no purpose"], answer: 0 }
        ]
      },
      {
        id: "d1126-2",
        title: "How Does a 3D Printer Work?",
        level: "★★☆",
        genre: "テクノロジー",
        text: "Imagine a printer that does not print words on flat paper, but instead creates a real, solid object you can pick up and hold, such as a toy, a tool, or a spare part. This is not science fiction. It is a real and increasingly common technology called 3D printing, and it is changing the way we make things.\n\nA normal printer puts a thin layer of ink onto paper. A 3D printer works on a brilliantly simple idea: it builds an object by adding many, many thin layers on top of one another, slowly building it up from the bottom to the top.\n\nFirst, a designer creates a plan of the object on a computer. The computer then slices this design into hundreds of very thin, flat layers, like the pages of a book.\n\nThe printer builds the object one layer at a time. The most common type uses plastic. It heats a thin thread of plastic until it is soft, then squeezes it out through a fine nozzle, drawing one flat layer of the object. This layer quickly cools and hardens. Then the nozzle rises a tiny bit and draws the next layer directly on top. Layer by layer, over minutes or hours, the solid object slowly grows into shape.\n\nThe exciting thing about 3D printing is that one machine can make almost any shape. People use it to make toys, tools, and models, but also important things like custom medical parts and pieces for machines.\n\nSo a 3D printer turns a digital design into a real object, building our ideas into solid form, one thin layer at a time.",
        summaryJa: "3Dプリンターの仕組みについて。平らな紙に文字を印刷するのでなく、代わりに手に取って持てる本物の固い物、例えばおもちゃや工具、交換部品を作るプリンターを想像しよう。これは空想科学ではない。3Dプリンティングという実在し、ますます一般的になる技術で、物の作り方を変えている。普通のプリンターは紙に薄いインクの層を載せる。3Dプリンターは見事に単純な考えで働く。多くの薄い層を次々と重ねて物を作り、下から上へゆっくり築き上げるのだ。まず設計者がコンピューターで物の設計図を作る。コンピューターはこの設計を、本のページのように何百もの非常に薄い平らな層に切り分ける。プリンターは一度に一層ずつ物を作る。最も一般的な型はプラスチックを使う。細いプラスチックの糸を柔らかくなるまで熱し、細いノズルから押し出して物の平らな一層を描く。この層はすぐ冷えて固まる。次にノズルがわずかに上がり、真上に次の層を描く。層また層と、数分から数時間かけて、固い物がゆっくり形になる。一台でほぼどんな形も作れるのが面白い。おもちゃや工具、医療部品や機械の部品も作る。デジタル設計を本物の物に変えるのだ。",
        quiz: [
          { q: "What is the basic idea of 3D printing?", options: ["Building an object by adding many thin layers on top of one another", "Printing ink on flat paper", "Carving a block of stone"], answer: 0 },
          { q: "What does a common 3D printer do with plastic?", options: ["It heats a thin thread of plastic and squeezes it out to draw each layer", "It freezes the plastic solid", "It paints the plastic different colors"], answer: 0 },
          { q: "What is exciting about 3D printing?", options: ["One machine can make almost any shape, from toys to medical parts", "It can only make one fixed object", "It cannot make solid things"], answer: 0 }
        ]
      },
      {
        id: "d1126-3",
        title: "What Is GDP?",
        level: "★★★",
        genre: "世界情勢",
        text: "When we hear in the news that a country's economy is growing or shrinking, this judgement is usually based on a single, very important number. It is called GDP, which stands for Gross Domestic Product. It is one of the most common ways in the world to measure the size and health of a country's economy.\n\nGDP sounds complicated, but the basic idea is simple. GDP is the total value of all the goods and services a country produces in a certain period, usually one year. Imagine adding up the value of every car built, every meal served in a restaurant, every haircut given, and every other product and service made in the country over a year. That huge total is, roughly, the country's GDP.\n\nWhy is this number so useful? It gives us a way to compare the economic size of different countries, and to see whether a single country is doing better or worse over time. When a country's GDP grows, it usually means businesses are producing more, and often that there are more jobs and more wealth. When GDP shrinks, it can be a sign of economic trouble.\n\nHowever, GDP is not a perfect measure. It tells us about the amount of money and production, but it does not directly tell us about people's happiness, their health, the cleanliness of the environment, or how fairly the wealth is shared.\n\nSo GDP is a powerful and widely used tool. It is like a thermometer for a country's economy, giving a quick, useful reading of its size and health, even if it cannot tell the whole story.",
        summaryJa: "GDPとは何かについて。ニュースで、ある国の経済が成長している、縮小していると聞くとき、その判断はたいてい一つの非常に重要な数字に基づく。GDP、国内総生産と呼ばれるものだ。国の経済の規模と健全さを測る、世界で最も一般的な方法の一つだ。GDPは複雑そうだが、基本の考えは単純だ。GDPとは、ある期間、たいてい一年に、国が生み出すすべての物とサービスの価値の合計だ。作られたすべての車、飲食店で出されたすべての食事、行われたすべての散髪、その他その国で一年に作られたあらゆる製品とサービスの価値を足し合わせると想像しよう。その巨大な合計がおおよそ国のGDPだ。なぜこの数字は役立つのか。異なる国の経済規模を比べ、一国が時とともに良くなっているか悪くなっているかを見る方法を与える。GDPが成長すれば、たいてい企業がより多く生産し、しばしば雇用と富が増える。縮小すれば経済の問題の兆しになりうる。だが完璧な指標ではない。お金と生産の量は教えるが、人々の幸福・健康・環境の清潔さ・富の公平な分配は直接教えない。国の経済の体温計のようだ。",
        quiz: [
          { q: "What is GDP?", options: ["The total value of all goods and services a country produces in a period", "The number of people in a country", "A kind of tax"], answer: 0 },
          { q: "Why is GDP useful?", options: ["It helps compare countries' economic sizes and see if one is doing better over time", "It measures the weather", "It counts the number of cars only"], answer: 0 },
          { q: "What does GDP NOT directly tell us?", options: ["People's happiness, health, or how fairly wealth is shared", "The total production of a country", "Whether the economy grew"], answer: 0 }
        ]
      },
      {
        id: "d1126-4",
        title: "Tenugui: The Versatile Japanese Cloth",
        level: "★★☆",
        genre: "日本",
        text: "Among the many simple and clever things in Japanese daily life is a humble piece of cloth called a tenugui. At first sight, it looks like nothing more than a thin cotton hand towel, usually long and rectangular, and often printed with a beautiful pattern. Yet this simple cloth has been used in countless ways in Japan for hundreds of years.\n\nIts most basic use is just as its name suggests: as a towel. Thin and quick to dry, a tenugui is handy for drying hands or wiping away sweat. Unlike a thick, fluffy towel, it folds up small and dries very fast, making it easy to carry anywhere.\n\nBut the uses of a tenugui go far beyond this. Because it is just a flat piece of cloth, it can be folded, tied, and wrapped in endless ways. People tie it around their heads as a headband while working or at festivals. They use it to wrap a gift or a lunch box, or to cover food. It can be hung on a wall as decoration, thanks to its beautiful designs, or even framed like a small work of art.\n\nThe patterns printed on tenugui are themselves a rich part of Japanese culture. They may show seasonal images, like cherry blossoms in spring or snow in winter, as well as traditional symbols and lucky designs.\n\nSo the tenugui is a wonderful example of Japanese simplicity and usefulness. It is just a plain piece of cloth, yet with a little imagination, it becomes a towel, a wrapper, a headband, and a thing of beauty, all at once.",
        summaryJa: "手ぬぐい、万能な日本の布について。日本の日常生活の多くの簡素で巧妙なものの中に、手ぬぐいという質素な布がある。一見、薄い綿の手拭き、たいてい細長い長方形で、しばしば美しい模様が染められているだけに見える。だがこの簡素な布は、日本で何百年もの間、数えきれぬ方法で使われてきた。最も基本的な使い方は名の通り、手拭きだ。薄く早く乾く手ぬぐいは、手を拭いたり汗を拭ったりするのに便利だ。厚くふかふかのタオルと違い、小さく畳めてとても速く乾き、どこへでも持ち運びやすい。だが手ぬぐいの用途はこれをはるかに超える。ただの平らな布なので、無限の仕方で折り、結び、包める。働くときや祭りで頭に鉢巻きとして巻く。贈り物や弁当を包んだり、食べ物を覆ったりする。美しい図案のおかげで飾りとして壁に掛けたり、小さな芸術品のように額に入れたりもできる。手ぬぐいに染められた模様自体が日本文化の豊かな一部だ。春の桜や冬の雪などの季節の図、伝統的な象徴や縁起の良い図案を見せる。簡素さと有用さの見事な例だ。",
        quiz: [
          { q: "What is a tenugui?", options: ["A thin cotton cloth, often used as a towel but in many other ways too", "A thick winter coat", "A kind of plate"], answer: 0 },
          { q: "Why is a tenugui easy to carry anywhere?", options: ["It folds up small and dries very fast", "It is very heavy", "It is made of metal"], answer: 0 },
          { q: "What is one other use of a tenugui?", options: ["A headband, a wrapper for gifts, or a wall decoration", "A pair of shoes", "A cooking pot"], answer: 0 }
        ]
      },
      {
        id: "d1126-5",
        title: "How Do Seeds Travel to New Places?",
        level: "★★☆",
        genre: "科学・カルチャー",
        text: "A plant faces a strange problem. Unlike an animal, it is rooted to one spot and cannot move. Yet to survive, a plant must somehow spread its seeds to new places. If all its seeds simply fell to the ground directly beneath it, the young plants would be crowded together, fighting one another for light, water, and space. So how do plants, which cannot walk, manage to send their seeds out into the world?\n\nThe answer is that plants have evolved many clever and beautiful ways to make their seeds travel, often using the help of wind, animals, or water.\n\nSome plants use the wind. They make very light seeds, sometimes with tiny wings or fluffy parachutes, like those of a dandelion. A puff of wind lifts them up and carries them far away before they gently land.\n\nOther plants use animals. They grow delicious, colourful fruit around their seeds. An animal eats the fruit, travels some distance, and later drops the seeds, together with some natural fertiliser, in a new place. Some seeds have tiny hooks that catch onto an animal's fur, hitching a free ride to somewhere new.\n\nSome plants that live near water make seeds that can float. The water carries them downstream to begin a new life somewhere else. A few plants even launch their seeds themselves, with pods that burst open and fling the seeds out.\n\nSo although a plant cannot move, its children can travel surprisingly far. Through these clever methods, plants quietly spread across the world, finding new ground where the next generation can grow.",
        summaryJa: "種子はどうやって新しい場所へ旅するのかについて。植物は奇妙な問題に直面する。動物と違い一か所に根を張り、動けない。だが生き延びるには、どうにか種子を新しい場所へ広げねばならない。もしすべての種子が真下の地面にただ落ちれば、若い植物は密集し、光・水・場所を奪い合う。では歩けない植物はどうやって種子を世界へ送り出すのか。答えは、植物が種子を旅させる巧妙で美しい多くの方法を進化させてきたことだ。しばしば風・動物・水の助けを使う。風を使う植物もある。とても軽い種子を作り、時にタンポポのように小さな翼やふわふわの落下傘を付ける。一吹きの風が持ち上げ、遠くへ運んでからそっと着地させる。動物を使う植物もある。種子の周りにおいしく色鮮やかな果実を実らせる。動物が果実を食べ、ある距離を移動し、後で種子を自然の肥料とともに新しい場所に落とす。動物の毛に引っかかる小さなかぎを持ち、ただ乗りする種子もある。水辺の植物は浮く種子を作り、水が下流へ運ぶ。自ら種子を発射する植物さえあり、さやがはじけて種子をまき散らす。動けなくても子は驚くほど遠くへ旅する。巧妙な方法で世界に広がる。",
        quiz: [
          { q: "Why do plants need to spread their seeds to new places?", options: ["Otherwise young plants would crowd together, fighting for light, water, and space", "To make the parent plant taller", "They do not need to spread seeds"], answer: 0 },
          { q: "How do some plants use the wind?", options: ["They make light seeds with tiny wings or fluffy parachutes", "They blow on the seeds themselves", "They push seeds into the ground"], answer: 0 },
          { q: "How do some plants use animals to spread seeds?", options: ["Animals eat the fruit and later drop the seeds in a new place", "Animals paint the seeds", "Animals teach the seeds to walk"], answer: 0 }
        ]
      }
    ]
    },
    {
    date: "2026-11-25",
    passages: [
      {
        id: "d1125-1",
        title: "What Is a Subscription Business?",
        level: "★★☆",
        genre: "ビジネス",
        text: "In the past, when you wanted something, you usually bought it once. You paid for a music CD, a newspaper, or a piece of computer software, and then it was yours to keep. But in recent years, a different way of selling has become hugely popular. Instead of buying things once, we increasingly pay a small amount again and again, usually every month, for ongoing access to a service. This is called the subscription model.\n\nWith a subscription, a customer makes a regular payment, and in return they receive a product or service for as long as they keep paying. Think of a service that lets you watch films and shows, listen to music, or use a piece of software. You do not own these things; you are paying for continued access to them.\n\nWhy have subscriptions become so popular? For the customer, it can feel easier and cheaper to pay a little each month than to buy something expensive all at once. For the company, the benefits are powerful. Instead of selling a product only once, it can earn money from the same customer month after month. This gives the business a steady, predictable income.\n\nSubscriptions now cover an amazing range of things, from films and music to software, online storage, and even regular deliveries of coffee or razors.\n\nOf course, there is a risk for customers. Small monthly payments can quietly add up, and people sometimes keep paying for services they have stopped using.\n\nSo the subscription model is a clever modern idea. It changes buying into renting, creating a lasting relationship, and a steady flow of money, between a company and its customers.",
        summaryJa: "サブスクリプション（定額制）ビジネスとは何かについて。昔は、何かが欲しいとき、たいてい一度買った。音楽CD、新聞、パソコンのソフトを払えば、それは自分のものになった。だが近年、別の売り方が大いに人気になった。一度買う代わりに、たいてい毎月、少額を何度も払い、サービスへの継続的な利用権を得るのだ。これをサブスクリプションモデルという。サブスクでは、客が定期的に支払い、見返りに払い続ける限り製品やサービスを受ける。映画や番組を見られる、音楽を聴ける、ソフトを使えるサービスを考えよう。それらを所有するのでなく、継続的な利用権に払っている。なぜこれほど人気になったのか。客には、高い物を一度に買うより毎月少し払う方が楽で安く感じられる。企業には利点が強力だ。製品を一度売るだけでなく、同じ客から毎月お金を得られる。安定し予測しやすい収入になる。映画や音楽からソフト、オンライン保存、コーヒーやかみそりの定期配達まで、驚くほど多様に広がる。もちろん客には危険もある。小さな月払いが静かに積み重なり、使わなくなったサービスに払い続けることもある。買うことを借りることに変える巧妙な現代の考えだ。",
        quiz: [
          { q: "What is a subscription model?", options: ["Paying a small amount regularly for ongoing access to a service", "Buying something once and owning it forever", "Getting everything for free"], answer: 0 },
          { q: "Why do companies like subscriptions?", options: ["They earn a steady, predictable income from the same customer month after month", "They can sell a product only once", "They make no money from them"], answer: 0 },
          { q: "What is a risk for customers?", options: ["Small monthly payments can add up, even for services they no longer use", "They always save money", "They can never cancel"], answer: 0 }
        ]
      },
      {
        id: "d1125-2",
        title: "Electric Planes: The Future of Flight?",
        level: "★★☆",
        genre: "テクノロジー",
        text: "For a hundred years, almost every airplane in the sky has been powered by burning fuel, usually a special kind made from oil. These engines are powerful, but they are also noisy and they release gases that can harm the environment. Now, engineers around the world are working on an exciting new idea: airplanes powered not by fuel, but by electricity.\n\nAn electric plane works much like an electric car. Instead of a fuel tank and a burning engine, it carries large batteries and uses electric motors to turn its propellers. Because there is no burning fuel, an electric plane produces no exhaust gases while flying, and it is far quieter than a normal aircraft.\n\nThe benefits could be great. Cleaner air, less noise near airports, and lower running costs would all be welcome. Recently, test flights of small electric aircraft, some carrying several passengers, have shown that the idea really can work.\n\nHowever, there is one very big challenge: batteries. Compared to fuel, batteries are extremely heavy for the amount of energy they store. A plane must be light to fly, so today's heavy batteries make it hard to build an electric plane that can carry many people over a long distance.\n\nFor this reason, the first electric planes are likely to be small, carrying a few passengers on short journeys. As battery technology slowly improves, larger and longer flights may one day become possible.\n\nSo electric planes may not replace big jets soon. But they offer a hopeful vision of a future where flying is cleaner, quieter, and gentler on the world below.",
        summaryJa: "電気飛行機は飛行の未来かについて。百年間、空のほぼすべての飛行機は、たいてい石油から作る特別な燃料を燃やして動いてきた。このエンジンは強力だが、うるさく、環境を害しうる気体も出す。今、世界中の技術者が、燃料でなく電気で動く飛行機という心躍る新しい考えに取り組んでいる。電気飛行機は電気自動車によく似た仕組みだ。燃料タンクと燃やすエンジンの代わりに、大きな電池を積み、電動機でプロペラを回す。燃やす燃料がないので、飛行中に排気ガスを出さず、普通の航空機よりずっと静かだ。利点は大きくなりうる。きれいな空気、空港近くの騒音の減少、低い運用費はみな歓迎される。最近、数人の乗客を乗せた小型電気機の試験飛行が、この考えが本当に実現できると示した。だが非常に大きな難題が一つある。電池だ。燃料に比べ、電池は蓄えるエネルギー量の割に極めて重い。飛行機は飛ぶのに軽くなければならず、今の重い電池では多人数を長距離運ぶ電気機を作るのは難しい。だから最初は短距離を数人運ぶ小型機になりそうだ。電池技術の向上でいつか大型で長距離も可能になるかもしれない。",
        quiz: [
          { q: "How does an electric plane work?", options: ["It carries batteries and uses electric motors to turn its propellers", "It burns coal", "It is pulled by a rope"], answer: 0 },
          { q: "What is a benefit of electric planes?", options: ["They produce no exhaust gases while flying and are quieter", "They are much louder", "They need no energy at all"], answer: 0 },
          { q: "What is the big challenge for electric planes?", options: ["Batteries are very heavy for the energy they store", "There are no pilots", "The sky is too small"], answer: 0 }
        ]
      },
      {
        id: "d1125-3",
        title: "How Does the World Work to End Hunger?",
        level: "★★★",
        genre: "世界情勢",
        text: "In a world that produces more than enough food for everyone, it is a sad and shocking truth that many millions of people still do not have enough to eat. Hunger remains one of the greatest challenges facing humanity. But it is also a problem that the world is actively working to solve, and real progress has been made.\n\nEnding hunger is not only about handing out food, though that is sometimes urgently needed. When a disaster or a conflict suddenly leaves people starving, emergency food aid saves lives. International organisations rush in to deliver meals to those who would otherwise have nothing.\n\nBut the deeper goal is to help people feed themselves for the long term. This means helping farmers in poorer countries to grow more food. Experts share better seeds, teach improved ways of farming, and help build systems to store water and bring crops to market. A farmer who can grow a larger, more reliable harvest can feed their own family and sell the rest.\n\nFighting hunger also means fighting poverty, because often people are hungry simply because they are too poor to buy food. Helping people earn a decent living is one of the best ways to make sure they never go hungry.\n\nThe world has set itself a bold goal: to end hunger completely. This is extremely difficult, but it is not impossible. Through a mix of emergency help, better farming, and the fight against poverty, the number of hungry people has fallen greatly over the years. It is a reminder that, working together, humanity can solve even its oldest problems.",
        summaryJa: "世界はどう飢餓をなくそうとしているのかについて。皆に十分すぎる食料を生産する世界で、何百万もの人がいまだ十分に食べられないのは悲しく衝撃的な事実だ。飢餓は人類が直面する最大の課題の一つであり続ける。だがこれは世界が積極的に解決に取り組んでいる問題でもあり、本当の進歩も遂げられてきた。飢餓をなくすのは食料を配ることだけではない、時にそれが緊急に必要だとしても。災害や紛争で突然人々が飢えると、緊急食料援助が命を救う。国際機関が駆けつけ、何も持たない人々に食事を届ける。だがより深い目的は、人々が長期的に自力で食べていけるよう助けることだ。貧しい国の農家がもっと食料を育てるのを助けることを意味する。専門家はより良い種を分け、改善された農法を教え、水を蓄え作物を市場へ運ぶ仕組み作りを助ける。より多く確実に収穫できる農家は、自分の家族を養い、残りを売れる。飢餓との戦いは貧困との戦いでもある。人はしばしば、貧しすぎて食料を買えないから飢える。まともな収入を得る手助けが最善策の一つだ。世界は飢餓の完全な根絶という大胆な目標を掲げた。極めて難しいが不可能ではない。飢えた人の数は年々大きく減ってきた。共に取り組めば古い問題さえ解決できる。",
        quiz: [
          { q: "What does emergency food aid do?", options: ["It delivers meals to save lives after a disaster or conflict", "It teaches people to swim", "It builds airports"], answer: 0 },
          { q: "What is the deeper goal of fighting hunger?", options: ["To help people feed themselves for the long term, such as by helping farmers", "To keep people dependent forever", "To grow less food"], answer: 0 },
          { q: "Why is fighting hunger linked to fighting poverty?", options: ["People are often hungry because they are too poor to buy food", "Poverty has nothing to do with hunger", "Rich people are always hungry"], answer: 0 }
        ]
      },
      {
        id: "d1125-4",
        title: "Fukubukuro: Japan's Lucky Bags",
        level: "★★☆",
        genre: "日本",
        text: "On the first days of the New Year, a special kind of excitement fills the shops of Japan. Crowds of eager shoppers line up early in the morning, waiting for the doors to open. They are not there for the usual sales. They are there for something more mysterious and fun: the fukubukuro, or lucky bag.\n\nA fukubukuro is a sealed bag, sold by a shop, filled with a surprise selection of its goods. The special thing is that the buyer cannot see what is inside before they buy it. They know only the price of the bag and, usually, that the goods inside are worth far more than that price. Buying one is a bit like a lucky dip, or a small gamble, with the promise of a good deal.\n\nAlmost every kind of shop takes part. A clothing shop might fill its lucky bags with coats and sweaters, while an electronics shop, a coffee shop, or a bookshop fills theirs with their own products. Part of the fun is the surprise of opening the bag at home to see what you have received.\n\nThe tradition is thought to have begun long ago, partly as a clever way for shops to clear out their old stock at the end of the year. But it grew into a much-loved New Year custom in its own right.\n\nSo the fukubukuro turns ordinary shopping into a small adventure. It mixes the thrill of a surprise, the hope of a bargain, and the fresh, hopeful spirit of the New Year, all into a single, mysterious bag.",
        summaryJa: "福袋、日本の縁起物の袋について。新年の最初の数日、日本の店に特別な興奮が満ちる。待ちきれない買い物客の群れが朝早く並び、開店を待つ。普通のセールのためではない。もっと不思議で楽しいもの、福袋のためだ。福袋は店が売る封をした袋で、その店の商品の驚きの詰め合わせが入っている。特別なのは、買う前に中身が見えないことだ。分かるのは袋の値段と、たいてい中身がその値段よりずっと価値が高いことだけだ。買うのは福引きや小さな賭けに少し似て、お得の約束がある。ほぼあらゆる店が参加する。衣料品店はコートやセーターを、電器店・喫茶店・書店はそれぞれの商品を詰める。家で袋を開けて何をもらったか見る驚きも楽しみの一部だ。この伝統は昔、店が年末に古い在庫を片付ける巧妙な方法として始まったとも言われる。だがそれ自体が愛される正月の習慣に育った。福袋は普通の買い物を小さな冒険に変える。驚きのわくわく、掘り出し物の希望、新年の新鮮で希望ある気分を、一つの不思議な袋に混ぜ合わせる。",
        quiz: [
          { q: "What is a fukubukuro?", options: ["A sealed 'lucky bag' filled with a surprise selection of a shop's goods", "A kind of money", "A New Year card"], answer: 0 },
          { q: "What is special about buying a fukubukuro?", options: ["You cannot see what is inside before you buy it", "You choose every item yourself", "It is always empty"], answer: 0 },
          { q: "How is the tradition thought to have begun?", options: ["Partly as a clever way for shops to clear out old stock at year's end", "As a type of sport", "As a government law"], answer: 0 }
        ]
      },
      {
        id: "d1125-5",
        title: "Why Do We Cry?",
        level: "★★☆",
        genre: "科学・カルチャー",
        text: "Crying is one of the most human of all actions. When we are very sad, and sometimes even when we are overjoyed, tears fill our eyes and roll down our cheeks. It is something we all do, yet it is surprisingly mysterious. Why does strong emotion make salty water flow from our eyes?\n\nFirst, it helps to know that not all tears are the same. Scientists describe a few different kinds. Some tears are always there, keeping the surface of the eye wet and healthy. Other tears appear suddenly to wash away something irritating, like the gas from a cut onion or a speck of dust. These kinds of tears are simple and practical.\n\nBut the third kind is special: emotional tears, the ones we cry when we feel strong feelings. Interestingly, humans appear to be the only animals that cry tears because of emotion. Scientists are still not completely sure why we do it, but they have some fascinating ideas.\n\nOne idea is that crying is a signal to other people. Tears are a clear, visible sign that we are feeling something deeply. They may be a way of telling others that we need comfort and support, and they often make people around us want to help.\n\nAnother idea is that crying may actually help us feel better. Many people say they feel calmer and more relaxed after a good cry, as if the tears help to release built-up tension.\n\nSo crying is far more than a sign of weakness. It is a deeply human signal of our feelings, and perhaps a gentle, natural way of helping our hearts to heal.",
        summaryJa: "なぜ私たちは泣くのかについて。泣くことはあらゆる行動の中で最も人間らしいものの一つだ。とても悲しいとき、時に喜びにあふれたときでさえ、涙が目に満ち頬を伝う。誰もがすることなのに、意外に謎めいている。なぜ強い感情が目から塩水を流させるのか。まず、すべての涙が同じでないと知るとよい。科学者はいくつかの種類を挙げる。常にあって目の表面を潤し健康に保つ涙もある。切った玉ねぎの気体やちりなど刺激物を洗い流そうと突然現れる涙もある。これらは単純で実用的だ。だが三つ目は特別だ。感情の涙、強い感情を抱くとき流す涙だ。興味深いことに、人間は感情で涙を流す唯一の動物らしい。科学者はなぜかまだ完全には分からないが、魅力的な考えがいくつかある。一つは、泣くことが他者への合図だという考えだ。涙は深く何かを感じている明らかで目に見える印だ。慰めと支えが必要だと他者に伝える方法かもしれず、周りの人を助けたくさせることが多い。もう一つは、泣くことが実は気分を良くするという考えだ。思い切り泣いた後、穏やかで楽になると多くの人が言う。たまった緊張を解く助けになるかのようだ。弱さの印をはるかに超える、深く人間的な合図だ。",
        quiz: [
          { q: "What is the job of the tears that are always there?", options: ["Keeping the surface of the eye wet and healthy", "Making us sad", "Cleaning the floor"], answer: 0 },
          { q: "What is special about emotional tears?", options: ["Humans appear to be the only animals that cry from emotion", "All animals cry from emotion", "They are not real tears"], answer: 0 },
          { q: "What is one idea about why we cry emotionally?", options: ["Crying is a signal that we need comfort and support from others", "Crying makes us taller", "Crying has no purpose at all"], answer: 0 }
        ]
      }
    ]
    }
  ] };
