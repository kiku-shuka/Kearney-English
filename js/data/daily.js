/* デイリー配信リーディング
 * 毎朝の自動ルーチンがこのファイルを丸ごと上書き生成する（直近 7 日分を保持）。
 * days は日付降順。各 day = { date: "YYYY-MM-DD", passages: [readingPassages と同スキーマ + genre] }
 * このファイル以外は手書きデータであり、ルーチンは触らない。
 */
window.KE_DATA = window.KE_DATA || {};

KE_DATA.dailyReading = { days: [
    {
    date: "2026-12-27",
    passages: [
      {
        id: "d1227-1",
        title: "What Is a Budget?",
        level: "★★☆",
        genre: "ビジネス",
        text: "A budget is a simple plan for money. It shows how much money you expect to receive and how much you plan to spend over a period of time, such as a month or a year. Both families and companies use budgets to stay in control of their money.\n\nImagine a family that earns a certain amount each month. With a budget, they decide in advance how much to spend on food, rent, travel, and other needs. They may also set aside some money as savings for the future. When they write these numbers down, it becomes easier to see whether they are spending too much.\n\nCompanies use budgets in a similar way, but the numbers are much larger. A business must pay for materials, salaries, electricity, and many other costs. At the same time, it hopes to earn money by selling products or services. A good budget helps managers decide where to spend carefully and where they can invest more.\n\nThe end of the year is a common time to prepare a budget. People look back at what they spent and think about their goals for the coming year. A budget is not a strict rule that can never change. Instead, it is a guide. If something unexpected happens, such as a repair or a new chance to grow, the plan can be adjusted.\n\nIn short, a budget helps both people and companies spend wisely and feel more prepared for whatever comes next.",
        summaryJa: "予算とは、一定期間に入ってくるお金と使う予定のお金を書き出した簡単な計画です。家庭も会社も予算を使ってお金を管理します。家庭は食費や家賃などの使い道を前もって決め、将来のために貯金もします。会社はもっと大きな金額を扱い、材料費や給料などの費用と売上を見比べます。年末は一年を振り返り、翌年の予算を立てるよい時期です。予算は変えられない厳しい決まりではなく、状況に応じて調整できる指針です。",
        quiz: [
          { q: "What does a budget show?", options: ["A plan of money coming in and money to be spent", "Only the money a company loses", "A list of past holidays"], answer: 0 },
          { q: "Why is the end of the year a common time to make a budget?", options: ["Because money stops being used in winter", "Because people review the year and plan for the next one", "Because budgets are illegal in summer"], answer: 1 },
          { q: "According to the passage, a budget is...", options: ["a strict rule that can never change", "a guide that can be adjusted when needed", "only useful for very large companies"], answer: 1 }
        ]
      },
      {
        id: "d1227-2",
        title: "What Is a Computer Chip?",
        level: "★★☆",
        genre: "テクノロジー",
        text: "A computer chip is a tiny piece of technology that acts like the brain of many machines. It is also called a semiconductor. Although a chip is often smaller than a fingernail, it can contain millions or even billions of very small parts that work together.\n\nChips are made mostly from silicon, a material found in ordinary sand. In special clean factories, engineers build thin layers on the silicon to create tiny electronic switches. Each switch can turn on or off very quickly. By turning on and off in patterns, these switches store information and carry out instructions.\n\nToday, computer chips are everywhere. They are inside phones, laptops, cars, washing machines, and even some toys. A modern smartphone holds several chips that help it take photos, connect to the internet, and run many programs at the same time. In recent years, powerful new chips have also been built to support artificial intelligence, which needs to process huge amounts of data.\n\nMaking chips is difficult and expensive. The factories must be extremely clean, because even a tiny speck of dust can damage the delicate parts. Only a small number of companies in the world can produce the most advanced chips, so these businesses are very important to the global economy.\n\nAs our machines become smarter, the demand for chips keeps growing. This small invention has quietly become one of the most important technologies of modern life.",
        summaryJa: "コンピューターチップは多くの機械の「頭脳」のように働く小さな部品で、半導体とも呼ばれます。爪より小さいのに、中には何百万もの小さな部品が入っています。主に砂に含まれるケイ素から作られ、とても清潔な工場で作られます。電気のスイッチが高速でオンとオフを繰り返し、情報を記録して命令を実行します。チップはスマホや車、洗濯機などあらゆる機械に入っており、近年は人工知能のための高性能なチップも作られています。製造は難しく高価で、最先端のチップを作れる会社は世界に少数しかないため、世界経済にとって重要です。",
        quiz: [
          { q: "What is a computer chip also called?", options: ["A semiconductor", "A battery", "A screen"], answer: 0 },
          { q: "What material are chips mostly made from?", options: ["Gold from the sea", "Silicon, found in sand", "Plastic bottles"], answer: 1 },
          { q: "Why must chip factories be extremely clean?", options: ["Because workers dislike dust", "Because even tiny dust can damage the delicate parts", "Because the law bans windows"], answer: 1 }
        ]
      },
      {
        id: "d1227-3",
        title: "Why Does the New Year Begin at Different Times Around the World?",
        level: "★★★",
        genre: "世界情勢",
        text: "Every year, people around the world welcome the New Year with celebrations. Yet the New Year does not arrive everywhere at the same moment. In fact, it can be the first of January in one country while it is still the evening of the thirty-first in another. The reason is the system of time zones.\n\nThe Earth turns once every twenty-four hours, so different parts of the planet face the sun at different times. To manage this, the world is divided into time zones, each roughly one hour apart. Countries near the International Date Line, such as those in the Pacific Ocean, are among the first to enter the New Year. Hours later, the celebrations move westward across Asia, Europe, Africa, and finally the Americas.\n\nThis means that television viewers can watch midnight fireworks happen in city after city throughout the day. When people in Tokyo are already enjoying the first of January, people in London still have several hours to wait, and those in New York even longer.\n\nTime zones were agreed upon internationally so that trade, travel, and communication could run smoothly across borders. Without them, it would be very confusing to arrange a phone call or a flight between distant countries.\n\nThe New Year is a good reminder that our planet is both connected and diverse. People everywhere share the same hope for a fresh start, even though the clock reaches midnight at a different moment for each of them.",
        summaryJa: "世界中の人が新年を祝いますが、新年が訪れる瞬間は場所によって違います。地球は24時間で一回転し、場所ごとに太陽に向く時間が違うため、世界は約1時間ごとの時間帯（タイムゾーン）に分けられています。日付変更線に近い太平洋の国々が最初に新年を迎え、その後アジア、ヨーロッパ、アフリカ、南北アメリカへと西へ祝いが移っていきます。時間帯は、貿易や旅行、通信を国をまたいで円滑に行うために国際的に決められました。新年は、地球がつながりつつも多様であることを思い出させてくれます。",
        quiz: [
          { q: "Why does the New Year begin at different times around the world?", options: ["Because of different time zones as the Earth turns", "Because some countries have no calendars", "Because the sun stops moving at midnight"], answer: 0 },
          { q: "Which places are among the first to enter the New Year?", options: ["Countries in the Americas", "Countries near the International Date Line in the Pacific", "Countries with no coastline"], answer: 1 },
          { q: "Why were time zones agreed upon internationally?", options: ["To make trade, travel, and communication run smoothly", "To stop people from celebrating", "To make all clocks show the same number"], answer: 0 }
        ]
      },
      {
        id: "d1227-4",
        title: "Omisoka: Japanese New Year's Eve",
        level: "★★☆",
        genre: "日本",
        text: "Omisoka is the Japanese name for the last day of the year, the thirty-first of December. It is one of the most important days in Japan, because people prepare to welcome the New Year, which is the biggest holiday of the year.\n\nOn Omisoka, many families finish cleaning their homes. This custom is called osoji, a big clean-up that removes the dust and troubles of the old year. People want to start the new year with a fresh and tidy house. Some families also decorate their doors with special ornaments made of pine and rope.\n\nIn the evening, it is common to eat toshikoshi soba, long buckwheat noodles. The long shape of the noodles is said to represent a long and healthy life. Because the noodles are easy to cut, they are also believed to help people let go of the hard times of the past year.\n\nLate at night, many temples ring their large bells 108 times. This event is called joya no kane. The 108 rings are said to represent human weaknesses, and the sound is meant to clear them away before the new year begins.\n\nSome people stay awake to watch the first sunrise of the new year on the morning of the first of January. Others visit a shrine or temple soon after midnight. Omisoka is a quiet and thoughtful day, a time to look back on the past year with family and to feel ready for a fresh start.",
        summaryJa: "大晦日は一年の最後の日、12月31日を指す日本語です。日本では一年で最大の祝日であるお正月を迎える準備をする、とても大切な日です。多くの家庭は「大掃除」をして、古い年のほこりや厄を払い、きれいな状態で新年を始めようとします。夜には細長いそば（年越しそば）を食べ、長い形は長寿を、切れやすさは過去の苦労を断ち切ることを表すとされます。深夜には多くの寺が鐘を108回鳴らす「除夜の鐘」を行い、人間の煩悩を払うといわれます。大晦日は家族と一年を振り返り、新しい始まりに備える静かな日です。",
        quiz: [
          { q: "What is Omisoka?", options: ["The last day of the year, December 31", "The first day of spring", "A summer festival"], answer: 0 },
          { q: "Why do people eat toshikoshi soba?", options: ["Because noodles are cheap in winter", "Because the long noodles represent a long, healthy life", "Because soba cannot be eaten at other times"], answer: 1 },
          { q: "What is joya no kane?", options: ["A dance performed at noon", "Ringing temple bells 108 times late at night", "A special New Year food"], answer: 1 }
        ]
      },
      {
        id: "d1227-5",
        title: "How Do Some Animals Change Colour?",
        level: "★★☆",
        genre: "科学・カルチャー",
        text: "Some animals have the amazing ability to change the colour of their skin. The most famous example is the chameleon, a type of lizard. Many people think chameleons change colour only to hide, but that is not the whole story. They also change colour to show their mood and to communicate with other chameleons.\n\nHow is this possible? The skin of these animals contains special cells that hold colour. Inside the cells are tiny structures that can move closer together or further apart. When the structures change position, they reflect light in different ways, and the animal appears to be a different colour. This can happen surprisingly quickly.\n\nColour change is useful for several reasons. It can help an animal stay cool or warm, because darker colours absorb more heat from the sun. It can also help an animal send a message, such as a warning to a rival or a signal to a possible mate.\n\nChameleons are not the only animals with this skill. Octopuses and some squid are experts too. They can match the colour and even the pattern of the rocks and sand around them, which helps them hide from larger animals that might eat them.\n\nScientists study these animals to understand how their skin works. Some hope to use the same ideas to create new materials, such as clothing or screens that can change colour. Nature, it seems, still has many clever tricks to teach us.",
        summaryJa: "一部の動物は皮膚の色を変えることができます。最も有名なのはカメレオンというトカゲの仲間です。多くの人は隠れるためだけに色を変えると思っていますが、気分を示したり仲間と意思を伝え合ったりするためにも色を変えます。皮膚には色を持つ特別な細胞があり、その中の小さな構造が動いて光の反射が変わることで色が変わって見えます。色の変化は体温の調整や、ライバルへの警告・求愛の合図にも役立ちます。タコや一部のイカも周りの岩や砂の色や模様に合わせて隠れるのが得意です。科学者はこの仕組みを研究し、色が変わる服や画面などの新しい素材作りに生かそうとしています。",
        quiz: [
          { q: "Besides hiding, why do chameleons change colour?", options: ["To show mood and communicate", "To become invisible forever", "To grow larger"], answer: 0 },
          { q: "How does the skin change colour?", options: ["Tiny structures in special cells move and reflect light differently", "The animal paints itself", "The skin falls off and grows back"], answer: 0 },
          { q: "Which other animals are experts at changing colour?", options: ["Octopuses and some squid", "Elephants and horses", "Eagles and owls"], answer: 0 }
        ]
      }
    ]
  },
    {
    date: "2026-12-26",
    passages: [
      {
        id: "d1226-1",
        title: "What Is Networking?",
        level: "★★☆",
        genre: "ビジネス",
        text: "When people talk about success at work, they often mention hard work, skill, and good ideas. But there is another, quieter factor that can be just as important: networking. In the world of business, networking means building and keeping up friendly relationships with other people in your field, such as colleagues, people in similar jobs, former classmates, and others you meet along the way.\n\nWhy does this matter so much? The simple answer is that opportunities often come through people. A huge number of jobs, for example, are found not by answering advertisements, but through someone a person already knows. If people in your network know you, trust you, and remember you, they may think of you when an opportunity appears, or introduce you to someone useful.\n\nNetworking is about far more than just finding a job, though. The people in your network can offer advice when you face a problem, share useful knowledge and news from your industry, and support you throughout your career. In return, you do the same for them. Good networking is not selfish; it works best when it is a two-way exchange, where people genuinely help one another.\n\nHow does a person build a network? Simply by meeting people and staying in touch: attending events, being helpful and friendly, keeping in contact, and showing real interest in others.\n\nSo networking is the valuable web of professional relationships a person builds over time. By connecting with others and helping one another, people open doors that hard work alone might never reach.",
        summaryJa: "ネットワーキング（人脈作り）とは何かについて。仕事での成功について話すとき、人はよく努力・技能・良い考えを挙げる。だがもう一つの、より静かな、同じくらい重要でありうる要素がある。ネットワーキングだ。商いの世界で、ネットワーキングとは、同僚・似た仕事の人・昔の同級生・途中で出会う他の人など、自分の分野の他の人と、友好的な関係を築き保つことを意味する。なぜこれがそれほど大切なのか。単純な答えは、好機はしばしば人を通じて来るということだ。例えば膨大な数の仕事が、広告に応じてでなく、人がすでに知る誰かを通じて見つかる。あなたの人脈の人があなたを知り、信頼し、覚えていれば、好機が現れたときあなたを思い出したり、役立つ誰かに紹介したりするかもしれない。だがネットワーキングは単に仕事を見つけること以上のものだ。人脈の人は、問題に直面したとき助言を与え、業界の役立つ知識や知らせを分かち合い、経歴を通じて支えてくれる。見返りに、あなたも同じことを彼らにする。良いネットワーキングは利己的でない。人々が心から互いを助ける双方向の交換のとき、最もうまく働く。どうやって人脈を築くのか。単に人と出会い連絡を保つことで。行事に出て、役立ち友好的で、連絡を保ち、他者に真の関心を示す。ネットワーキングは、人が時をかけて築く職業的関係の価値ある網だ。他者とつながり互いを助けることで、努力だけでは決して届かないかもしれない扉を開く。",
        quiz: [
          { q: "What does networking mean in business?", options: ["Building and keeping up friendly relationships with others in your field", "Working completely alone", "Only using the internet"], answer: 0 },
          { q: "Why does networking matter so much?", options: ["Opportunities, such as jobs, often come through people you know", "People never help each other", "It replaces all hard work"], answer: 0 },
          { q: "When does good networking work best?", options: ["When it is a two-way exchange where people genuinely help one another", "When it is completely selfish", "When you ignore everyone"], answer: 0 }
        ]
      },
      {
        id: "d1226-2",
        title: "How Does a Gas Stove Work?",
        level: "★★☆",
        genre: "テクノロジー",
        text: "In many kitchens around the world, meals are cooked over the steady blue flames of a gas stove. With a turn of a knob and a click, a ring of fire appears, ready to heat a pan in seconds. It seems simple, but a gas stove is a clever and carefully controlled way of using one of our oldest tools: fire.\n\nThe stove works by burning a special gas, which is piped into the home. When you turn the knob, you open a valve that lets this flammable gas flow out through a ring full of small holes, called the burner. On its own, this gas would just escape into the air and do nothing useful, so it needs to be lit.\n\nThat is the job of the clicking sound you hear. Modern gas stoves have a small igniter that makes a tiny electric spark. This spark sets the escaping gas alight, and it bursts into flame. Once lit, the flame keeps burning steadily as long as the gas keeps flowing.\n\nInterestingly, the burner is designed to mix the gas with air before it burns. This careful mixing is what makes the flame burn cleanly and turn that familiar hot blue colour, rather than a smoky yellow.\n\nOne big advantage of a gas stove is control. By turning the knob, you let out more or less gas, making the flame instantly bigger or smaller, which lets a cook adjust the heat very precisely.\n\nSo a gas stove works by safely releasing a gas, mixing it with air, and lighting it with a spark, giving us controllable fire for cooking.",
        summaryJa: "ガスコンロはどう働くのかについて。世界中の多くの台所で、食事はガスコンロの安定した青い炎の上で調理される。つまみを回しカチッという音とともに、火の輪が現れ、数秒で鍋を熱する用意が整う。単純に見えるが、ガスコンロは、私たちの最も古い道具の一つ、火を使う巧妙で入念に制御された方法だ。コンロは、家に配管で送られる特別なガスを燃やして働く。つまみを回すと、弁を開き、この燃えやすいガスが、バーナーと呼ばれる小さな穴でいっぱいの輪を通って流れ出る。それだけでは、このガスはただ空気中へ逃げ、何も役立つことをしないので、火を点ける必要がある。それが、聞こえるカチッという音の仕事だ。現代のガスコンロには、小さな電気の火花を作る小さな点火装置がある。この火花が逃げるガスに火を点け、炎になって燃え上がる。いったん点くと、ガスが流れ続ける限り、炎は安定して燃え続ける。興味深いことに、バーナーは、燃える前にガスを空気と混ぜるよう設計されている。この入念な混合が、炎を煙っぽい黄色でなく、きれいに燃やし、あのなじみの熱い青色にする。ガスコンロの大きな利点の一つは制御だ。つまみを回すことで、より多くか少なくガスを出し、炎を即座に大きくも小さくもし、料理人が熱をとても正確に調整できる。ガスコンロは、ガスを安全に放ち、空気と混ぜ、火花で点けて働き、調理のための制御できる火を与える。",
        quiz: [
          { q: "What does turning the knob on a gas stove do?", options: ["It opens a valve that lets flammable gas flow out through the burner", "It pours water on the pan", "It turns on a light only"], answer: 0 },
          { q: "What is the job of the clicking sound you hear?", options: ["A small igniter makes a spark that lights the escaping gas", "It warns of danger", "It plays music"], answer: 0 },
          { q: "Why does the burner mix the gas with air?", options: ["So the flame burns cleanly and turns a hot blue colour", "To put out the flame", "To make the gas heavier"], answer: 0 }
        ]
      },
      {
        id: "d1226-3",
        title: "How Do Goods Travel Around the World?",
        level: "★★★",
        genre: "世界情勢",
        text: "Look at the objects around you, and many of them will have come from far away, perhaps made on the other side of the planet. Every day, an astonishing amount of goods, from clothes and toys to cars and food, travels across the world to reach us. But how does all this stuff actually move between distant countries, cheaply enough that we can afford it?\n\nThe surprising answer is that most of the world's goods travel by sea, on enormous ships. While aeroplanes are fast, they are expensive and small. Ships are slow, but they can carry a vast amount of goods at a very low cost per item, which makes them perfect for moving the bulk of world trade.\n\nThe real secret, though, is a simple invention: the shipping container. This is a huge, strong metal box, built to a standard size agreed all over the world. Goods are packed into these containers, which are then stacked by the thousand onto giant ships.\n\nBecause every container is the same standard size, it can be handled anywhere in the world in the same way. Special cranes lift the boxes on and off ships quickly, and the same box fits neatly onto a truck or a train for the journey over land. This smooth, standardised system saves enormous amounts of time and money.\n\nThis network of ships, containers, ports, trucks, and trains connects the whole world's economy.\n\nSo goods travel the world mainly in standard metal boxes on great ships, a quiet, clever system that puts products from everywhere into our hands.",
        summaryJa: "品物はどうやって世界中を移動するのかについて。周りの品を見れば、多くは遠くから、おそらく惑星の反対側で作られて来たものだ。毎日、驚くべき量の品が、衣服や玩具から車や食べ物まで、世界中を旅して私たちに届く。だがこのすべてのものは実際、どうやって遠い国々の間を、買える安さで移動するのか。意外な答えは、世界の品の大半が海を、巨大な船で旅するということだ。飛行機は速いが、高く小さい。船は遅いが、一品あたり非常に低い費用で膨大な量の品を運べ、世界の貿易の大半を動かすのに完璧だ。だが本当の秘密は単純な発明だ。輸送コンテナだ。これは巨大で強い金属の箱で、世界中で合意された標準の大きさに作られる。品はこのコンテナに詰められ、それから巨大な船に何千と積み重ねられる。どのコンテナも同じ標準の大きさなので、世界のどこでも同じ仕方で扱える。特別なクレーンが箱を素早く船に積み下ろしし、同じ箱が陸の旅のためトラックや列車にきちんと収まる。この滑らかで標準化された仕組みは、膨大な時間とお金を節約する。この船・コンテナ・港・トラック・列車の網が、世界全体の経済をつなぐ。品が世界を旅するのは主に、大きな船の上の標準の金属の箱でだ。どこからの商品も私たちの手に届ける、静かで巧妙な仕組みだ。",
        quiz: [
          { q: "How do most of the world's goods travel between distant countries?", options: ["By sea, on enormous ships", "By aeroplane only", "On people's backs"], answer: 0 },
          { q: "What is the key invention that makes this system work?", options: ["The shipping container, a standard-sized metal box", "A special kind of fuel", "A new type of road"], answer: 0 },
          { q: "Why is it helpful that every container is the same standard size?", options: ["It can be handled the same way anywhere and fits trucks and trains", "It makes the goods heavier", "It can only be used in one country"], answer: 0 }
        ]
      },
      {
        id: "d1226-4",
        title: "Sumo: Japan's Traditional Sport",
        level: "★★☆",
        genre: "日本",
        text: "Two enormous, powerful men, wearing only a thick belt, face each other inside a small circular ring. They crouch, stare, and then charge, crashing together with surprising speed. In just a few seconds, one of them is pushed out of the ring, and the match is over. This is sumo, the traditional national sport of Japan, which is far more than a simple wrestling match.\n\nThe rules of sumo are beautifully simple. Two wrestlers, called rikishi, meet in a round ring. The goal is to force your opponent either to step out of the ring, or to touch the ground with any part of his body other than the soles of his feet. The first to do so loses. Because of this, most matches are very short, often lasting only seconds, but they are full of power and skill.\n\nSumo is deeply connected to Japanese history and tradition, and it is full of ceremony. Before a match, the wrestlers perform rituals, such as throwing salt into the ring, which is believed to purify it. These customs are taken very seriously and are an important part of the sport.\n\nSumo wrestlers live a strict and disciplined life, training hard and following old traditions, even in how they eat and dress. The most successful wrestlers rise through ranks to become great champions, admired across the country.\n\nSo sumo is much more than two large men pushing each other. It is a living piece of Japanese history, blending raw power, great skill, and ancient, respectful ceremony.",
        summaryJa: "相撲、日本の伝統的なスポーツについて。二人の巨大で力強い男が、厚い帯だけを身につけ、小さな丸い土俵の中で向き合う。かがみ、見つめ、それから突進し、驚く速さでぶつかり合う。ほんの数秒で、一人が土俵の外へ押し出され、取組が終わる。これが相撲、日本の伝統的な国技で、単純なレスリングの試合をはるかに超える。相撲の規則は美しく単純だ。力士と呼ばれる二人の取り手が丸い土俵で向き合う。目的は、相手を土俵の外へ出させるか、足の裏以外の体のどこかで地面に触れさせることだ。先にそうした方が負ける。このため、ほとんどの取組はとても短く、しばしば数秒しか続かないが、力と技に満ちている。相撲は日本の歴史と伝統に深く結びつき、儀式に満ちている。取組の前、力士は儀式を行う。土俵に塩をまくなど、それは土俵を清めると信じられる。この習慣はとても真剣に扱われ、スポーツの重要な部分だ。力士は厳格で規律正しい暮らしを送り、懸命に稽古し、食べ方や装いでさえ古い伝統に従う。最も成功した力士は番付を上がり、国中で称賛される偉大な横綱になる。相撲は二人の大きな男が押し合う以上のものだ。生の力・大きな技・古く敬意に満ちた儀式を融合した、日本の歴史の生きた一片だ。",
        quiz: [
          { q: "How does a wrestler win a sumo match?", options: ["By forcing the opponent out of the ring or to touch the ground (other than the soles of the feet)", "By scoring ten points", "By running the fastest"], answer: 0 },
          { q: "What ritual do wrestlers perform before a match?", options: ["Throwing salt into the ring, believed to purify it", "Singing a long song", "Painting the ring"], answer: 0 },
          { q: "What kind of life do sumo wrestlers live?", options: ["A strict and disciplined life, following old traditions", "A lazy life with no training", "A life with no rules at all"], answer: 0 }
        ]
      },
      {
        id: "d1226-5",
        title: "Why Do Onions Make Us Cry?",
        level: "★★☆",
        genre: "科学・カルチャー",
        text: "Cooking can be a great pleasure, but one task often brings tears to the eyes of even the happiest cook: chopping an onion. Within moments of cutting into one, your eyes begin to sting, water, and overflow with tears, as if you were terribly sad. Yet you feel perfectly fine. So why does this humble vegetable have such a strange power over us?\n\nThe answer is a clever defence that the onion uses to protect itself. An onion is a living thing that grows in the ground, and it does not want to be eaten by animals. Inside its cells, it holds certain special chemicals, kept safely apart so they do no harm. When you cut the onion, you break open these cells, and the chemicals suddenly mix together.\n\nThis mixing creates a new substance, which quickly turns into a gas and floats up into the air, straight towards your face. When this gas reaches your eyes, it mildly irritates them. Your eyes, sensing something unpleasant, react in the way they always do to protect themselves: they produce tears to wash the irritating substance away.\n\nSo the tears are not from sadness at all. They are simply your eyes cleaning themselves, exactly as they would if a speck of dust got in.\n\nThere are tricks to reduce the tears, such as chilling the onion first, which slows the gas, or cutting it under running water.\n\nSo onions make us cry because, when cut, they release a stinging gas, and our eyes kindly wash it away with tears, a surprising little chemical battle in the kitchen.",
        summaryJa: "なぜ玉ねぎは私たちを泣かせるのかについて。料理は大きな喜びでありうるが、一つの作業は、最も幸せな料理人の目にさえしばしば涙をもたらす。玉ねぎを刻むことだ。切り込んで数瞬のうちに、目がちくちくし、潤み、まるでひどく悲しいかのように涙があふれる。だが気分はまったく大丈夫だ。ではなぜこの質素な野菜は、私たちにそんな奇妙な力を持つのか。答えは、玉ねぎが自らを守るのに使う巧妙な防御だ。玉ねぎは地中で育つ生き物で、動物に食べられたくない。その細胞の中に、特定の特別な化学物質を、害をなさないよう安全に離して保つ。玉ねぎを切ると、この細胞を破り開け、化学物質が突然混ざり合う。この混合が新しい物質を作り、素早く気体に変わって空気中へ、まっすぐあなたの顔へ向かって漂い上る。この気体が目に届くと、軽く刺激する。目は不快な何かを感じ、自らを守るためいつもする仕方で反応する。刺激する物質を洗い流すため涙を作る。だから涙はまったく悲しみからではない。単に目が自らを洗っているのだ。塵の粒が入ったときとまさに同じように。涙を減らす工夫がある。まず玉ねぎを冷やして気体を遅らせる、流れる水の下で切る、など。玉ねぎが私たちを泣かせるのは、切られると刺激する気体を放ち、目が親切に涙でそれを洗い流すからだ。台所の意外な小さな化学の戦いだ。",
        quiz: [
          { q: "Why does an onion release a stinging gas when cut?", options: ["Cutting breaks open its cells, mixing chemicals it uses to defend itself", "It is trying to make you happy", "It is already rotten"], answer: 0 },
          { q: "Why do your eyes produce tears when the gas reaches them?", options: ["To wash away the irritating substance, protecting themselves", "Because you are sad", "To change their colour"], answer: 0 },
          { q: "What is one trick to reduce the tears?", options: ["Chilling the onion first, which slows the gas", "Cutting it very fast with closed eyes", "Heating the onion until it burns"], answer: 0 }
        ]
      }
    ]
    },
    {
    date: "2026-12-25",
    passages: [
      {
        id: "d1225-1",
        title: "What Is a Patent?",
        level: "★★☆",
        genre: "ビジネス",
        text: "Imagine that you spend years, and a great deal of money, inventing a clever new machine. Then, the moment you start selling it, a large company simply copies your idea and sells its own version, without having done any of the hard work of inventing. This would feel deeply unfair, and it might stop people from inventing at all. To prevent this problem, we have an important idea called a patent.\n\nA patent is a special legal right, given by a government to an inventor, that protects a new invention. For a certain number of years, a patent gives the inventor the exclusive right to make and sell their invention. This means that during that time, no one else is allowed to copy it without the inventor's permission.\n\nWhy do governments offer patents? The main reason is to encourage invention. Inventing new things is difficult and often expensive. If inventors knew their ideas could be stolen instantly, many would not bother. A patent rewards the inventor by giving them a chance to earn money from their own hard work, which encourages people to keep inventing useful new things.\n\nA patent does not last forever, though. After the set period ends, the protection stops, and others are then free to use the idea. In this way, the invention eventually becomes available for everyone to build upon.\n\nSo a patent is a temporary reward for inventing something new. By protecting inventors for a time, it encourages the creativity and new ideas that help the whole world move forward.",
        summaryJa: "特許とは何かについて。何年も、そして多額のお金をかけて、巧妙な新しい機械を発明すると想像しよう。そして売り始めた途端、大きな会社があなたの考えをただ真似て、発明の大変な仕事を何もせずに自社版を売る。これは深く不公平に感じられ、人々が発明すること自体をやめさせるかもしれない。この問題を防ぐため、特許という重要な考えがある。特許は、政府が発明者に与える特別な法的権利で、新しい発明を守る。一定の年数の間、特許は発明者に、発明を作り売る独占的な権利を与える。つまりその間、発明者の許しなく他の誰もそれを真似ることが許されない。なぜ政府は特許を与えるのか。主な理由は発明を促すためだ。新しいものを発明するのは難しく、しばしば費用がかかる。考えが即座に盗まれうると発明者が知っていれば、多くはわざわざしないだろう。特許は、自分の大変な働きからお金を稼ぐ機会を与えて発明者に報い、人々が役立つ新しいものを発明し続けるよう促す。だが特許は永遠には続かない。定められた期間が終わると、保護は止まり、他の人はそれから自由にその考えを使える。こうして発明はやがて、皆がそれを土台に築けるよう利用可能になる。特許は、新しい何かを発明したことへの一時的な報酬だ。発明者をしばらく守ることで、世界全体を前進させる創造性と新しい考えを促す。",
        quiz: [
          { q: "What is a patent?", options: ["A legal right that protects a new invention for a time", "A tax on inventors", "A tool for building machines"], answer: 0 },
          { q: "Why do governments offer patents?", options: ["To encourage invention by rewarding the inventor", "To stop all new ideas", "To make inventing illegal"], answer: 0 },
          { q: "What happens after a patent's set period ends?", options: ["The protection stops and others are free to use the idea", "The inventor owns it forever", "The invention is destroyed"], answer: 0 }
        ]
      },
      {
        id: "d1225-2",
        title: "How Does an Electric Fan Cool You Down?",
        level: "★★☆",
        genre: "テクノロジー",
        text: "On a hot day, switching on an electric fan brings quick and welcome relief. A cool breeze washes over you, and you feel much more comfortable. We all know that fans cool us down, but here is a surprising fact: a fan does not actually make the air in a room any colder. So how does blowing ordinary, warm air on your skin manage to cool you?\n\nThe answer has to do with your body and with sweat. Even when you are not aware of it, your skin is usually a little damp with sweat, especially when it is hot. Your body produces this sweat on purpose, because when the water in sweat evaporates, turning from a liquid into a gas, it carries heat away from your skin. This natural process is one of the main ways your body keeps itself cool.\n\nHere is where the fan helps. When the air around you is still, a thin layer of warm, damp air tends to sit against your skin, which slows down evaporation. A fan blows this stale layer away and keeps fresh, moving air passing over your skin. This moving air makes your sweat evaporate much faster, and faster evaporation means your body loses heat more quickly. The result is that you feel cooler.\n\nThis is also why a fan feels useless in a very hot, sealed room if you are not sweating much, and why it does not cool an empty room.\n\nSo a fan does not chill the air; it cools you by speeding up the natural evaporation of your own sweat.",
        summaryJa: "扇風機はどうやって涼しくするのかについて。暑い日、扇風機をつけると、素早くありがたい安らぎが来る。涼しいそよ風が体を洗い、ずっと快適に感じる。扇風機が涼しくするのは皆知っているが、意外な事実がある。扇風機は実は部屋の空気を少しも冷たくしない。では普通の暖かい空気を肌に吹きつけることが、どうして涼しくできるのか。答えは、体と汗にまつわる。気づいていなくても、肌はたいてい汗で少し湿っている、とりわけ暑いときは。体はわざとこの汗を出す。汗の水が蒸発し、液体から気体に変わるとき、肌から熱を運び去るからだ。この自然な過程は、体が自らを涼しく保つ主な方法の一つだ。ここで扇風機が助ける。周りの空気が動かないと、暖かく湿った薄い層が肌に当たってとどまりがちで、それが蒸発を遅らせる。扇風機はこの古い層を吹き払い、新鮮で動く空気を肌の上を通し続ける。この動く空気は汗をずっと速く蒸発させ、速い蒸発は体がより速く熱を失うことを意味する。結果として、より涼しく感じる。これはまた、あまり汗をかいていなければ、とても暑く閉め切った部屋で扇風機が役立たずに感じる理由であり、誰もいない部屋を冷やさない理由でもある。扇風機は空気を冷やさない。自分の汗の自然な蒸発を速めて、あなたを涼しくする。",
        quiz: [
          { q: "What surprising fact is true about an electric fan?", options: ["It does not actually make the air in a room any colder", "It freezes the air instantly", "It removes all the air"], answer: 0 },
          { q: "How does sweat help cool your body?", options: ["When the water in sweat evaporates, it carries heat away from your skin", "It makes the skin hotter", "It blocks the air"], answer: 0 },
          { q: "How does a fan help you feel cooler?", options: ["It blows away stale air so sweat evaporates faster, losing heat more quickly", "It lowers the room's temperature", "It adds water to your skin"], answer: 0 }
        ]
      },
      {
        id: "d1225-3",
        title: "How Do Countries Work Together to Forecast the Weather?",
        level: "★★★",
        genre: "世界情勢",
        text: "Every day, people around the world check the weather forecast to decide what to wear, whether to carry an umbrella, or whether it is safe to travel. These forecasts are remarkably useful, and they are the result of a huge, often invisible, example of international cooperation. For here is a simple truth: the weather does not respect borders.\n\nA storm forming over the ocean near one country may, a few days later, bring heavy rain to another country far away. Winds and weather systems travel across the whole planet, crossing from nation to nation. This means that no single country, looking only at its own skies, can accurately predict its own weather. To forecast well, a country needs information about the weather all around the globe.\n\nFor this reason, the countries of the world long ago agreed to work together. Across the planet, thousands of weather stations, along with ships, balloons, and satellites, constantly measure things like temperature, wind, and air pressure. Crucially, the nations of the world agree to share this information freely with one another, through a global cooperative system.\n\nThis shared ocean of data is then fed into powerful computers, which use it to predict how the weather will change. Because the data comes from everywhere, the forecasts can look far beyond any one country's borders.\n\nThis cooperation helps keep people safe, warning them of dangerous storms before they arrive.\n\nSo the weather forecast is a quiet daily miracle of global teamwork, in which nations share what they see in the sky, for the benefit of everyone on Earth.",
        summaryJa: "国々はどうやって協力して天気を予報するのかについて。毎日、世界中の人が天気予報を確認して、何を着るか、傘を持つか、旅しても安全かを決める。この予報は著しく役立ち、巨大で、しばしば見えない国際協力の例の結果だ。単純な真実があるからだ。天気は国境を敬わない。一つの国の近くの海の上で生まれる嵐は、数日後、遠く離れた別の国に大雨をもたらすかもしれない。風や気象系は惑星全体を旅し、国から国へ越える。つまり、自国の空だけを見るどの一国も、自国の天気を正確には予測できない。うまく予報するには、国は地球中の天気の情報が要る。このため、世界の国々は昔、協力することに合意した。惑星中で、何千もの気象観測所が、船・気球・衛星とともに、気温・風・気圧などを絶えず測る。重要なことに、世界の国々はこの情報を、世界的な協力の仕組みを通じて、互いに自由に分かち合うことに合意する。この共有された情報の海は、それから強力な計算機に入れられ、天気がどう変わるか予測するのに使われる。情報がどこからも来るので、予報はどの一国の国境もはるかに越えて見通せる。この協力は、危険な嵐が来る前に警告し、人々を安全に保つ助けになる。天気予報は世界的な協働の静かな日々の奇跡で、国々が空に見るものを、地球上の皆の利益のために分かち合う。",
        quiz: [
          { q: "Why can't a single country accurately predict its own weather alone?", options: ["Weather systems travel across the planet, crossing borders", "The weather never changes", "Each country owns its own sky forever"], answer: 0 },
          { q: "What do countries agree to do with their weather measurements?", options: ["Share the information freely with one another", "Keep it all secret", "Throw it away"], answer: 0 },
          { q: "How does this cooperation help keep people safe?", options: ["It warns them of dangerous storms before they arrive", "It makes storms stronger", "It hides the forecast"], answer: 0 }
        ]
      },
      {
        id: "d1225-4",
        title: "Manga: Japanese Comics",
        level: "★★☆",
        genre: "日本",
        text: "Walk into a bookshop in Japan, and you will likely find whole floors filled with them. Ride a train, and you may see adults and children alike absorbed in reading them. These are manga, the Japanese comics that have become one of the country's most famous and beloved cultural exports, now read and loved all over the world.\n\nSo what exactly is manga? At its simplest, manga means comics or graphic stories told through a series of drawn pictures, usually in black and white, combined with words. But to call manga \"just comics\" would miss how huge and important it is in Japan. There, manga is a major form of storytelling for people of every age.\n\nOne of the most striking things about manga is its incredible range. While comics in some countries are mainly about superheroes, manga covers almost every subject imaginable. There are manga about sports, romance, history, science, cooking, business, and daily life, written for small children, teenagers, and adults alike. Whatever a reader is interested in, there is probably a manga about it.\n\nManga stories often appear first in thick weekly or monthly magazines, a little at a time. The most popular stories are later collected into books, and the very biggest are turned into animated films and series, known as anime.\n\nDrawing manga is a respected and demanding art, and the best artists become famous.\n\nSo manga is far more than simple comics. It is a rich and varied art form, a huge part of Japanese culture, and a way of telling stories that has won fans across the entire world.",
        summaryJa: "漫画、日本のコミックについて。日本の書店に入ると、漫画で満たされた丸ごとの階が見つかりそうだ。電車に乗ると、大人も子どもも同じように読みふけっているのを見るかもしれない。これが漫画、日本のコミックで、国の最も有名で愛される文化の輸出品の一つになり、今や世界中で読まれ愛される。では漫画とは正確には何か。最も単純には、漫画は、たいてい白黒の、一連の描かれた絵を言葉と組み合わせて語るコミックや絵物語を意味する。だが漫画を「単なるコミック」と呼ぶのは、それが日本でどれほど巨大で重要かを見落とす。そこで漫画は、あらゆる年齢の人のための主要な物語の形だ。漫画の最も印象的なことの一つは、その信じがたい幅だ。いくつかの国のコミックが主に超人についてなのに対し、漫画は想像できるほぼすべての主題を扱う。スポーツ・恋愛・歴史・科学・料理・商い・日常についての漫画があり、小さな子ども・十代・大人のために同じく書かれる。読者が何に興味があろうと、おそらくそれについての漫画がある。漫画の物語はしばしば、分厚い週刊や月刊の雑誌に、少しずつ最初に現れる。最も人気の物語は後に本にまとめられ、最大のものはアニメとして知られる動く映画や連作になる。漫画を描くことは敬われる厳しい芸術で、最良の作家は有名になる。漫画は単純なコミックをはるかに超える。豊かで多様な芸術の形、日本文化の巨大な一部、そして世界全体でファンを得た物語の語り方だ。",
        quiz: [
          { q: "What is manga?", options: ["Japanese comics or graphic stories told through drawn pictures and words", "A kind of Japanese food", "A traditional dance"], answer: 0 },
          { q: "What is striking about the range of manga?", options: ["It covers almost every subject, for readers of every age", "It is only about superheroes", "It is only for small children"], answer: 0 },
          { q: "What are the very biggest manga stories often turned into?", options: ["Animated films and series, known as anime", "Cooking pots", "Train tickets"], answer: 0 }
        ]
      },
      {
        id: "d1225-5",
        title: "How Do Our Bones Work?",
        level: "★★☆",
        genre: "科学・カルチャー",
        text: "Inside each of us is a hidden framework that holds our whole body together: the skeleton, made of more than two hundred bones. Bones give our bodies their shape, let us stand upright, and allow us to move. Many people imagine bones as dry, dead sticks, a little like the ones in a museum. But the truth is far more interesting: your bones are alive.\n\nLiving bone is a remarkable material. It needs to be strong enough to support your weight and protect your soft insides, yet light enough to let you move easily and not too heavy to carry. Bone achieves this clever balance by being solid and hard on the outside, but often light and sponge-like, full of tiny spaces, on the inside.\n\nBones do several vital jobs. First, they give the body a strong frame to hold its shape. Second, they protect the soft, important organs inside us: the skull guards the brain, and the ribs form a cage around the heart and lungs. Third, working together with our muscles, bones let us move; muscles pull on the bones to bend and straighten our body.\n\nBecause bone is alive, it can do something amazing: it can repair itself. If a bone breaks, the body slowly grows new bone to join the pieces back together, healing the break over several weeks.\n\nSo our bones are not dead sticks at all. They are a living, growing, self-repairing framework, strong yet light, that supports us, protects us, and lets us move through the world.",
        summaryJa: "骨はどう働くのかについて。私たち一人一人の中に、体全体をまとめる隠れた骨組みがある。二百以上の骨からなる骨格だ。骨は体に形を与え、まっすぐ立たせ、動くことを可能にする。多くの人は骨を、博物館のもののような、乾いた死んだ棒と想像する。だが真実ははるかに面白い。あなたの骨は生きている。生きた骨は注目すべき材料だ。体重を支え、柔らかい内側を守るのに十分強く、しかし楽に動け、運ぶのに重すぎないほど軽くある必要がある。骨はこの巧妙な均衡を、外側は固く硬いが、内側はしばしば軽く、小さな空間でいっぱいの海綿のようであることで達成する。骨はいくつかの不可欠な仕事をする。第一に、体に形を保つ強い枠を与える。第二に、中の柔らかく重要な臓器を守る。頭蓋骨は脳を守り、肋骨は心臓と肺の周りに籠を作る。第三に、筋肉と共に働き、骨は動くことを可能にする。筋肉が骨を引いて体を曲げ伸ばす。骨は生きているので、驚くべきことができる。自らを修復できる。骨が折れると、体はゆっくり新しい骨を育てて破片をまたつなぎ合わせ、数週間かけて折れを治す。骨はまったく死んだ棒ではない。生きて育ち自ら修復する骨組みで、強いが軽く、私たちを支え、守り、世界を動き回らせる。",
        quiz: [
          { q: "What surprising truth does the passage share about bones?", options: ["Your bones are alive, not dry dead sticks", "Bones are made of plastic", "Bones never change at all"], answer: 0 },
          { q: "How does bone manage to be both strong and light?", options: ["It is hard on the outside but often light and sponge-like inside", "It is hollow and empty", "It is made of heavy metal"], answer: 0 },
          { q: "What amazing thing can living bone do if it breaks?", options: ["It can repair itself by growing new bone to join the pieces", "It stays broken forever", "It turns to dust"], answer: 0 }
        ]
      }
    ]
    },
    {
    date: "2026-12-24",
    passages: [
      {
        id: "d1224-1",
        title: "Why Do Businesses Ask for Feedback?",
        level: "★★☆",
        genre: "ビジネス",
        text: "After you buy something online, eat at a restaurant, or use a service, you have probably been asked a question: \"How did we do?\" Companies are constantly asking their customers for feedback, through surveys, review websites, star ratings, and comment forms. But why do businesses spend so much effort collecting the opinions of their customers?\n\nThe main reason is simple but powerful: feedback helps a company improve. A business cannot easily see its own faults from the inside. The customers, however, experience the product or service directly, so they often notice problems and good points that the company has missed. By listening carefully to feedback, a company can learn exactly what it is doing well and what it needs to fix.\n\nFor example, if many customers say that a website is confusing, or that a product breaks too easily, the company has been given valuable information. It can then make changes to solve the problem, leading to happier customers in the future.\n\nFeedback also helps a business in another way. When customers feel that a company truly listens to them, they feel valued and respected. This builds trust and loyalty, and people are more likely to keep buying from a company that cares about their opinion.\n\nOf course, not all feedback is useful, and companies must decide which suggestions to act on.\n\nSo businesses ask for feedback because their customers are a priceless source of honest information. By listening and acting on what they hear, companies can improve their products, win trust, and grow stronger over time.",
        summaryJa: "なぜ企業は感想（フィードバック）を求めるのかについて。オンラインで何かを買い、飲食店で食べ、サービスを使った後、おそらく質問されたことがあるだろう。「いかがでしたか」と。会社は絶えず客に感想を求める。アンケート、評価サイト、星の評価、意見用紙を通じて。だがなぜ企業は、客の意見を集めるのにそれほど労力をかけるのか。主な理由は単純だが強力だ。感想は会社が改善する助けになる。商いは内側から自分の欠点を容易には見られない。だが客は商品やサービスを直に経験するので、会社が見落とした問題や良い点にしばしば気づく。感想を注意深く聞くことで、会社は何をうまくやっていて、何を直す必要があるか正確に学べる。例えば、多くの客がウェブサイトが分かりにくい、または商品が壊れやすすぎると言えば、会社は価値ある情報を与えられたのだ。それから問題を解く変更ができ、将来より幸せな客につながる。感想は別の仕方でも商いを助ける。客が、会社が本当に自分の声を聞くと感じると、大切にされ尊重されていると感じる。これは信頼と愛着を築き、人は自分の意見を気にかける会社から買い続けやすくなる。もちろん、すべての感想が役立つわけではなく、会社はどの提案に従うか決めねばならない。企業が感想を求めるのは、客が正直な情報の値のつけられない源だからだ。聞き、聞いたことに基づいて行動することで、会社は商品を改善し、信頼を得て、時とともにより強くなれる。",
        quiz: [
          { q: "What is the main reason businesses ask for feedback?", options: ["Feedback helps the company improve by showing what to fix", "To waste the customer's time", "To make products worse"], answer: 0 },
          { q: "Why do customers often notice things the company has missed?", options: ["They experience the product or service directly", "They work inside the company", "They never use the product"], answer: 0 },
          { q: "How does listening to feedback build trust?", options: ["Customers feel valued and respected, so they stay loyal", "It makes customers feel ignored", "It drives customers away"], answer: 0 }
        ]
      },
      {
        id: "d1224-2",
        title: "How Does a Remote Control Work?",
        level: "★★☆",
        genre: "テクノロジー",
        text: "From across the room, you point a small handset at your television, press a button, and the channel changes. You never have to get up or connect any wires. This everyday magic is performed by a remote control. But how does pressing a button on a little device in your hand send a command all the way to the television?\n\nThe secret is a kind of invisible light. At the front of most remote controls is a tiny bulb that sends out infrared light. Infrared light is very similar to the ordinary light we see, but its colour is just beyond what human eyes can detect, so to us the bulb seems dark even when it is flashing.\n\nWhen you press a button, the remote does not just send one simple flash. Instead, it sends a quick, special pattern of flashes, almost like a code made of light. Each button has its own unique pattern. The pattern for \"channel up\" is different from the pattern for \"volume down,\" and so on.\n\nAt the front of the television is a small sensor that is designed to detect infrared light. When the flashing light from the remote reaches this sensor, the television reads the pattern, understands which button you pressed, and carries out the command.\n\nBecause infrared light travels in a straight line, a remote usually works best when pointed roughly towards the television, with nothing blocking the way.\n\nSo a remote control works by flashing a secret code of invisible light to a sensor on the television, letting you command your devices from across the room.",
        summaryJa: "リモコンはどう働くのかについて。部屋の向こうから、小さな手持ちの機器をテレビに向け、ボタンを押すと、チャンネルが変わる。立ち上がる必要も線をつなぐ必要もない。この日常の魔法はリモコンが行う。だが手の中の小さな機器のボタンを押すことが、どうやって命令をはるばるテレビまで送るのか。秘密は一種の見えない光だ。ほとんどのリモコンの前面には、赤外線の光を送り出す小さな電球がある。赤外線の光は、私たちが見る普通の光にとてもよく似ているが、その色は人の目が捉えられる範囲のちょうど向こうにあるので、私たちには、点滅していても電球は暗く見える。ボタンを押すと、リモコンは単純な一つの閃光を送るのではない。代わりに、素早い特別な閃光の型を送る。ほとんど光でできた暗号のように。各ボタンに独自の型がある。「チャンネルを上げる」の型は「音量を下げる」の型と異なり、以下同様だ。テレビの前面には、赤外線の光を捉えるよう設計された小さなセンサーがある。リモコンからの点滅する光がこのセンサーに届くと、テレビは型を読み、どのボタンを押したか理解し、命令を実行する。赤外線の光はまっすぐ進むので、リモコンはたいてい、途中を遮るものなくテレビの方へおおよそ向けたときに最もよく働く。リモコンは、見えない光の秘密の暗号をテレビのセンサーに点滅して送り、部屋の向こうから機器を操作させて働く。",
        quiz: [
          { q: "What does a remote control send to the television?", options: ["Invisible infrared light", "A puff of air", "A sound too high to hear"], answer: 0 },
          { q: "How does the remote tell the TV which button you pressed?", options: ["It sends a special pattern of flashes, like a code, unique to each button", "It sends the same flash for every button", "It shouts the command"], answer: 0 },
          { q: "Why does a remote usually work best pointed at the TV?", options: ["Infrared light travels in a straight line and can be blocked", "The light is very heavy", "The TV can only hear from one side"], answer: 0 }
        ]
      },
      {
        id: "d1224-3",
        title: "Why Do So Many People Live in Cities?",
        level: "★★★",
        genre: "世界情勢",
        text: "For most of human history, the majority of people lived in the countryside, in villages and on farms. But over the last century, a huge change has swept across the world. Today, more than half of all the people on Earth live in cities, and that share is still growing. This great movement of people into cities is one of the most important trends of our time. But why are so many people drawn to city life?\n\nThe main reason is opportunity. Cities are where jobs are concentrated. Factories, offices, shops, and services all gather in cities, offering many different ways to earn a living. A person looking for work, or for a better job, often has far more choices in a city than in a small rural village.\n\nCities also offer services and conveniences that are hard to find in the countryside. In a city, you may find large hospitals, universities, theatres, museums, and shops of every kind, often close together. For many people, especially the young, this access to education, healthcare, and culture is very attractive.\n\nHowever, this growth brings serious challenges. As cities become very crowded, problems can appear: expensive housing, heavy traffic, pollution, and the difficulty of providing enough services for everyone. City leaders must work hard to manage these problems.\n\nDespite the challenges, the pull of the city remains strong.\n\nSo people move to cities mainly for jobs, services, and opportunity. Understanding this great shift towards city living is key to understanding the modern world and planning for its future.",
        summaryJa: "なぜこれほど多くの人が都市に住むのかについて。人類の歴史の大半で、大多数の人は田舎、村や農場で暮らした。だがこの一世紀で、巨大な変化が世界を席巻した。今日、地球上のすべての人の半分以上が都市に住み、その割合はなお増えている。この人々の都市への大きな移動は、現代の最も重要な傾向の一つだ。だがなぜこれほど多くの人が都市の暮らしに引き寄せられるのか。主な理由は好機だ。都市は仕事が集まる場所だ。工場・事務所・店・サービスがみな都市に集まり、生計を立てる多くの異なる方法を提供する。仕事を、またはより良い仕事を探す人は、小さな田舎の村より都市にずっと多くの選択肢を持つことが多い。都市は、田舎では見つけにくいサービスや便利さも提供する。都市では、大きな病院・大学・劇場・博物館・あらゆる種類の店が、しばしば近くに見つかる。多くの人、とりわけ若者にとって、教育・医療・文化へのこの近さはとても魅力的だ。だがこの成長は深刻な課題をもたらす。都市がとても混雑すると、問題が現れうる。高い住居、激しい交通、汚染、そして皆に十分なサービスを提供する難しさだ。都市の指導者はこの問題を管理しようと懸命に働かねばならない。課題にもかかわらず、都市の引力は強いままだ。人が都市へ移るのは主に仕事・サービス・好機のためだ。この都市の暮らしへの大きな移行を理解することは、現代世界を理解し、その未来を計画する鍵だ。",
        quiz: [
          { q: "What is the main reason so many people move to cities?", options: ["Opportunity, especially jobs concentrated in cities", "Cities are always quieter", "There is more farmland in cities"], answer: 0 },
          { q: "What services are often easier to find in a city?", options: ["Large hospitals, universities, theatres, and museums", "Only farms", "Nothing at all"], answer: 0 },
          { q: "What is one challenge of fast-growing, crowded cities?", options: ["Expensive housing, heavy traffic, and pollution", "Too few people", "Too much empty space"], answer: 0 }
        ]
      },
      {
        id: "d1224-4",
        title: "Osechi: Japanese New Year Food",
        level: "★★☆",
        genre: "日本",
        text: "In Japan, the New Year is the most important holiday of the whole year, and it comes with a very special kind of food called osechi. Osechi is a beautiful collection of traditional dishes, carefully arranged in special stacked boxes, and eaten during the first few days of January. It is far more than just a festive meal; nearly every part of it carries a meaning.\n\nOne interesting feature of osechi is that it is prepared in advance, before the New Year arrives. Traditionally, this was so that the family, and especially those who cooked, could rest and avoid work during the first days of the year. Many osechi dishes are therefore cooked in ways, such as being sweetened or pickled, that help them last for several days without spoiling.\n\nThe most charming thing about osechi is that each dish is a kind of wish for the year ahead. The foods are chosen because their names, shapes, or colours are linked to good things. For example, black beans may represent health and hard work, while a certain fish roe, full of tiny eggs, represents a wish for many children and a thriving family. Other foods stand for long life, happiness, or wealth.\n\nThe dishes are packed into lovely lacquered boxes, stacked on top of one another, making a colourful and elegant display.\n\nSo osechi is far more than a New Year's meal. It is a beautiful tradition in which every dish carries a hope, allowing a family to quite literally eat their wishes for a happy new year.",
        summaryJa: "おせち、日本の正月料理について。日本で、新年は一年全体で最も重要な祝日で、おせちという特別な料理を伴う。おせちは、伝統的な料理の美しい集まりで、特別な重ねた箱に丁寧に詰められ、一月の最初の数日に食べられる。単なる祝いの食事をはるかに超える。ほぼどの部分も意味を帯びる。おせちの面白い特徴の一つは、新年が来る前に、あらかじめ用意されることだ。伝統的に、これは家族、とりわけ料理する人が、年の最初の数日に休み、仕事を避けられるようにするためだった。だから多くのおせちの料理は、甘くされたり漬けられたりして、腐らず数日もつ仕方で調理される。おせちの最も魅力的なことは、各料理が来る年への一種の願いであることだ。食べ物は、その名・形・色が良いことに結びつくので選ばれる。例えば、黒豆は健康と勤勉を表すかもしれず、小さな卵でいっぱいのある魚卵は、多くの子と栄える家族への願いを表す。他の食べ物は長寿・幸せ・富を表す。料理は美しい漆の箱に詰められ、重ね合わされ、色とりどりで優雅な見栄えを作る。おせちは正月の食事をはるかに超える。どの料理も希望を帯びる美しい伝統で、家族が幸せな新年への願いを、文字通り食べられるようにする。",
        quiz: [
          { q: "What is osechi?", options: ["A collection of traditional dishes eaten during the first days of January", "A hot soup eaten in summer", "A kind of bread"], answer: 0 },
          { q: "Why is osechi prepared in advance?", options: ["So the family can rest and avoid cooking during the first days of the year", "Because it must be eaten frozen", "Because shops are always open"], answer: 0 },
          { q: "What is special about each osechi dish?", options: ["Each one carries a wish, linked to good things by its name, shape, or colour", "They all taste exactly the same", "They have no meaning at all"], answer: 0 }
        ]
      },
      {
        id: "d1224-5",
        title: "Why Do We Hiccup?",
        level: "★★☆",
        genre: "科学・カルチャー",
        text: "You are sitting quietly when, suddenly, it happens: \"Hic!\" Your body makes a strange, sharp sound, completely without your permission, and then does it again, and again. These are hiccups, something everyone has experienced. They are harmless and usually stop by themselves, but they are also quite mysterious. So what exactly is happening in your body when you hiccup?\n\nThe answer involves an important muscle called the diaphragm. The diaphragm is a large, dome-shaped muscle that sits below your lungs, and it does the vital job of helping you breathe. Normally, it moves smoothly: it pulls down to draw air into your lungs, then relaxes to push air out. It usually works quietly and automatically, without you noticing.\n\nA hiccup happens when the diaphragm is suddenly irritated and gives a quick, sharp jerk, instead of its usual smooth movement. This sudden jerk pulls air into your throat very quickly. But at the same moment, a little flap at the top of your throat snaps shut to stop the rushing air. It is this sudden stopping of the air that makes the famous \"hic!\" sound.\n\nWhat causes the diaphragm to jerk like this? Often, it follows eating or drinking too quickly, swallowing air, or a sudden change such as excitement. The exact reason is not always clear.\n\nLuckily, hiccups almost always stop on their own after a short time.\n\nSo a hiccup is simply your breathing muscle giving a sudden jerk, pulling in air that is then snapped shut, making that familiar, surprising little sound.",
        summaryJa: "なぜしゃっくりが出るのかについて。静かに座っていると、突然それが起こる。「ヒック！」。体が、あなたの許しなしに、奇妙で鋭い音を立て、それをまた、また繰り返す。これがしゃっくりで、誰もが経験したものだ。無害でたいていひとりでに止まるが、かなり謎めいてもいる。ではしゃっくりをするとき、体の中で正確に何が起きているのか。答えは、横隔膜という重要な筋肉にまつわる。横隔膜は、肺の下にある大きなドーム形の筋肉で、呼吸を助ける不可欠な仕事をする。普段は滑らかに動く。下へ引いて肺に空気を取り込み、それから緩めて空気を押し出す。たいてい静かに自動的に、気づかれず働く。しゃっくりは、横隔膜が突然刺激され、いつもの滑らかな動きの代わりに、素早く鋭くぴくっと動くときに起こる。この突然のぴくつきが、空気をとても速く喉へ引き込む。だが同じ瞬間、喉の上の小さな弁が、勢いよく流れる空気を止めようとぱっと閉じる。この空気の突然の停止が、あの有名な「ヒック！」の音を立てる。何が横隔膜をこうぴくつかせるのか。しばしば、速く食べたり飲んだりすること、空気を飲み込むこと、興奮のような突然の変化の後に続く。正確な理由は常に明らかではない。幸い、しゃっくりはほぼ必ず短い時間の後ひとりでに止まる。しゃっくりは単に、呼吸の筋肉が突然ぴくっと動き、取り込んだ空気がぱっと止められ、あのなじみの驚くような小さな音を立てることだ。",
        quiz: [
          { q: "Which muscle is involved in hiccups?", options: ["The diaphragm, which helps you breathe", "The heart", "A muscle in the foot"], answer: 0 },
          { q: "What makes the famous 'hic!' sound?", options: ["A flap at the top of the throat snapping shut to stop the rushing air", "The lungs exploding", "The stomach growling"], answer: 0 },
          { q: "What often causes the diaphragm to jerk?", options: ["Eating or drinking too quickly, swallowing air, or sudden excitement", "Sleeping for eight hours", "Sitting very still"], answer: 0 }
        ]
      }
    ]
    },
    {
    date: "2026-12-23",
    passages: [
      {
        id: "d1223-1",
        title: "What Is an Entrepreneur?",
        level: "★★☆",
        genre: "ビジネス",
        text: "Many of the companies we use every day, from small cafés to giant technology firms, began in the same way: with one person who had an idea and the courage to try it. That person is called an entrepreneur. An entrepreneur is someone who starts a new business, taking a risk in the hope of turning an idea into reality.\n\nWhat makes an entrepreneur different from an ordinary worker? Most workers are given a job by a company and are paid a regular wage. An entrepreneur, by contrast, creates the business itself. They spot a need or an opportunity, perhaps a product that does not yet exist, or a better way of doing something, and then they build a company to provide it.\n\nBeing an entrepreneur takes several qualities. It takes creativity, to come up with a good idea. It takes courage, because starting a business is risky: the entrepreneur may invest their own money and time, with no guarantee of success. And it takes determination, because new businesses often face many problems and early failures before they succeed.\n\nThe rewards can be great. A successful entrepreneur can build something they are proud of, be their own boss, create jobs for others, and sometimes earn a lot of money. But many new businesses do fail, so the risk is real.\n\nEntrepreneurs are very important for the world, because they bring new ideas, products, and jobs into the economy.\n\nSo an entrepreneur is a person who turns an idea into a business, bravely taking a risk to create something new.",
        summaryJa: "起業家とは何かについて。私たちが毎日使う多くの会社は、小さな喫茶店から巨大な技術企業まで、同じように始まった。考えと、それを試す勇気を持った一人の人からだ。その人を起業家という。起業家とは、考えを現実に変えることを望んで危険を取り、新しい商いを始める人だ。何が起業家を普通の労働者と違えるのか。ほとんどの労働者は会社から仕事を与えられ、定期的な給料を払われる。対して起業家は、商いそのものを作り出す。必要や好機、おそらくまだ存在しない商品や、何かのより良いやり方を見つけ、それからそれを提供する会社を築く。起業家であることはいくつかの資質を要する。良い考えを思いつく創造性が要る。勇気が要る。商いを始めるのは危険だからだ。起業家は成功の保証なしに自分のお金と時間を投じるかもしれない。そして決意が要る。新しい商いは成功する前に、しばしば多くの問題や早い失敗に直面するからだ。報酬は大きくなりうる。成功した起業家は、誇れる何かを築き、自分の主人になり、他の人に仕事を作り、時には多くのお金を稼げる。だが多くの新しい商いは失敗するので、危険は本物だ。起業家は、新しい考え・商品・仕事を経済にもたらすので、世界にとってとても重要だ。起業家は、考えを商いに変える人で、新しい何かを作るため勇敢に危険を取る。",
        quiz: [
          { q: "What is an entrepreneur?", options: ["Someone who starts a new business, taking a risk to turn an idea into reality", "A worker who is given a job and a regular wage", "A person who never takes any risks"], answer: 0 },
          { q: "What is one quality being an entrepreneur takes?", options: ["Courage, because starting a business is risky", "A dislike of all new ideas", "A promise of guaranteed success"], answer: 0 },
          { q: "Why are entrepreneurs important for the world?", options: ["They bring new ideas, products, and jobs into the economy", "They stop all new businesses", "They remove jobs from the economy"], answer: 0 }
        ]
      },
      {
        id: "d1223-2",
        title: "How Does a Toaster Work?",
        level: "★★☆",
        genre: "テクノロジー",
        text: "Few kitchen machines are as simple and satisfying as the toaster. You drop in a slice of bread, push down the lever, and a short time later, warm, golden toast pops up, ready to eat. But what is happening inside that little metal box to turn soft bread into crisp toast?\n\nThe secret of the toaster is turning electricity into heat. Inside the toaster, you can often see rows of wires that glow bright orange when it is working. These are special heating wires. They are made of a particular metal that does not carry electricity easily. When electricity is forced through this metal, the metal resists it, and this resistance makes the wires become extremely hot, so hot that they glow and give off heat.\n\nThis heat is what toasts the bread. As the bread sits between the glowing wires, the heat slowly dries and cooks its surface, turning it brown and crisp. This browning is what gives toast its lovely colour, smell, and taste.\n\nA toaster also needs to know when to stop. Most toasters have a simple timer. When you push the lever down, it starts the timer and holds the bread in place. After the chosen time, the timer switches off the heat and releases the bread, which pops up with the help of a spring. A dial lets you choose a longer or shorter time, for lighter or darker toast.\n\nSo a toaster works by using electricity to make wires glow hot, gently cooking the bread, then popping it up at just the right moment.",
        summaryJa: "トースターはどう働くのかについて。トースターほど単純で満足のいく台所の機械は少ない。パンを一切れ入れ、取っ手を押し下げると、少し後に、温かく黄金色のトーストが跳び上がり、食べる用意が整う。だが柔らかいパンをカリッとしたトーストに変えるため、あの小さな金属の箱の中では何が起きているのか。トースターの秘密は、電気を熱に変えることだ。トースターの中に、働いているとき明るい橙色に光る線の列がよく見える。これが特別な発熱線だ。電気を容易には通さない特定の金属でできている。電気がこの金属を無理に通されると、金属はそれに抵抗し、この抵抗が線を非常に熱くする。光って熱を放つほど熱く。この熱がパンをトーストする。パンが光る線の間にあると、熱がゆっくりその表面を乾かし焼き、茶色くカリッとさせる。この茶色づきが、トーストに素敵な色・匂い・味を与える。トースターはいつ止めるか知る必要もある。ほとんどのトースターには単純なタイマーがある。取っ手を押し下げると、タイマーが始まり、パンをその場に保つ。選んだ時間の後、タイマーが熱を切り、パンを放し、ばねの助けで跳び上がる。ダイヤルで、より薄いか濃いトーストのため、より長いか短い時間を選べる。トースターは、電気で線を熱く光らせ、パンをやさしく焼き、ちょうど良い瞬間に跳び上げて働く。",
        quiz: [
          { q: "What makes the toaster's heating wires become so hot?", options: ["The metal resists the electricity forced through it, creating heat", "They are filled with hot water", "They are heated by sunlight"], answer: 0 },
          { q: "What toasts the bread?", options: ["The heat given off by the glowing wires", "A hidden flame of gas", "Cold air blown over it"], answer: 0 },
          { q: "How does a toaster know when to stop?", options: ["A timer switches off the heat and releases the bread after the chosen time", "It never stops by itself", "It listens for a sound"], answer: 0 }
        ]
      },
      {
        id: "d1223-3",
        title: "What Is Tourism and Why Does It Matter?",
        level: "★★★",
        genre: "世界情勢",
        text: "Every year, hundreds of millions of people travel away from their homes to visit other places, often in other countries. They go to see famous sights, enjoy beautiful beaches, taste new foods, or simply to relax and explore. This huge global activity of people travelling for pleasure is called tourism, and it is one of the largest and most important activities in the world.\n\nTourism matters for several big reasons. The first is money. When tourists visit a place, they spend money on hotels, restaurants, transport, shops, and attractions. This spending creates many jobs for local people and brings wealth into the area. For some towns, regions, and even whole countries, tourism is one of the most important parts of their economy.\n\nThe second reason is cultural. When people travel to a different country, they meet people whose language, food, and customs are different from their own. This helps people from all over the world understand and appreciate one another. In this way, tourism can build friendship and understanding between cultures.\n\nHowever, tourism also brings challenges. Very large numbers of visitors can crowd popular places, raise prices for local people, and sometimes harm the environment or damage precious old sites. Because of this, many places now try to manage tourism carefully, welcoming visitors while protecting what makes the place special.\n\nSo tourism is the great worldwide movement of people travelling to enjoy other places. It brings money, jobs, and understanding between cultures, as long as it is managed with care for the places and people who host it.",
        summaryJa: "観光とは何か、なぜ大切なのかについて。毎年、何億もの人が家を離れて他の場所、しばしば他の国を訪ねる。有名な名所を見に、美しい浜辺を楽しみに、新しい食べ物を味わいに、あるいは単にくつろぎ探検しに行く。この、人々が楽しみのために旅する巨大な世界的活動を観光といい、世界で最も大きく重要な活動の一つだ。観光はいくつかの大きな理由で大切だ。第一はお金だ。観光客が場所を訪ねると、ホテル・飲食店・交通・店・名所にお金を使う。この支出は地元の人に多くの仕事を作り、その地域に富をもたらす。ある町・地域・国全体にとって、観光は経済の最も重要な部分の一つだ。第二の理由は文化だ。人々が異なる国へ旅すると、言語・食・習慣が自分と異なる人に出会う。これは世界中の人が互いを理解し尊重する助けになる。こうして観光は文化の間に友情と理解を築きうる。だが観光は課題ももたらす。非常に多数の訪問者は人気の場所を混雑させ、地元の人のために値を上げ、時に環境を害したり貴重な古い遺跡を傷つけたりしうる。このため、多くの場所は今、観光を慎重に管理しようとし、訪問者を歓迎しつつ、その場所を特別にするものを守る。観光は、他の場所を楽しみに旅する人々の大きな世界的な動きだ。お金・仕事・文化間の理解をもたらす。迎える場所と人々への心遣いで管理される限りは。",
        quiz: [
          { q: "What is tourism?", options: ["People travelling for pleasure to visit other places", "A kind of factory work", "A way of farming"], answer: 0 },
          { q: "What is one big reason tourism matters?", options: ["Tourists' spending creates jobs and brings wealth into an area", "It stops all travel", "It removes money from towns"], answer: 0 },
          { q: "What is one challenge tourism can bring?", options: ["Crowds, higher prices for locals, and harm to the environment or old sites", "It always makes places emptier", "It has no downsides at all"], answer: 0 }
        ]
      },
      {
        id: "d1223-4",
        title: "Christmas in Japan",
        level: "★★☆",
        genre: "日本",
        text: "In many countries, Christmas on the twenty-fifth of December is the biggest holiday of the year, a religious festival and a time for families to gather at home. In Japan, Christmas is also celebrated and much loved, but it looks quite different, and this difference is fascinating.\n\nFirst, Christmas is not a public holiday in Japan, and most people still go to work or school. For the great majority of Japanese people, it is not a religious occasion at all. Instead, it has become a bright, cheerful, and romantic event. Cities and shops fill with beautiful lights and decorations, called illuminations, which people go out especially to enjoy.\n\nInterestingly, Christmas in Japan is often seen as a time for couples and friends, a little like a romantic evening, rather than mainly a family day. Many couples go out together to see the lights and enjoy a special dinner.\n\nJapan has also developed its own special Christmas food customs. Famously, many families eat fried chicken on Christmas, often ordered in advance from fast-food shops, which become very busy. Another beloved tradition is the Christmas cake, a soft sponge cake covered in white cream and strawberries, which families enjoy together.\n\nThe family gathering that many other countries hold at Christmas happens a week later in Japan, at New Year, which is the truly important family holiday.\n\nSo Christmas in Japan is a wonderful example of how a custom can travel and change. It has become a uniquely Japanese season of lights, treats, and good cheer.",
        summaryJa: "日本のクリスマスについて。多くの国で、十二月二十五日のクリスマスは一年で最大の祝日だ。宗教の祭りであり、家族が家に集まる時だ。日本でもクリスマスは祝われ大いに愛されるが、かなり違って見え、この違いが興味深い。まず、日本でクリスマスは祝日でなく、ほとんどの人はなお仕事や学校に行く。日本人の大多数にとって、まったく宗教の機会ではない。代わりに、明るく陽気でロマンチックな行事になった。都市や店が、イルミネーションと呼ばれる美しい光と飾りで満ち、人々はわざわざそれを楽しみに出かける。興味深いことに、日本のクリスマスはしばしば、主に家族の日というより、恋人や友人のための時、少しロマンチックな夕べのように見られる。多くの恋人が一緒に出かけ、光を見て特別な夕食を楽しむ。日本は独自の特別なクリスマスの食べ物の習慣も発達させた。有名なことに、多くの家族がクリスマスにフライドチキンを食べ、しばしばファストフード店に前もって注文し、店はとても忙しくなる。もう一つの愛される伝統はクリスマスケーキで、白いクリームと苺で覆われた柔らかいスポンジケーキを、家族で一緒に楽しむ。他の多くの国がクリスマスに行う家族の集まりは、日本では一週間後、新年に起こり、それが真に重要な家族の祝日だ。日本のクリスマスは、習慣がどう旅し変わりうるかの素晴らしい例だ。光・ごちそう・上機嫌の、独自に日本的な季節になった。",
        quiz: [
          { q: "How is Christmas different in Japan?", options: ["It is not a public or mainly religious holiday, but a cheerful, romantic event", "It is the most important family and religious day", "It is not celebrated at all"], answer: 0 },
          { q: "What special Christmas foods are popular in Japan?", options: ["Fried chicken and a strawberry-and-cream Christmas cake", "Only plain rice", "Hot soup and nothing else"], answer: 0 },
          { q: "When does the big family gathering happen in Japan?", options: ["A week later, at New Year", "In the middle of summer", "It never happens"], answer: 0 }
        ]
      },
      {
        id: "d1223-5",
        title: "What Causes a Rainbow?",
        level: "★★☆",
        genre: "科学・カルチャー",
        text: "After a rain shower, when the sun comes out again, we are sometimes rewarded with one of nature's most beautiful sights: a rainbow, a great arch of colours stretching across the sky. For thousands of years, people have wondered at rainbows. But what actually causes these bands of colour to appear?\n\nTo understand rainbows, we first need to know a surprising fact about light. Although sunlight looks white or colourless, it is actually made up of all the colours mixed together: red, orange, yellow, green, blue, and violet. Usually these colours are hidden, blended into white light. A rainbow is what we see when they are separated and spread out.\n\nThe thing that separates them is water. A rainbow appears when the sun shines while rain is still falling, or when there are tiny water droplets in the air. When a ray of sunlight enters a raindrop, something clever happens. The light bends as it goes in, bounces off the inside back of the drop, and bends again as it comes out. As the light bends, the different colours bend by slightly different amounts, so they spread apart and separate.\n\nWhen millions of raindrops do this at once, each sending different colours to your eyes, you see the colours spread out in the sky as a rainbow. This is also why a rainbow only appears when the sun is behind you and the rain is in front.\n\nSo a rainbow is simply sunlight, split into all its hidden colours by countless tiny raindrops acting together.",
        summaryJa: "虹は何が原因で起こるのかについて。にわか雨の後、太陽がまた出ると、時に自然の最も美しい光景の一つ、虹が褒美として与えられる。空を横切って伸びる色の大きな弧だ。何千年も、人々は虹を不思議に思ってきた。だが実際、何がこの色の帯を現れさせるのか。虹を理解するには、まず光についての意外な事実を知る必要がある。日光は白く無色に見えるが、実はすべての色が混ざってできている。赤・橙・黄・緑・青・紫だ。普段この色は隠れ、白い光に溶け込んでいる。虹は、それらが分けられ広げられたとき見えるものだ。それらを分けるものは水だ。虹は、雨がまだ降っている間に太陽が照るとき、または空気中に小さな水滴があるとき現れる。日光の光線が雨粒に入ると、巧妙なことが起こる。光は入るとき曲がり、粒の内側の後ろで跳ね返り、出るときまた曲がる。光が曲がるとき、異なる色がわずかに異なる量で曲がるので、離れて分かれる。何百万もの雨粒が一度にこれをし、各々が異なる色をあなたの目に送ると、空に色が広がって虹として見える。これはまた、虹が太陽が後ろにあり雨が前にあるときだけ現れる理由でもある。虹は単に、数えきれぬ小さな雨粒が共に働いて、すべての隠れた色に分けた日光だ。",
        quiz: [
          { q: "What surprising fact about light helps explain rainbows?", options: ["White sunlight is actually made of all the colours mixed together", "Light has no colours at all", "Light is a kind of water"], answer: 0 },
          { q: "What separates the colours to make a rainbow?", options: ["Water droplets, which bend the light as it passes through them", "A painter in the sky", "The wind"], answer: 0 },
          { q: "Why do the colours spread apart inside a raindrop?", options: ["Different colours bend by slightly different amounts", "They are pushed by the rain", "They are the same colour really"], answer: 0 }
        ]
      }
    ]
    },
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
    }
  ] };
