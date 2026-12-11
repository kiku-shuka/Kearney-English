/* デイリー配信リーディング
 * 毎朝の自動ルーチンがこのファイルを丸ごと上書き生成する（直近 7 日分を保持）。
 * days は日付降順。各 day = { date: "YYYY-MM-DD", passages: [readingPassages と同スキーマ + genre] }
 * このファイル以外は手書きデータであり、ルーチンは触らない。
 */
window.KE_DATA = window.KE_DATA || {};

KE_DATA.dailyReading = { days: [
    {
    date: "2026-12-11",
    passages: [
      {
        id: "d1211-1",
        title: "What Is Teamwork?",
        level: "★★☆",
        genre: "ビジネス",
        text: "Think about a football team winning a match, or a group of builders raising a house. In both cases, something is achieved that no single person could manage alone. This is the power of teamwork, and it lies at the heart of almost every successful business.\n\nTeamwork means a group of people working together towards a shared goal. Instead of each person working alone on their own small task, the members of a team combine their efforts, their skills, and their ideas to achieve something bigger. In a company, a project is often far too large or complex for one person, so people must work as a team.\n\nWhy is teamwork so powerful? One reason is that people have different strengths. In a good team, one person may be creative, another may be excellent with numbers, and a third may be a careful organiser. By combining these different skills, the team can do what no individual could.\n\nTeamwork also lightens the load. When a big job is shared among several people, it can be finished faster and more easily. And when one person is tired or stuck, a teammate can step in to help.\n\nBut good teamwork does not happen by magic. It requires clear communication, so that everyone knows what the others are doing, and it requires respect, so that every member feels valued and listened to.\n\nSo teamwork is the art of working well together. By combining their different talents and supporting one another, a team can achieve far more than the same people working alone.",
        summaryJa: "チームワーク（協働）とは何かについて。試合に勝つサッカーチーム、家を建てる職人の集団を考えよう。どちらの場合も、一人では成し遂げられないことが達成される。これがチームワークの力で、ほぼすべての成功する商いの中心にある。チームワークとは、人々の集団が共有の目標へ向かって共に働くことだ。各人が自分の小さな仕事を独りでするのでなく、チームの一員が努力・技能・考えを合わせ、より大きな何かを達成する。会社では、仕事はしばしば一人には大きすぎ複雑すぎるので、人々はチームとして働かねばならない。なぜチームワークはそれほど強力なのか。一つの理由は、人には異なる強みがあることだ。良いチームでは、ある人は創造的、別の人は数字に優れ、三人目は入念な整理役かもしれない。この異なる技能を合わせることで、チームは個人にできないことができる。チームワークは負担も軽くする。大きな仕事が数人で分けられると、より速くより容易に終えられる。そして一人が疲れたり行き詰まったりすると、仲間が助けに入れる。だが良いチームワークは魔法では起こらない。皆が他の人が何をしているか分かるよう、明確な意思疎通が要り、各人が大切にされ聞かれていると感じるよう、敬意が要る。チームワークは共にうまく働く技だ。異なる才能を合わせ互いを支えることで、チームは同じ人々が独りで働くよりはるかに多くを達成できる。",
        quiz: [
          { q: "What does teamwork mean?", options: ["A group of people working together towards a shared goal", "One person doing everything alone", "People competing against each other"], answer: 0 },
          { q: "Why is teamwork so powerful?", options: ["People have different strengths that combine to do more", "Everyone has exactly the same skills", "It makes work slower"], answer: 0 },
          { q: "What does good teamwork require?", options: ["Clear communication and respect among the members", "Keeping secrets from teammates", "Ignoring everyone else"], answer: 0 }
        ]
      },
      {
        id: "d1211-2",
        title: "How Does a Washing Machine Work?",
        level: "★★☆",
        genre: "テクノロジー",
        text: "Before washing machines existed, cleaning clothes was hard, tiring work, done by hand in tubs of water. Today, we simply put our dirty clothes into a machine, press a button, and walk away. A short time later, the clothes come out clean. But what is happening inside that spinning drum to get our clothes clean?\n\nA washing machine does its job in a few clear stages. First, it fills with water and adds the soap, or detergent, that you have put in. Detergent is special because it helps to loosen dirt and grease from the cloth and lets them float away in the water.\n\nNext comes the washing itself. The clothes sit inside a large drum, which turns round and round. As the drum turns, the clothes are lifted up and then tumble back down into the water, over and over. This constant movement, together with the detergent, loosens the dirt and washes it out of the fabric.\n\nAfter washing, the dirty, soapy water is drained away, and fresh, clean water is added to rinse the clothes, removing the last of the soap and dirt.\n\nFinally comes the clever spinning stage. The drum spins extremely fast, and this flings most of the water out of the clothes through tiny holes in the drum, leaving them only slightly damp and ready to dry.\n\nSo a washing machine cleans clothes by combining water, detergent, and movement, then spins them nearly dry, doing in minutes what once took hours of hard work by hand.",
        summaryJa: "洗濯機の仕組みについて。洗濯機が存在する前、衣服を洗うのは大変で疲れる仕事で、水の桶で手で行われた。今日、私たちは汚れた衣服を機械に入れ、ボタンを押し、立ち去るだけだ。少し後、衣服はきれいになって出てくる。だが衣服をきれいにするため、回る槽の中では何が起きているのか。洗濯機は仕事をいくつかの明確な段階で行う。まず、水で満たし、入れた石けん、つまり洗剤を加える。洗剤は特別で、布から汚れや油を緩め、水の中へ浮かせて去らせる助けをする。次に洗濯そのものが来る。衣服は大きな槽の中にあり、ぐるぐる回る。槽が回ると、衣服は持ち上げられ、また水の中へ転がり落ち、繰り返される。この絶えざる動きが、洗剤とともに、汚れを緩め、布地から洗い出す。洗濯の後、汚れた石けん水は排出され、新鮮なきれいな水が加えられて衣服をすすぎ、石けんと汚れの最後を取り除く。最後に巧妙な脱水の段階が来る。槽が非常に速く回り、これが衣服から水の大半を槽の小さな穴を通して振り飛ばし、わずかに湿っただけの乾かす準備ができた状態にする。洗濯機は水・洗剤・動きを合わせて衣服を洗い、それからほぼ乾くまで回し、かつて手で何時間もかかった仕事を数分で行う。",
        quiz: [
          { q: "What does detergent do?", options: ["It loosens dirt and grease and lets them float away in the water", "It makes clothes dirtier", "It dries the clothes"], answer: 0 },
          { q: "How does the drum help wash the clothes?", options: ["It turns so clothes are lifted and tumble back into the water, loosening dirt", "It freezes the water", "It stays completely still"], answer: 0 },
          { q: "What does the fast spinning stage do?", options: ["It flings most of the water out of the clothes through tiny holes", "It adds more soap", "It heats the clothes until dry"], answer: 0 }
        ]
      },
      {
        id: "d1211-3",
        title: "How Do Countries Work Together to Protect Wild Animals?",
        level: "★★★",
        genre: "世界情勢",
        text: "Many of the world's most wonderful animals, such as elephants, tigers, whales, and sea turtles, are in danger. Their numbers have fallen, sometimes sharply, because of hunting, the loss of their natural homes, and other threats. Saving these animals is a huge challenge, and it is one that no single country can solve alone. This is because wild animals and the dangers they face do not respect borders.\n\nConsider a whale that swims across many different oceans, or a bird that flies between continents each year. To protect such an animal, all the countries along its journey must cooperate. If one country protects it but another does not, the animal is still in danger. For this reason, nations have learned that they must work together.\n\nCountries cooperate in several important ways. They make international agreements, promising together to protect certain species and the places they live. Many countries have also agreed to control or ban the trade in products made from endangered animals, such as ivory, which removes the reason for hunting them.\n\nNations also share knowledge and money. Richer countries may help poorer ones to create safe parks, train guards to stop illegal hunting, and study animals to understand how best to help them.\n\nThis cooperation is not always easy, and many species are still at risk. But together, countries have managed to bring some animals back from the edge of disappearing.\n\nSo protecting wild animals is a truly global effort, a reminder that caring for our shared planet is a task for the whole world.",
        summaryJa: "国々はどうやって協力して野生動物を守るのかについて。象・虎・鯨・海亀など、世界の最も素晴らしい動物の多くが危機にある。その数は、狩猟・自然のすみかの喪失・その他の脅威のため、時に急激に減ってきた。この動物を救うのは巨大な課題で、一国だけでは解けないものだ。なぜなら、野生動物とそれが直面する危険は、国境を敬わないからだ。多くの異なる海を泳ぐ鯨、毎年大陸の間を飛ぶ鳥を考えよう。そんな動物を守るには、その旅沿いのすべての国が協力せねばならない。一国が守っても別の国が守らなければ、動物はなお危険だ。このため、国々は共に働かねばならないと学んだ。国々はいくつかの重要な仕方で協力する。国際的な合意を作り、特定の種とその住む場所を共に守ると約束する。多くの国はまた、象牙など絶滅危惧動物から作られる製品の取引を規制または禁止することに合意し、それが狩る理由を取り除く。国々は知識とお金も分かち合う。豊かな国は貧しい国が安全な公園を作り、違法な狩猟を止める監視員を訓練し、どう助けるのが最善か動物を研究するのを助けるかもしれない。この協力は常に容易ではなく、多くの種がなお危機にある。だが共に、国々はいくつかの動物を消失の縁から呼び戻すことができた。野生動物を守ることは真に世界的な取り組みで、共有の惑星を世話することが世界全体の務めだと思い出させる。",
        quiz: [
          { q: "Why can't one country protect migrating animals alone?", options: ["Wild animals and their dangers do not respect borders", "One country owns all the animals", "Animals never move at all"], answer: 0 },
          { q: "What is one way countries cooperate to protect animals?", options: ["Making agreements and banning trade in products like ivory", "Hunting more animals together", "Removing all the parks"], answer: 0 },
          { q: "How do richer countries help poorer ones?", options: ["Helping create parks, train guards, and study animals", "Taking their animals away", "Closing their borders forever"], answer: 0 }
        ]
      },
      {
        id: "d1211-4",
        title: "Bento: The Japanese Boxed Lunch",
        level: "★★☆",
        genre: "日本",
        text: "At lunchtime in Japan, in schools, offices, and on trains, you will see people opening a special box filled with a carefully prepared meal. This is the bento, the Japanese boxed lunch, an everyday tradition that is both practical and surprisingly beautiful.\n\nA bento is a single-portion meal, packed neatly into a box with separate sections or small dividers. A typical bento is admired for its balance. It usually contains rice, a portion of protein such as fish, meat, or egg, and a colourful variety of cooked or pickled vegetables. In one small box, a person has a complete, varied meal.\n\nWhat makes the bento special is the care taken in preparing it. Many people, especially parents making lunches for their children, arrange the food to look attractive, with bright colours and neat shapes. Some even create cute designs, turning rice and vegetables into little animals or faces. A bento made with such care is a quiet way of showing love.\n\nBento are eaten everywhere. Children take them to school, workers take them to the office, and travellers buy a special kind, called ekiben, to enjoy on long train journeys.\n\nThe bento is practical too. It allows people to bring a healthy, home-made meal with them, saving money and controlling what they eat.\n\nSo the bento is far more than a packed lunch. It is a small, portable work of care and balance, bringing a complete and beautiful meal to wherever the day takes you.",
        summaryJa: "弁当、日本の箱入り昼食について。日本の昼食時、学校・会社・電車の中で、丁寧に用意された食事で満たされた特別な箱を開ける人を見るだろう。これが弁当、日本の箱入り昼食で、実用的でありながら驚くほど美しい日常の伝統だ。弁当は一人分の食事で、仕切りや小さな区切りのある箱にきちんと詰められる。典型的な弁当はその均衡で称賛される。たいてい米、魚・肉・卵などのたんぱく質、そして色とりどりの様々な調理または漬けた野菜を含む。一つの小さな箱に、完全で変化に富んだ食事がある。弁当を特別にするのは、用意にかける心遣いだ。多くの人、とりわけ子どものために昼食を作る親は、鮮やかな色ときちんとした形で、食べ物を魅力的に見えるよう並べる。米や野菜を小さな動物や顔に変え、かわいい意匠を作る人さえいる。そんな心遣いで作られた弁当は、静かに愛を示す方法だ。弁当はどこででも食べられる。子どもは学校へ持って行き、働く人は会社へ持って行き、旅行者は長い電車の旅で楽しむ駅弁という特別な種類を買う。弁当は実用的でもある。健康的な手作りの食事を持参でき、お金を節約し、何を食べるか管理できる。弁当は箱入り昼食をはるかに超える。心遣いと均衡の、小さく持ち運べる作品で、一日が連れて行くどこへでも、完全で美しい食事をもたらす。",
        quiz: [
          { q: "What does a typical bento contain?", options: ["Rice, a protein such as fish or egg, and a variety of vegetables", "Only sweets", "Just a drink"], answer: 0 },
          { q: "What makes a bento special?", options: ["The care taken to arrange the food attractively", "That it is always cold and plain", "That it has no vegetables"], answer: 0 },
          { q: "What is 'ekiben'?", options: ["A special kind of bento bought to enjoy on long train journeys", "A type of train ticket", "A cooking pot"], answer: 0 }
        ]
      },
      {
        id: "d1211-5",
        title: "Why Do Birds Migrate?",
        level: "★★☆",
        genre: "科学・カルチャー",
        text: "Twice a year, an astonishing event takes place in the skies above us. Millions upon millions of birds take to the air and travel enormous distances, some flying thousands of kilometres across continents and oceans. This great seasonal journey is called migration. But why do these birds make such a long and dangerous trip, instead of simply staying in one place?\n\nThe main reason birds migrate is to follow their food and the warm weather. Many birds that spend the summer in cooler places, such as northern Europe or North America, face a serious problem when winter comes. The cold arrives, plants stop growing, and the insects and other food they depend on disappear. If they stayed, they would struggle to survive.\n\nSo, as winter approaches, these birds fly south to warmer lands where food is still plentiful. There, they spend the cold months in comfort. Then, when spring returns to their northern homes, they make the long journey back, to enjoy the long summer days and raise their young where food is once again abundant.\n\nHow birds find their way across such huge distances is one of nature's great wonders. Scientists believe they use many clues, including the position of the sun and stars, and even the Earth's invisible magnetic field, to navigate.\n\nMigration is hard and risky, and it takes great strength. But for these birds, the long journey is worth it.\n\nSo birds migrate to chase the seasons, always travelling to where the weather is kind and food is plentiful, in a rhythm as old as the birds themselves.",
        summaryJa: "なぜ鳥は渡りをするのかについて。年に二度、私たちの上空で驚くべき出来事が起こる。何百万もの鳥が空へ舞い上がり、途方もない距離を旅し、一部は大陸と海を越えて何千キロも飛ぶ。この大きな季節の旅を渡りという。だがなぜこの鳥は、単に一か所にとどまる代わりに、そんなに長く危険な旅をするのか。鳥が渡る主な理由は、食べ物と暖かい天気を追うためだ。北ヨーロッパや北アメリカなど涼しい場所で夏を過ごす多くの鳥は、冬が来ると深刻な問題に直面する。寒さが来て、植物は育つのをやめ、頼りにする昆虫やその他の食べ物が消える。とどまれば、生き延びるのに苦労するだろう。だから冬が近づくと、この鳥は、食べ物がまだ豊富な暖かい土地へ南へ飛ぶ。そこで寒い数か月を心地よく過ごす。それから北のすみかに春が戻ると、長い旅をして戻り、長い夏の日を楽しみ、食べ物が再び豊富な場所で雛を育てる。鳥がそんな巨大な距離をどうやって道を見つけるかは、自然の大きな驚異の一つだ。科学者は、太陽や星の位置、さらには地球の見えない磁場さえ含む多くの手がかりを使って進むと考えている。渡りは大変で危険で、大きな力が要る。だがこの鳥にとって、長い旅はその価値がある。鳥は季節を追って渡り、常に天気がやさしく食べ物が豊富な場所へ旅する。鳥そのものと同じくらい古いリズムで。",
        quiz: [
          { q: "What is the main reason birds migrate?", options: ["To follow their food and the warm weather", "To avoid other birds", "Because they dislike flying"], answer: 0 },
          { q: "What problem do summer birds face when winter comes?", options: ["Food such as insects disappears in the cold", "There is too much food", "The days become too long"], answer: 0 },
          { q: "How do scientists think birds find their way?", options: ["Using clues like the sun, stars, and Earth's magnetic field", "By following road signs", "They never know where they are going"], answer: 0 }
        ]
      }
    ]
    },
    {
    date: "2026-12-10",
    passages: [
      {
        id: "d1210-1",
        title: "What Makes a Good Leader?",
        level: "★★☆",
        genre: "ビジネス",
        text: "In every team, club, or company, there is usually someone whose job is to lead: to guide the group and help it reach its goals. But we all know that some leaders are far better than others. Under a good leader, people feel happy and work well; under a poor one, they may feel stressed and lose heart. So what is it that actually makes a good leader?\n\nFirst, a good leader gives clear direction. The team needs to know where they are going and what is expected of them. A good leader explains the goal clearly, so that everyone understands their part and can work together towards the same aim.\n\nSecond, a good leader listens. Rather than simply giving orders, they pay attention to the ideas, worries, and suggestions of their team. People work much harder when they feel that their voice is heard and valued.\n\nThird, a good leader sets a good example. If a leader asks the team to work hard and stay positive, but does the opposite themselves, the team will not respect them. The best leaders show, through their own behaviour, the standards they hope to see.\n\nFinally, a good leader supports and encourages people. They praise good work, help when someone is struggling, and stay calm when problems appear. This builds trust and confidence across the whole team.\n\nBeing a leader is not about being the loudest or the most powerful person. So a good leader is really someone who guides, listens, and supports, helping an entire team become better than it could be alone.",
        summaryJa: "良い指導者とは何かについて。どのチーム、クラブ、会社にも、たいてい導く役目の人がいる。集団を導き、目標に達するのを助ける人だ。だが、ある指導者が他よりはるかに優れていることは皆知っている。良い指導者の下で人は幸せに感じよく働き、劣った指導者の下では緊張し気力を失うかもしれない。では実際、何が良い指導者を作るのか。第一に、良い指導者は明確な方向を与える。チームは、どこへ向かい、何を期待されているか知る必要がある。良い指導者は目標をはっきり説明し、皆が自分の役割を理解し、同じ目的へ共に働けるようにする。第二に、良い指導者は聞く。ただ命令を与えるのでなく、チームの考え・心配・提案に注意を払う。人は自分の声が聞かれ大切にされていると感じると、ずっと懸命に働く。第三に、良い指導者は良い手本を示す。指導者がチームに懸命に働き前向きでいるよう求めながら、自分は逆をすれば、チームは敬わない。最良の指導者は、自らの振る舞いで、見たいと願う基準を示す。最後に、良い指導者は人を支え励ます。良い仕事を称え、誰かが苦労すれば助け、問題が現れても落ち着いている。これはチーム全体に信頼と自信を築く。指導者であることは、最も声が大きい、最も力のある人であることではない。良い指導者は実は、導き、聞き、支える人で、チーム全体が独りでなれる以上に良くなるのを助ける。",
        quiz: [
          { q: "What is one thing a good leader does?", options: ["Gives the team clear direction so everyone understands the goal", "Keeps the goal a secret", "Does all the work alone"], answer: 0 },
          { q: "Why does listening make a leader better?", options: ["People work harder when they feel their voice is heard and valued", "It wastes everyone's time", "It makes the team weaker"], answer: 0 },
          { q: "What does 'setting a good example' mean for a leader?", options: ["Showing the standards they hope to see through their own behaviour", "Telling others to work while they relax", "Being the loudest person"], answer: 0 }
        ]
      },
      {
        id: "d1210-2",
        title: "How Does a Vacuum Cleaner Work?",
        level: "★★☆",
        genre: "テクノロジー",
        text: "Cleaning a dusty floor by hand would be slow and tiring. Luckily, we have a machine that does the hard work for us: the vacuum cleaner. With a gentle hum, it sucks up dust, crumbs, and dirt as if by magic. But how does it actually pull dirt off the floor and trap it inside?\n\nThe secret of a vacuum cleaner is moving air. Inside the machine is a powerful electric fan, called a motor. When you switch the vacuum on, this fan spins very fast, pushing air out of the back of the machine. This creates a space inside with less air than normal, a kind of partial emptiness, or low pressure.\n\nNature does not like this difference. The ordinary air outside, which is at higher pressure, rushes in through the opening at the bottom of the vacuum to fill the space. This creates a strong, fast stream of air flowing into the machine, and it is this rushing air that does the cleaning. As the air streams in, it grabs dust and small bits of dirt and carries them up into the vacuum along with it.\n\nBut the machine must keep the dirt while letting the air escape. So the dusty air is passed through a bag or a special filter. The filter has tiny holes that let air pass through but trap the dust behind, collecting it so it can be thrown away later.\n\nSo a vacuum cleaner works by creating a rush of air that carries dirt along with it, then filtering the dirt out, a clever use of simple moving air.",
        summaryJa: "掃除機の仕組みについて。ほこりっぽい床を手で掃除するのは遅く疲れる。幸い、大変な仕事を代わりにする機械がある。掃除機だ。やさしくうなりながら、まるで魔法のようにほこり・くず・汚れを吸い上げる。だが実際どうやって床から汚れを引き離し、中に閉じ込めるのか。掃除機の秘密は動く空気だ。機械の中には、モーターと呼ばれる強力な電動の扇がある。掃除機を点けると、この扇が非常に速く回り、機械の後ろから空気を押し出す。これが中に、普通より空気の少ない空間、一種の部分的な空っぽ、つまり低い圧力を作る。自然はこの差を好まない。外の普通の空気は、より高い圧力なので、空間を満たそうと掃除機の底の開口から勢いよく入る。これが機械へ流れ込む強く速い空気の流れを作り、この勢いよく流れる空気が掃除をする。空気が流れ込むと、ほこりや小さな汚れの粒をつかみ、一緒に掃除機の中へ運び上げる。だが機械は、空気を逃がしつつ汚れを保たねばならない。そこでほこりっぽい空気は袋か特別なフィルターを通される。フィルターには、空気は通すがほこりは後ろに閉じ込める小さな穴があり、後で捨てられるよう集める。掃除機は、汚れを運ぶ空気の勢いを作り、それから汚れをこし取って働く。単純な動く空気の巧妙な利用だ。",
        quiz: [
          { q: "What is the secret of how a vacuum cleaner works?", options: ["Moving air created by a fast-spinning fan", "A hidden broom inside", "Magnets that pull dirt"], answer: 0 },
          { q: "Why does outside air rush into the vacuum?", options: ["The fan lowers the pressure inside, so higher-pressure air rushes in", "The machine blows air outward at the bottom", "The dirt pushes it in"], answer: 0 },
          { q: "How does the vacuum keep the dirt but let the air escape?", options: ["The air passes through a bag or filter that traps the dust", "It keeps everything, including the air", "It lets the dirt back out"], answer: 0 }
        ]
      },
      {
        id: "d1210-3",
        title: "What Is a Passport?",
        level: "★★★",
        genre: "世界情勢",
        text: "If you want to travel to another country, there is one small book you almost always need to carry: a passport. This official document, usually small enough to fit in your hand, is one of the most important items a traveller can own. But what exactly is a passport, and why do countries require one?\n\nA passport is an official document, given by your own country's government, that proves two important things: who you are, and which country you belong to, that is, your citizenship. Inside, it contains your name, your photograph, your date of birth, and a special number, all confirming your identity.\n\nWhy is this needed? Every country has the right to control who enters and leaves it. When you arrive at the border of a foreign country, the officials there need to know that you are a real, identified person, and that your own country recognises you as its citizen. Your passport provides this proof, which is why it is checked carefully when you cross borders.\n\nA passport is also a kind of request for help. By carrying it, your home country is, in a sense, asking other nations to let you pass safely, and promising to take responsibility for you as its citizen.\n\nSometimes, to enter a country, a passport is not enough, and a traveller also needs special permission called a visa.\n\nSo a passport is far more than a little booklet. It is your trusted key to the world, a document recognised across the globe that proves who you are and allows you to travel between nations.",
        summaryJa: "パスポート（旅券）とは何かについて。別の国へ旅したいなら、ほぼ必ず持ち歩く必要のある小さな冊子が一つある。パスポートだ。この公式の文書は、たいてい手に収まるほど小さく、旅行者が持てる最も重要な品の一つだ。だがパスポートとは正確には何で、なぜ国はそれを求めるのか。パスポートは、自国の政府が与える公式の文書で、二つの重要なことを証明する。あなたが誰か、そしてどの国に属するか、つまり国籍だ。中には、名前・写真・生年月日・特別な番号が含まれ、すべてがあなたの身元を確かめる。なぜこれが要るのか。どの国も、誰が入り出るかを管理する権利を持つ。外国の国境に着くと、そこの職員は、あなたが本当の、身元の確かな人であり、自国があなたを市民と認めていることを知る必要がある。パスポートはこの証明を与え、だから国境を越えるとき慎重に確認される。パスポートは一種の助けの要請でもある。それを持つことで、母国はある意味、他の国々にあなたを安全に通すよう頼み、市民として責任を負うと約束している。時に、国に入るにはパスポートだけでは足りず、旅行者はビザという特別な許可も要る。パスポートは小さな冊子をはるかに超える。世界中で認められ、あなたが誰かを証明し、国々の間を旅せる、世界への信頼された鍵だ。",
        quiz: [
          { q: "What two things does a passport prove?", options: ["Who you are and which country you belong to (your citizenship)", "How rich you are and where you work", "Your favourite food and colour"], answer: 0 },
          { q: "Why do border officials check passports carefully?", options: ["Every country has the right to control who enters and leaves it", "To collect interesting photographs", "To practise reading numbers"], answer: 0 },
          { q: "What extra permission might a traveller also need to enter some countries?", options: ["A visa", "A new name", "A different photograph"], answer: 0 }
        ]
      },
      {
        id: "d1210-4",
        title: "Shinkansen: Japan's Bullet Train",
        level: "★★☆",
        genre: "日本",
        text: "Imagine a train so fast and smooth that it glides across the country at the speed of a small aeroplane, yet arrives so exactly on time that you can set your watch by it. In Japan, such trains are real, and they are famous all over the world. They are called the Shinkansen, often known in English as the bullet train.\n\nThe Shinkansen is a network of high-speed railway lines that connects the major cities of Japan. The first line opened in 1964, and at the time it amazed the world with its speed. Today, these sleek, long-nosed trains race across the country at around 300 kilometres per hour, carrying huge numbers of passengers quickly and comfortably.\n\nWhat makes the Shinkansen so admired? The first reason is speed. A journey that would take many hours by car can be completed in a fraction of the time. The second reason is its incredible reliability. The trains are famous for being almost never late; their average delay is measured in seconds, not minutes.\n\nThe Shinkansen is also remarkably safe and smooth. Thanks to careful design and special tracks, passengers can relax, work, or even enjoy a meal as the scenery flies past the window.\n\nFor many people, the bullet train is a proud symbol of modern Japan, showing how careful engineering can serve people every single day.\n\nSo the Shinkansen is far more than just a fast train. It is a model of speed, safety, and reliability that has inspired high-speed railways all around the world.",
        summaryJa: "新幹線、日本の弾丸列車について。小型飛行機の速さで国を横切って滑りながら、あまりに正確に時間通り着くので時計を合わせられるほどの、速く滑らかな列車を想像しよう。日本では、そんな列車が本物で、世界中で有名だ。新幹線と呼ばれ、英語ではしばしばbullet train（弾丸列車）として知られる。新幹線は、日本の主要都市を結ぶ高速鉄道の路線網だ。最初の路線は1964年に開通し、当時その速さで世界を驚かせた。今日、この滑らかで長い鼻の列車は、時速約300キロで国を駆け、膨大な数の乗客を速く快適に運ぶ。なぜ新幹線はそれほど称賛されるのか。第一の理由は速さだ。車で何時間もかかる旅が、わずかな時間で終えられる。第二の理由は、その信じがたい信頼性だ。列車はほとんど遅れないことで有名で、平均の遅れは分でなく秒で測られる。新幹線は著しく安全で滑らかでもある。入念な設計と特別な線路のおかげで、乗客は景色が窓の外を飛び去る間、くつろぎ、働き、食事さえ楽しめる。多くの人にとって、弾丸列車は現代日本の誇らしい象徴で、入念な工学が毎日人々に役立てることを示す。新幹線はただ速い列車をはるかに超える。速さ・安全・信頼の手本で、世界中の高速鉄道に影響を与えてきた。",
        quiz: [
          { q: "What is the Shinkansen?", options: ["A network of high-speed railway lines connecting Japan's major cities", "A kind of aeroplane", "A type of boat"], answer: 0 },
          { q: "What is the Shinkansen famous for, besides speed?", options: ["Its incredible reliability — it is almost never late", "Being very slow", "Breaking down often"], answer: 0 },
          { q: "How is the average delay of the trains measured?", options: ["In seconds, not minutes", "In hours", "In whole days"], answer: 0 }
        ]
      },
      {
        id: "d1210-5",
        title: "Why Is the Sea Salty?",
        level: "★★☆",
        genre: "科学・カルチャー",
        text: "If you have ever swum in the sea and accidentally swallowed a mouthful of water, you will know at once that the sea is salty. Yet the rain that falls and the rivers that flow into the sea are fresh, not salty at all. So where does all the salt in the ocean come from, and why has it been collecting there for so long?\n\nThe surprising answer begins on land, with rain. When rain falls on rocks and soil, it is not completely pure. As the water flows over and through the ground, it slowly dissolves tiny amounts of minerals and salts from the rocks. You cannot taste these tiny amounts, but they are there.\n\nThis slightly salty water then flows into streams and rivers, which carry it, along with its dissolved minerals, all the way down to the sea. Every river in the world is constantly delivering a small amount of salt to the ocean.\n\nHere is the key. When water in the sea is warmed by the sun, some of it evaporates, rising into the air to form clouds. But when water evaporates, it leaves its salt behind. The water goes, but the salt stays in the sea.\n\nSo, over millions and millions of years, rivers have kept adding salt, while evaporation has kept removing fresh water and leaving the salt behind. Little by little, the salt has built up.\n\nSo the sea is salty because of a slow, endless cycle: rivers bring in salt, the sun takes out fresh water, and the salt is left behind to gather over vast ages.",
        summaryJa: "なぜ海は塩辛いのかについて。海で泳いでうっかり一口水を飲んだことがあれば、海が塩辛いとすぐ分かる。だが降る雨や海へ流れ込む川は真水で、まったく塩辛くない。では海のすべての塩はどこから来て、なぜそれほど長くそこに集まってきたのか。意外な答えは陸で、雨から始まる。雨が岩や土に降るとき、それは完全に純粋ではない。水が地面の上を、また中を流れるうち、岩から少量の鉱物と塩をゆっくり溶かす。この少量は味わえないが、そこにある。このわずかに塩辛い水は、それから小川や川に流れ込み、溶けた鉱物とともに、はるばる海まで運ぶ。世界のどの川も、絶えず少量の塩を海へ届けている。ここが鍵だ。海の水が太陽に温められると、一部が蒸発し、空へ上って雲を作る。だが水が蒸発するとき、塩を後に残す。水は去るが、塩は海に残る。だから何百万年もの間、川は塩を加え続け、蒸発は真水を取り除き塩を残し続けた。少しずつ、塩が積み上がった。海が塩辛いのは、ゆっくりした終わりのない循環のためだ。川が塩を運び入れ、太陽が真水を取り出し、塩が後に残され、果てしない年月をかけて集まる。",
        quiz: [
          { q: "Where does the salt in the sea originally come from?", options: ["Minerals and salts that rain dissolves from rocks and soil on land", "Salt factories under the sea", "Fish that make salt"], answer: 0 },
          { q: "How does the salt reach the sea?", options: ["Rivers carry the dissolved minerals down to the sea", "It falls directly from clouds as salt", "People pour it in"], answer: 0 },
          { q: "Why does the salt stay in the sea when water evaporates?", options: ["When water evaporates, it leaves its salt behind", "The salt evaporates first", "The salt turns into water"], answer: 0 }
        ]
      }
    ]
    },
    {
    date: "2026-12-09",
    passages: [
      {
        id: "d1209-1",
        title: "What Is a Budget?",
        level: "★★☆",
        genre: "ビジネス",
        text: "Imagine you receive some money at the start of the month. You have many things you would like to do with it: pay for food and travel, buy a gift, save a little, and perhaps enjoy a treat. How do you make sure the money lasts and is used wisely? The answer is to make a budget, one of the most useful tools in both business and everyday life.\n\nA budget is simply a plan for your money. It looks at two things: how much money is coming in, called income, and how much is going out, called expenses. By writing these down and comparing them, a budget helps you decide in advance how your money will be used.\n\nMaking a budget is helpful for several reasons. First, it stops you from spending more than you have, which can lead to debt and worry. Second, it helps you plan for the future, by setting aside money for big goals, such as a holiday or a new computer. Third, it shows you clearly where your money is actually going, which can be surprising.\n\nCompanies use budgets too, but on a much larger scale. A business must plan carefully how much it will spend on wages, materials, and rent, and make sure its income will cover these costs.\n\nA good budget is not about never spending; it is about spending with a plan.\n\nSo a budget is a simple but powerful map for your money. By planning where it goes, you stay in control, avoid trouble, and move steadily towards the things you truly want.",
        summaryJa: "予算とは何かについて。月の初めにいくらかお金を受け取ると想像しよう。それでやりたいことは多い。食費や交通費を払い、贈り物を買い、少し貯め、おそらくごほうびも楽しむ。どうやってお金を長持ちさせ、賢く使えるようにするか。答えは予算を立てることで、商いと日常の両方で最も役立つ道具の一つだ。予算とは単に、お金の計画だ。二つのことを見る。入ってくるお金、収入と、出ていくお金、支出だ。これらを書き出して比べることで、予算はお金をどう使うか前もって決める助けになる。予算を立てるのはいくつかの理由で役立つ。第一に、持っている以上に使うのを止め、借金や心配につながるのを防ぐ。第二に、休暇や新しい計算機など大きな目標のためにお金を取り分け、将来に備える助けになる。第三に、お金が実際どこへ行っているかをはっきり示し、それは驚きでありうる。会社も予算を使うが、ずっと大きな規模で。商いは賃金・材料・家賃にいくら使うか慎重に計画し、収入がこの費用を賄うようにせねばならない。よい予算は決して使わないことではなく、計画を持って使うことだ。予算はお金の単純だが強力な地図だ。どこへ行くか計画することで、主導権を保ち、困難を避け、本当に望むものへ着実に進める。",
        quiz: [
          { q: "What is a budget?", options: ["A plan for your money, comparing income and expenses", "A kind of bank building", "A tax on shopping"], answer: 0 },
          { q: "What are the two things a budget looks at?", options: ["Income (money coming in) and expenses (money going out)", "The weather and the time", "Colours and shapes"], answer: 0 },
          { q: "According to the passage, what is a good budget about?", options: ["Spending with a plan, not never spending", "Never spending any money at all", "Spending everything at once"], answer: 0 }
        ]
      },
      {
        id: "d1209-2",
        title: "How Does a Lightbulb Work?",
        level: "★★☆",
        genre: "テクノロジー",
        text: "With the simple flick of a switch, a dark room fills with light. We do it so often that we never stop to think about it. But how does a small glass bulb turn invisible electricity into bright, useful light? The answer depends on the kind of bulb, and the story begins with the older, traditional type.\n\nAn old-fashioned lightbulb works using heat. Inside the glass bulb is a very thin coil of metal wire, called a filament. When you switch on the light, electricity is forced to flow through this thin filament. Because the wire is so thin, the electricity struggles to pass through it, and this struggle makes the filament extremely hot, so hot that it glows brightly, giving off light. It is the same reason that metal glows red when it is heated in a fire.\n\nThere is one problem: making light this way also makes a great deal of heat, which wastes energy. For this reason, these bulbs have largely been replaced by a much better modern invention: the LED.\n\nAn LED, which stands for light-emitting diode, is very different. Instead of heating a wire, it is a special material that produces light directly from electricity, with very little heat. This makes LEDs far more efficient. They use only a small amount of electricity and can last for many years.\n\nSo a lightbulb turns electricity into light, either by heating a wire until it glows, or, in modern bulbs, by cleverly making light directly, saving energy as it brightens our homes.",
        summaryJa: "電球はどう働くのかについて。スイッチをさっと入れるだけで、暗い部屋が光で満ちる。あまりによくするので、考えて立ち止まることがない。だが小さなガラスの球は、どうやって目に見えない電気を明るく役立つ光に変えるのか。答えは電球の種類による。物語は古い伝統的な型から始まる。昔ながらの電球は熱を使って働く。ガラスの球の中には、フィラメントと呼ばれるとても細い金属線のコイルがある。明かりを点けると、電気がこの細いフィラメントを流れるよう強いられる。線がとても細いので、電気は通り抜けるのに苦労し、この苦労がフィラメントを非常に熱くする。明るく光るほど熱く、光を放つ。金属が火で熱せられると赤く光るのと同じ理由だ。一つ問題がある。この方法で光を作ると大量の熱も作り、エネルギーを無駄にする。このため、この電球はずっと優れた現代の発明、LEDにほぼ置き換えられた。LED、発光ダイオードの略は、まったく違う。線を熱する代わりに、電気からほとんど熱なしに直接光を生む特別な材料だ。これはLEDをはるかに効率的にする。わずかな電気しか使わず、何年も持つ。電球は電気を光に変える。線を光るまで熱するか、現代の電球では巧妙に直接光を作り、家を明るくしながらエネルギーを省く。",
        quiz: [
          { q: "How does an old-fashioned lightbulb make light?", options: ["Electricity heats a thin filament until it glows", "It burns oil quietly", "It uses moonlight"], answer: 0 },
          { q: "Why does the thin filament get so hot?", options: ["The electricity struggles to pass through the thin wire", "It is near a fire", "It is filled with hot water"], answer: 0 },
          { q: "Why are LEDs better than old bulbs?", options: ["They make light with very little heat, so they use less energy", "They are much hotter", "They never give any light"], answer: 0 }
        ]
      },
      {
        id: "d1209-3",
        title: "Why Does Each Country Have Its Own Money?",
        level: "★★★",
        genre: "世界情勢",
        text: "If you travel from one country to another, you quickly notice something interesting: the money changes. In Japan, people pay with yen; in the United States, with dollars; across much of Europe, with euros. There are many different kinds of money, called currencies, around the world. But why doesn't everyone just use the same money, and what happens when currencies meet?\n\nEach country usually has its own currency because money is closely tied to a nation's government and economy. A country controls its own currency, which lets it manage its economy in its own way. This independence is important to most nations, which is why separate currencies have remained common.\n\nBut this creates a question: if an American company wants to buy goods from Japan, the Japanese seller wants yen, not dollars. So the money must be exchanged. This is done at a price called the exchange rate, which tells you how much of one currency you get for another.\n\nHere is the interesting part: exchange rates are always changing. Depending on how well a country's economy is doing and how much people want its currency, its value rises and falls against others. One day a dollar might buy a certain number of yen; a month later, a little more or less.\n\nThese rates matter hugely for trade and travel. They affect the price of everything bought and sold between countries.\n\nSo different currencies exist because each nation keeps control of its own money, and exchange rates are the ever-shifting bridges that connect them.",
        summaryJa: "なぜ各国は独自のお金を持つのかについて。ある国から別の国へ旅すると、すぐ面白いことに気づく。お金が変わる。日本では円で払い、アメリカではドルで、ヨーロッパの多くではユーロで払う。世界には通貨と呼ばれる、多くの異なる種類のお金がある。だがなぜ皆が同じお金を使わないのか、通貨が出会うと何が起こるのか。各国がたいてい独自の通貨を持つのは、お金が国の政府や経済と密に結びつくからだ。国は自国の通貨を管理し、それにより自国のやり方で経済を運営できる。この独立は多くの国に重要で、だから別々の通貨が一般的であり続けてきた。だがこれは問いを生む。アメリカの会社が日本から品を買いたいなら、日本の売り手はドルでなく円を望む。だからお金は交換されねばならない。これは為替相場と呼ばれる価格で行われ、一つの通貨で他の通貨がどれだけ得られるかを示す。ここが面白い。為替相場は常に変わっている。国の経済がどれだけ好調か、人々がその通貨をどれだけ望むかによって、その価値は他に対して上下する。ある日は一ドルで一定の円が買え、一か月後には少し多く、または少なく買える。この相場は貿易と旅行にとって非常に重要だ。国々の間で売買されるすべての値段に影響する。異なる通貨があるのは、各国が自国のお金の管理を保つからで、為替相場はそれらをつなぐ、絶えず変わる橋だ。",
        quiz: [
          { q: "Why does each country usually have its own currency?", options: ["Money is closely tied to a nation's government and economy, which it wants to control", "Because other money is illegal everywhere", "To make travel impossible"], answer: 0 },
          { q: "What is the 'exchange rate'?", options: ["The price telling you how much of one currency you get for another", "A kind of tax on food", "The speed of a train"], answer: 0 },
          { q: "What is true about exchange rates?", options: ["They are always changing as economies and demand change", "They never change", "They are the same for every country"], answer: 0 }
        ]
      },
      {
        id: "d1209-4",
        title: "Furoshiki: The Japanese Wrapping Cloth",
        level: "★★☆",
        genre: "日本",
        text: "In Japan, there is a simple object that is clever, beautiful, and kind to the environment, all at the same time. It is just a square piece of cloth, often decorated with lovely patterns, called a furoshiki. For hundreds of years, people have used the furoshiki to wrap and carry all sorts of things, and today it is admired as a wonderfully useful idea.\n\nSo what can you do with a simple square of cloth? The answer is: a surprising amount. By folding and tying it in different ways, a furoshiki can be turned into a wrapping for a gift, a bag to carry books or shopping, a cover for a lunch box, or a way to carry a bottle. The same cloth can be used again and again, in countless different shapes.\n\nThe furoshiki has a long history. Its name comes from its early use around the bath, but over time it became an everyday tool for carrying belongings, long before modern bags and paper wrapping existed.\n\nToday, the furoshiki is enjoying new popularity, and it is easy to see why. In a world worried about waste, a furoshiki is a perfect answer. Instead of using paper and plastic that are thrown away, a person can wrap a gift in a beautiful cloth that becomes part of the present, or carry their shopping in a cloth they use for years.\n\nSo the furoshiki is a beautiful example of simple, clever design. One plain square of cloth, folded with a little skill, becomes endlessly useful.",
        summaryJa: "風呂敷、日本の包み布について。日本には、巧妙で、美しく、環境にやさしい、それをすべて同時に備えた単純な品がある。ただの四角い布で、しばしば美しい模様で飾られ、風呂敷と呼ばれる。何百年もの間、人々は風呂敷であらゆる物を包み運んできた。今日それは、素晴らしく役立つ考えとして称賛される。では単純な四角い布で何ができるのか。答えは、驚くほど多く、だ。異なる仕方で折り結ぶことで、風呂敷は贈り物の包み、本や買い物を運ぶ袋、弁当箱の覆い、瓶を運ぶ方法になる。同じ布が、数えきれぬ異なる形で、何度も使える。風呂敷は長い歴史を持つ。その名は風呂の周りでの初期の使い方から来るが、時とともに、現代の袋や紙の包装がずっと前に存在する前から、持ち物を運ぶ日常の道具になった。今日、風呂敷は新たな人気を楽しんでおり、理由は分かりやすい。無駄を心配する世界で、風呂敷は完璧な答えだ。捨てられる紙やプラスチックを使う代わりに、贈り物の一部になる美しい布で包んだり、何年も使う布で買い物を運んだりできる。風呂敷は単純で巧妙な意匠の美しい例だ。一枚の無地の四角い布が、少しの技で折られ、限りなく役立つものになる。",
        quiz: [
          { q: "What is a furoshiki?", options: ["A square piece of cloth used to wrap and carry things", "A type of Japanese food", "A musical instrument"], answer: 0 },
          { q: "What can a furoshiki be turned into?", options: ["A gift wrapping, a bag, a lunch-box cover, or a bottle carrier", "A pair of shoes", "A window"], answer: 0 },
          { q: "Why is the furoshiki popular again today?", options: ["It can be reused, unlike paper and plastic that are thrown away", "It can only be used once", "It is made of metal"], answer: 0 }
        ]
      },
      {
        id: "d1209-5",
        title: "How Do Bees Make Honey?",
        level: "★★☆",
        genre: "科学・カルチャー",
        text: "Honey is one of nature's sweetest gifts, a golden, sticky treat that we love to eat. But have you ever wondered where it really comes from, and how tiny honeybees manage to make it? The process is a remarkable example of teamwork and natural chemistry.\n\nIt all begins with flowers. Honeybees fly from flower to flower, collecting a sweet liquid called nectar, which the flowers produce. A bee sucks up the nectar and stores it in a special pouch inside its body, a kind of honey stomach. When the bee is full, it flies back to the hive.\n\nBack at the hive, the magic continues. The bee passes the nectar to other worker bees. As they pass it along and work on it, the nectar slowly changes, becoming thicker and richer. The bees then place this liquid into the little six-sided wax cells of the honeycomb.\n\nBut the nectar is still too watery to be honey. So the bees do something clever: they beat their wings fast, fanning the honeycomb with air to dry out the extra water. Slowly, the thin nectar becomes thick, sweet honey. Finally, the bees seal each full cell with a cap of wax, saving the honey as food for the whole colony, especially for winter.\n\nBees make far more honey than they need, which is why people can carefully collect some to enjoy.\n\nSo honey is really flower nectar, gathered and transformed by thousands of busy bees working together. Every spoonful is the product of countless tiny journeys between the flowers and the hive.",
        summaryJa: "ミツバチはどうやって蜂蜜を作るのかについて。蜂蜜は自然の最も甘い贈り物の一つ、私たちが食べるのを好む黄金色の粘つくごちそうだ。だがそれが本当はどこから来て、小さなミツバチがどうやって作るのか、不思議に思ったことはあるだろうか。この過程は、連携と自然の化学の見事な例だ。すべては花から始まる。ミツバチは花から花へ飛び、花が作る蜜という甘い液体を集める。ハチは蜜を吸い上げ、体の中の特別な袋、一種の蜜胃に蓄える。いっぱいになると、ハチは巣へ飛んで戻る。巣に戻ると、魔法が続く。ハチは蜜を他の働きバチに渡す。渡し合い手を加えるうち、蜜はゆっくり変わり、より濃く豊かになる。ハチはそれからこの液体を、蜂の巣の小さな六角形の蝋の房に入れる。だが蜜はまだ蜂蜜になるには水っぽすぎる。そこでハチは巧妙なことをする。翼を速く動かし、蜂の巣に空気を送って余分な水を乾かす。ゆっくり、薄い蜜は濃く甘い蜂蜜になる。最後にハチは満ちた房を一つずつ蝋の蓋で封じ、群れ全体の、とりわけ冬の食料として蜂蜜を蓄える。ハチは必要よりずっと多くの蜂蜜を作り、だから人は一部を注意深く集めて楽しめる。蜂蜜は実は花の蜜で、何千もの忙しいハチが共に働いて集め変えたものだ。ひとさじひとさじが、花と巣の間の数えきれぬ小さな旅の産物だ。",
        quiz: [
          { q: "What do bees collect from flowers to make honey?", options: ["A sweet liquid called nectar", "Small stones", "Leaves"], answer: 0 },
          { q: "Why do the bees beat their wings over the honeycomb?", options: ["To fan it with air and dry out the extra water", "To cool themselves down only", "To scare away other animals"], answer: 0 },
          { q: "Why can people collect some honey?", options: ["Bees make far more honey than they need", "Bees cannot eat honey", "Honey is useless to bees"], answer: 0 }
        ]
      }
    ]
    },
    {
    date: "2026-12-08",
    passages: [
      {
        id: "d1208-1",
        title: "Why Do Companies Have Logos?",
        level: "★★☆",
        genre: "ビジネス",
        text: "Think of your favourite drink, phone, or pair of trainers. The moment you picture it, a small symbol or special way of writing the name probably appears in your mind too. That little mark is called a logo, and almost every company in the world has one. But why do businesses spend so much time and money designing these simple pictures?\n\nA logo is a small, memorable design that stands for a company. It might be a simple picture, a clever shape, or the company's name written in a special style. Its most basic job is to help people instantly recognise the company. In a busy shop full of hundreds of products, a familiar logo lets a customer spot their favourite brand in a second.\n\nBut a good logo does much more than help with recognition. Over time, a logo comes to carry the whole reputation of a company. When customers have good experiences, they begin to connect those warm feelings, such as trust and quality, with the logo itself. Then, just seeing the mark reminds them of those feelings.\n\nA logo also helps a company look professional and consistent. The same mark appears on its products, its shops, its website, and its advertisements, tying everything together into one clear identity.\n\nBecause a logo must do so much, companies design them carefully. A good logo is usually simple, easy to remember, and works well in any size.\n\nSo a logo is far more than a pretty picture. It is the face of a company, and a powerful shortcut to everything the company stands for.",
        summaryJa: "なぜ会社はロゴを持つのかについて。好きな飲み物、電話、運動靴を思い浮かべよう。思い描いた瞬間、小さな記号や名前の特別な書き方も、おそらく心に浮かぶ。その小さな印をロゴといい、世界のほぼすべての会社が持つ。だがなぜ企業は、この単純な絵を設計するのにそれほど時間とお金をかけるのか。ロゴは、会社を表す小さく覚えやすい意匠だ。単純な絵、巧妙な形、あるいは特別な様式で書かれた会社名かもしれない。その最も基本的な仕事は、人々が会社を即座に見分ける助けになることだ。何百もの商品であふれる忙しい店で、見慣れたロゴは客に好きな商標を一瞬で見つけさせる。だがよいロゴは、見分けを助ける以上のことをする。時とともに、ロゴは会社の評判全体を帯びるようになる。客がよい経験をすると、信頼や品質といった温かい気持ちをロゴそのものと結びつけ始める。すると印を見るだけで、その気持ちを思い出す。ロゴは会社が専門的で一貫して見える助けにもなる。同じ印が商品・店・ウェブサイト・広告に現れ、すべてを一つの明快な独自性に結びつける。ロゴはこれほど多くをせねばならないので、会社は慎重に設計する。よいロゴはたいてい単純で、覚えやすく、どんな大きさでもうまく働く。ロゴはきれいな絵をはるかに超える。会社の顔であり、会社が表すすべてへの強力な近道だ。",
        quiz: [
          { q: "What is a logo's most basic job?", options: ["To help people instantly recognise the company", "To make products heavier", "To replace money"], answer: 0 },
          { q: "What does a logo come to carry over time?", options: ["The whole reputation of the company", "The weight of the product", "The price list"], answer: 0 },
          { q: "What is a good logo usually like?", options: ["Simple, easy to remember, and works well in any size", "Very complicated and hard to recall", "Different on every product"], answer: 0 }
        ]
      },
      {
        id: "d1208-2",
        title: "How Does the Internet Work?",
        level: "★★☆",
        genre: "テクノロジー",
        text: "Every day, we send messages, watch videos, and look things up online in an instant. We call this vast system the internet, but what actually is it, and how does a photo or a message travel from one side of the world to the other in seconds?\n\nAt its heart, the internet is simply a gigantic network of computers, all connected together. Think of it like an enormous web of roads linking millions of computers across the entire planet. Thanks to these connections, any computer can, in principle, share information with any other.\n\nBut how does the information travel? Here is the clever part. When you send something, such as a picture, it is not sent as one single lump. Instead, the computer breaks it into many tiny pieces, called packets. Each little packet is labelled with its destination, a bit like writing an address on an envelope. The packets then travel separately across the network, often by different routes, until they all arrive at the other computer. There, they are put back together in the right order to rebuild the original picture.\n\nThis system is clever because if one route is busy or broken, the packets can simply take another path. The information still gets through.\n\nSpecial computers called servers store websites and information, waiting for others to ask for them. When you visit a website, your device is really asking a server to send its pages to you.\n\nSo the internet is a giant, connected network, passing our information around the world in tiny, well-organised pieces.",
        summaryJa: "インターネットはどう働くのかについて。毎日、私たちは即座にメッセージを送り、動画を見、オンラインで物事を調べる。この広大な仕組みをインターネットと呼ぶが、実際それは何で、写真やメッセージはどうやって世界の一方から他方へ数秒で伝わるのか。根本では、インターネットは単に、すべてつながった巨大な計算機の網だ。惑星全体の何百万もの計算機を結ぶ、巨大な道路の網のようなものと考えよう。このつながりのおかげで、どの計算機も原理的に、他のどの計算機とも情報を分かち合える。だが情報はどう伝わるのか。ここが巧妙だ。写真など何かを送るとき、それは一つの塊としては送られない。代わりに計算機は、それをパケットと呼ばれる多くの小さな断片に分ける。各小さなパケットには宛先が記され、封筒に住所を書くのに少し似ている。パケットはそれから網を別々に、しばしば異なる経路で伝わり、すべて相手の計算機に着く。そこで正しい順に組み直され、元の写真が再構築される。この仕組みが巧妙なのは、一つの経路が混んでいたり壊れていたりしても、パケットは別の道を取ればよいからだ。情報はそれでも届く。サーバーと呼ばれる特別な計算機がウェブサイトや情報を蓄え、他から求められるのを待つ。ウェブサイトを訪ねるとき、あなたの装置は実は、サーバーにそのページを送るよう頼んでいる。インターネットは巨大なつながった網で、私たちの情報を小さくよく整理された断片にして世界中へ渡す。",
        quiz: [
          { q: "What is the internet, at its heart?", options: ["A gigantic network of computers all connected together", "A single very large computer", "A kind of television channel"], answer: 0 },
          { q: "How is a picture sent across the internet?", options: ["It is broken into many tiny labelled pieces called packets", "It is sent as one single lump", "It is read aloud"], answer: 0 },
          { q: "Why is the packet system clever?", options: ["If one route is busy or broken, packets can take another path", "It makes information travel slower", "It deletes the information"], answer: 0 }
        ]
      },
      {
        id: "d1208-3",
        title: "How Do Countries Choose Their Leaders?",
        level: "★★★",
        genre: "世界情勢",
        text: "Every country needs leaders to make important decisions, such as how to spend the nation's money or what laws to create. But how are these powerful leaders chosen? Around the world, there are different answers, but in a great many countries, the leaders are chosen by the people themselves, through a process called an election.\n\nThe basic idea of an election is beautifully simple. Instead of one person or family simply taking power, the citizens of the country are given the right to vote. People who want to lead explain their ideas and plans, and then, on election day, ordinary citizens go to vote for the person or group they think is best. The candidate who receives the most support wins and is given the job of leading, usually for a fixed number of years.\n\nThis system has a powerful advantage. Because leaders must win the people's votes, they have to listen to what ordinary citizens want and need. And because elections are held again after a few years, if people are unhappy, they can peacefully choose someone new, without any fighting.\n\nFair elections depend on a few important things: that every adult may vote, that votes are counted honestly, and that people are free to discuss their choices openly.\n\nNot every country chooses its leaders this way, and no system is perfect. But for many nations, voting is a treasured right.\n\nSo an election is how the people of a country, together, choose who will lead them, giving ordinary citizens a real voice in their own future.",
        summaryJa: "国々はどうやって指導者を選ぶのかについて。どの国も、国のお金をどう使うか、どんな法律を作るかなど、重要な決定をする指導者が要る。だがこの強力な指導者はどう選ばれるのか。世界には異なる答えがあるが、とても多くの国で、指導者は人々自身によって、選挙と呼ばれる過程を通じて選ばれる。選挙の基本の考えは美しく単純だ。一人の人や一家がただ権力を取るのでなく、国の市民が投票する権利を与えられる。導きたい人は自分の考えや計画を説明し、それから投票日に、普通の市民が最善と思う人や集団に投票しに行く。最も多くの支持を得た候補者が勝ち、たいてい決まった年数、導く仕事を与えられる。この仕組みには強力な利点がある。指導者は人々の票を勝ち取らねばならないので、普通の市民が何を望み必要とするか聞かねばならない。そして選挙は数年後にまた開かれるので、人々が不満なら、争いなく平和に新しい人を選べる。公正な選挙はいくつかの大切なことに頼る。すべての大人が投票できること、票が正直に数えられること、人々が自分の選択を公然と論じられることだ。どの国もこうやって指導者を選ぶわけではなく、完全な仕組みはない。だが多くの国にとって、投票は大切にされる権利だ。選挙は、国の人々が共に、誰が導くかを選ぶ方法で、普通の市民に自らの未来への本当の声を与える。",
        quiz: [
          { q: "In an election, who chooses the leaders?", options: ["The citizens of the country, by voting", "Only one family", "The leaders themselves alone"], answer: 0 },
          { q: "What is one powerful advantage of elections?", options: ["Leaders must listen to what ordinary citizens want and need", "Leaders can ignore everyone", "No one ever has to vote"], answer: 0 },
          { q: "What do fair elections depend on?", options: ["Every adult voting, honest counting, and free discussion of choices", "Keeping the votes secret from the counters", "Letting only leaders vote"], answer: 0 }
        ]
      },
      {
        id: "d1208-4",
        title: "Onsen: The Japanese Hot Spring",
        level: "★★☆",
        genre: "日本",
        text: "Japan is a land of mountains and volcanoes. Deep underground, heat from the Earth warms water until, in many places, it rises naturally to the surface as a hot spring. For hundreds of years, the Japanese people have turned these natural hot springs into one of their most beloved pleasures: the onsen.\n\nAn onsen is a bath filled with natural hot-spring water. Because the water is heated by the Earth itself, it is often rich in minerals, which many people believe are good for the skin and health. Soaking in an onsen, especially outdoors with a beautiful view of mountains or snow, is deeply relaxing, and it is a favourite way to escape the cold of winter.\n\nVisiting an onsen comes with some simple but important customs. The most important rule is that you must wash your body thoroughly before entering the bath. The onsen water is for soaking and relaxing in, so everyone enters already clean. People bathe without clothes, and the baths are usually separated for men and women.\n\nOnsen are found all over Japan, from simple local baths to famous resort towns where people travel to stay in a traditional inn and enjoy the waters. For many Japanese people, a trip to an onsen with family or friends is a cherished treat.\n\nSo an onsen is much more than a hot bath. It is a gift from the volcanic earth, a place to relax the body, calm the mind, and enjoy the quiet beauty of nature.",
        summaryJa: "温泉、日本の湯について。日本は山と火山の国だ。地下深く、地球の熱が水を温め、多くの場所でそれが自然に地表へ湧き出し温泉となる。何百年もの間、日本の人々はこの自然の温泉を、最も愛する楽しみの一つ、温泉にしてきた。温泉とは、自然の湧き水で満たされた湯だ。水は地球自体に温められるので、しばしば鉱物に富み、多くの人が肌や健康に良いと信じる。温泉に浸かること、とりわけ山や雪の美しい眺めのある屋外で浸かることは深くくつろげ、冬の寒さから逃れる好まれる方法だ。温泉を訪ねるには、単純だが大切な作法がある。最も大切な決まりは、湯に入る前に体をよく洗わねばならないことだ。温泉の湯は浸かってくつろぐためのものなので、皆すでに清潔になって入る。人は衣服を着けずに入浴し、湯はたいてい男女で分けられる。温泉は日本中にあり、素朴な地元の湯から、人々が伝統的な宿に泊まり湯を楽しみに旅する有名な温泉地まで様々だ。多くの日本人にとって、家族や友人との温泉への旅は大切にされるごほうびだ。温泉は熱い湯をはるかに超える。火山の大地からの贈り物であり、体をくつろげ、心を静め、自然の静かな美しさを楽しむ場だ。",
        quiz: [
          { q: "What is an onsen?", options: ["A bath filled with natural hot-spring water heated by the Earth", "A cold swimming pool", "A kind of restaurant"], answer: 0 },
          { q: "What is the most important custom before entering an onsen?", options: ["You must wash your body thoroughly first", "You must wear many clothes", "You must eat a big meal"], answer: 0 },
          { q: "Why do many people believe onsen water is good for them?", options: ["It is often rich in minerals from the Earth", "It is full of sugar", "It is always very cold"], answer: 0 }
        ]
      },
      {
        id: "d1208-5",
        title: "How Does the Heart Work?",
        level: "★★☆",
        genre: "科学・カルチャー",
        text: "Place your hand on the left side of your chest, and you will feel it: a steady, rhythmic beat that never stops, day or night. That is your heart, one of the hardest-working parts of your entire body. About the size of your fist, the heart beats around 100,000 times every single day. But what exactly is it doing, and why does it never rest?\n\nThe heart is a powerful muscle, and its job is to act as a pump. The body is filled with blood, which travels everywhere through a vast network of tubes called blood vessels. This blood carries vital supplies, especially oxygen and food, to every single part of the body. To keep this blood moving, something must push it along, and that is the heart's task.\n\nWith each beat, the heart squeezes tightly, pushing blood out and sending it rushing through the vessels to the whole body. Then it relaxes for a moment, filling up with blood again, ready for the next push. This squeeze and relax, over and over, is what we feel as a heartbeat.\n\nThe blood follows a clever path. It carries fresh oxygen from the lungs out to the body, and then returns, now carrying waste, to be cleaned and refilled with oxygen before starting again.\n\nWhen you run or exercise, your muscles need more oxygen, so your heart beats faster to deliver it.\n\nSo your heart is a tireless pump, quietly pushing life-giving blood around your body every second of your life.",
        summaryJa: "心臓はどう働くのかについて。胸の左側に手を当てると、感じるだろう。昼も夜も決して止まらない、一定でリズミカルな鼓動を。それがあなたの心臓で、体全体で最もよく働く部分の一つだ。握りこぶしほどの大きさで、心臓は毎日およそ十万回打つ。だが正確には何をしていて、なぜ決して休まないのか。心臓は強力な筋肉で、その仕事はポンプとして働くことだ。体は血液で満たされ、血液は血管と呼ばれる広大な管の網を通じてどこへでも巡る。この血液は、とりわけ酸素と栄養という不可欠な供給物を、体のあらゆる部分へ運ぶ。この血液を動かし続けるには、何かがそれを押し進めねばならず、それが心臓の務めだ。一拍ごとに、心臓はぎゅっと縮み、血液を押し出し、血管を通して体全体へ勢いよく送る。それから一瞬ゆるみ、再び血液で満ち、次の押し出しに備える。この縮みとゆるみの繰り返しが、鼓動として感じるものだ。血液は巧妙な道をたどる。肺から新鮮な酸素を体へ運び、それから今度は老廃物を運んで戻り、清められ酸素を満たし直してまた始める。走ったり運動したりすると、筋肉はより多くの酸素を要るので、心臓はそれを届けようと速く打つ。心臓は疲れ知らずのポンプで、命の源の血液を、人生の毎秒、静かに体中へ押し送っている。",
        quiz: [
          { q: "What is the heart's main job?", options: ["To act as a pump that pushes blood around the body", "To store food", "To make sounds for fun"], answer: 0 },
          { q: "What does the blood carry to every part of the body?", options: ["Vital supplies, especially oxygen and food", "Only water", "Light"], answer: 0 },
          { q: "Why does your heart beat faster when you exercise?", options: ["Your muscles need more oxygen, so it works harder to deliver it", "It is trying to rest", "Exercise has no effect on the heart"], answer: 0 }
        ]
      }
    ]
    },
    {
    date: "2026-12-07",
    passages: [
      {
        id: "d1207-1",
        title: "Why Do Prices Change?",
        level: "★★☆",
        genre: "ビジネス",
        text: "Have you ever noticed that the price of something can change from week to week? Strawberries might be cheap in summer but expensive in winter. A hotel room may cost far more during a holiday than on an ordinary weekday. Prices are always moving up and down. But what decides a price, and why does it change? The answer lies in two powerful forces: supply and demand.\n\nDemand means how much people want something and are willing to buy. Supply means how much of that thing is available to sell. The balance between these two forces is what shapes a price.\n\nThink about what happens when demand is high but supply is low. Imagine a popular toy at holiday time: everyone wants it, but the shops have only a few. Because so many buyers are chasing so few toys, sellers can charge a high price, and people will still pay. The price goes up.\n\nNow imagine the opposite. If a farmer grows a huge crop of tomatoes, the shops are suddenly full of them. There are far more tomatoes than people want to buy. To sell them all before they spoil, sellers must lower the price. The price goes down.\n\nThis is why strawberries are cheaper in summer: in season, the supply is large. In winter, they are rare, so they cost more.\n\nSo prices change because they are always balancing how much people want something against how much of it exists. It is a quiet dance between supply and demand.",
        summaryJa: "なぜ値段は変わるのかについて。あるものの値段が週ごとに変わると気づいたことはないだろうか。苺は夏には安いが冬には高いかもしれない。ホテルの部屋は、普通の平日より休暇中にずっと高くつくかもしれない。値段は常に上下に動いている。だが何が値段を決め、なぜ変わるのか。答えは二つの強力な力、供給と需要にある。需要とは、人々がどれだけそれを欲しがり、買う気があるかを意味する。供給とは、そのものがどれだけ売りに出ているかを意味する。この二つの力の釣り合いが値段を形づくる。需要が高く供給が低いとき何が起こるか考えよう。休暇時の人気の玩具を想像しよう。皆が欲しがるが、店には少ししかない。とても多くの買い手がとても少ない玩具を追うので、売り手は高い値をつけられ、人々はそれでも払う。値段は上がる。では逆を想像しよう。農家がトマトを大量に育てると、店は急にそれでいっぱいになる。人々が買いたいよりずっと多くのトマトがある。腐る前に売り切るため、売り手は値を下げねばならない。値段は下がる。だから苺は夏に安い。旬には供給が多い。冬には稀なので高くつく。値段が変わるのは、人々がどれだけ欲しがるかと、どれだけ存在するかを、常に釣り合わせているからだ。供給と需要の静かな踊りだ。",
        quiz: [
          { q: "What two forces mainly decide a price?", options: ["Supply and demand", "Colour and size", "Day and night"], answer: 0 },
          { q: "What happens to the price when demand is high but supply is low?", options: ["The price goes up", "The price goes down", "The price disappears"], answer: 0 },
          { q: "Why are strawberries usually cheaper in summer?", options: ["In season, the supply is large", "People stop wanting them", "They are harder to grow in summer"], answer: 0 }
        ]
      },
      {
        id: "d1207-2",
        title: "How Does a Microphone Work?",
        level: "★★☆",
        genre: "テクノロジー",
        text: "When you sing into a phone, speak on a video call, or hear a singer's voice fill a huge concert hall, a small but clever device is doing the work: the microphone. Its job is to capture a sound and turn it into an electrical signal that machines can record, send, or make louder. But how can a device catch something as invisible as sound?\n\nTo understand this, we first need to know what sound really is. When you speak, your voice makes the air vibrate, creating tiny, fast waves that travel through the air. These waves are sound. When they reach your ear, they make your eardrum vibrate, and that is how you hear.\n\nA microphone works in a surprisingly similar way to your ear. Inside the microphone is a very thin, light piece of material called a diaphragm, a little like an artificial eardrum. When sound waves hit the diaphragm, they make it vibrate back and forth, exactly copying the pattern of the sound.\n\nHere is the clever part. The microphone is built so that these tiny vibrations of the diaphragm are turned into a matching electrical signal. A strong, loud sound makes a strong signal; a soft sound makes a weak one. In this way, the shape of the sound is copied into electricity.\n\nThis electrical signal can then be recorded, sent down a wire, or made much louder through a speaker.\n\nSo a microphone is really an artificial ear. It listens to the vibrations of the air and translates them faithfully into the language of electricity.",
        summaryJa: "マイクの仕組みについて。電話に歌い、ビデオ通話で話し、あるいは歌手の声が巨大な演奏会場を満たすのを聞くとき、小さいが巧妙な装置が働いている。マイクだ。その仕事は、音を捉え、機械が記録し、送り、大きくできる電気信号に変えることだ。だが音のように目に見えないものを、装置はどう捉えられるのか。これを理解するには、まず音とは本当は何かを知る必要がある。話すとき、声は空気を振動させ、空気を伝わる小さく速い波を作る。この波が音だ。耳に届くと鼓膜を振動させ、そうしてあなたは聞く。マイクは、驚くほど耳に似た仕方で働く。マイクの中には、振動板と呼ばれる、とても薄く軽い材料の片があり、人工の鼓膜のようなものだ。音の波が振動板に当たると、前後に振動させ、音の型をそのまま写し取る。ここが巧妙だ。マイクは、この振動板の小さな振動が、対応する電気信号に変わるよう作られている。強く大きな音は強い信号を、柔らかい音は弱い信号を作る。こうして音の形が電気に写される。この電気信号は、記録したり、線を通して送ったり、スピーカーを通してずっと大きくしたりできる。マイクは実は人工の耳だ。空気の振動を聞き、それを忠実に電気の言葉へ翻訳する。",
        quiz: [
          { q: "What is a microphone's job?", options: ["To capture a sound and turn it into an electrical signal", "To make light brighter", "To cool down a room"], answer: 0 },
          { q: "What is sound, according to the passage?", options: ["Tiny, fast waves that make the air vibrate", "A kind of light", "A type of liquid"], answer: 0 },
          { q: "What does the diaphragm inside a microphone do?", options: ["It vibrates when sound hits it, copying the pattern of the sound", "It stores electricity forever", "It produces its own music"], answer: 0 }
        ]
      },
      {
        id: "d1207-3",
        title: "What Is Foreign Aid?",
        level: "★★★",
        genre: "世界情勢",
        text: "Our world is a place of great differences. Some countries are wealthy, with good hospitals, schools, and roads, while others are much poorer and struggle to provide even the basics for their people. Sometimes, a country is suddenly hit by a disaster, such as an earthquake or a drought, that it cannot handle alone. In these situations, one country may choose to help another. This help is known as foreign aid.\n\nForeign aid is assistance given by one country, or by an international organisation, to another country that needs it. This help can take many forms. Sometimes it is emergency aid, sent quickly after a disaster: food, clean water, medicine, tents, and rescue teams to save lives. At other times it is long-term aid, meant to help a country grow stronger over many years, such as money and skills to build schools, improve farming, or fight disease.\n\nWhy do countries give aid? There are several reasons. Many people and governments feel a simple human duty to help others who are suffering. But aid can also build friendship and trust between nations, and a more stable, healthy world is safer and better for everyone.\n\nForeign aid is not always simple. People sometimes debate how to give it wisely, so that it truly helps and does not create new problems. The best aid helps people stand on their own feet, rather than depend on help forever.\n\nSo foreign aid is, at its heart, one country reaching out a hand to another, in the belief that we share one world.",
        summaryJa: "対外援助（外国援助）とは何かについて。私たちの世界は大きな違いのある場所だ。良い病院・学校・道路を持つ豊かな国もあれば、ずっと貧しく、人々に基本的なものさえ与えるのに苦労する国もある。時に、国は地震や干ばつなど、独りでは対処できない災害に突然襲われる。こうした状況で、ある国が別の国を助けることを選ぶかもしれない。この助けを対外援助という。対外援助とは、ある国、あるいは国際組織が、それを必要とする別の国に与える支援だ。この助けは多くの形をとりうる。災害の後に素早く送られる緊急援助のこともある。命を救う食料・清潔な水・薬・テント・救助隊だ。長期の援助のこともあり、国が長年かけてより強くなるのを助けることを意図する。学校を建て、農業を改善し、病気と闘う資金や技能などだ。なぜ国は援助するのか。幾つかの理由がある。多くの人や政府は、苦しむ他者を助ける単純な人としての務めを感じる。だが援助は国々の間の友好と信頼も築き、より安定し健やかな世界は皆にとってより安全でより良い。対外援助は常に単純ではない。真に役立ち新たな問題を生まないよう、賢く与える方法を人々は時に論じる。最良の援助は、永遠に助けに頼らせるのでなく、人々が自分の足で立つのを助ける。対外援助は要するに、一つの世界を分かち合うという信念のもと、ある国が別の国へ手を差し伸べることだ。",
        quiz: [
          { q: "What is foreign aid?", options: ["Assistance given by one country or organisation to another that needs it", "A kind of foreign money that is worthless", "A tax paid by travellers"], answer: 0 },
          { q: "What is 'emergency aid' usually sent after?", options: ["A disaster, such as an earthquake or a drought", "A sports match", "A national holiday"], answer: 0 },
          { q: "According to the passage, what does the best aid do?", options: ["Helps people stand on their own feet rather than depend on help forever", "Keeps a country weak", "Replaces a country's government"], answer: 0 }
        ]
      },
      {
        id: "d1207-4",
        title: "Otoshidama: New Year Money Gifts for Children",
        level: "★★☆",
        genre: "日本",
        text: "For children in Japan, the new year brings one especially exciting tradition. On New Year's Day, when families gather together, the children receive a special gift from the adults: small, beautifully decorated envelopes containing money. This cheerful custom is called otoshidama, and for many children it is one of the happiest parts of the whole year.\n\nThe gift is given in a special little envelope called a pochibukuro. These envelopes are often decorated with cute pictures or lucky designs, which makes receiving them even more fun. Inside is a sum of money, usually larger for older children and smaller for little ones.\n\nOtoshidama is given by parents, grandparents, aunts, uncles, and other relatives. For a child with a large family, the new year can therefore be a surprisingly profitable time! Children often save the money they receive, or spend it on something special they have been wanting for a long time.\n\nThe custom teaches children a few gentle lessons too. They learn to receive a gift politely, with thanks and a proper bow, and many learn their first lessons about saving and managing money.\n\nAlthough the amounts are usually small, the real meaning goes beyond the money. Otoshidama is a warm way for adults to show their love and good wishes for the children, hoping they will grow healthy and happy in the year to come.\n\nSo otoshidama is a joyful New Year tradition. It fills children with excitement and reminds the whole family of the warmth of giving.",
        summaryJa: "お年玉、子どもへの新年のお金の贈り物について。日本の子どもにとって、新年は特にわくわくする伝統を一つもたらす。元日、家族が集まると、子どもは大人から特別な贈り物を受け取る。お金の入った、小さく美しく飾られた封筒だ。この明るい習慣をお年玉といい、多くの子どもにとって一年で最も幸せな部分の一つだ。贈り物はぽち袋という特別な小さな封筒で渡される。この封筒はよくかわいい絵や縁起の良い意匠で飾られ、受け取るのをいっそう楽しくする。中にはお金が入っており、たいてい年上の子には多く、小さな子には少ない。お年玉は親・祖父母・おば・おじ、その他の親族から渡される。だから大家族の子にとって、新年は意外にも実入りの良い時になりうる。子どもはよく受け取ったお金を貯めたり、長く欲しかった特別なものに使ったりする。この習慣は子どもにいくつかのやさしい教訓も教える。感謝ときちんとしたお辞儀とともに礼儀正しく贈り物を受け取ることを学び、多くは貯蓄とお金の管理についての最初の学びを得る。金額はたいてい少ないが、本当の意味はお金を超える。お年玉は、子どもが来る年に健やかで幸せに育つことを願い、大人が愛と祝福を示す温かい方法だ。お年玉は喜びに満ちた新年の伝統だ。子どもをわくわくで満たし、家族全体に与えることの温かさを思い出させる。",
        quiz: [
          { q: "What is otoshidama?", options: ["Money given to children in decorated envelopes at New Year", "A special New Year soup", "A game played at school"], answer: 0 },
          { q: "What is the special little envelope called?", options: ["A pochibukuro", "A kimono", "A furoshiki"], answer: 0 },
          { q: "What gentle lessons does the custom teach children?", options: ["To receive a gift politely and to begin saving and managing money", "To spend all their money at once", "To refuse all gifts"], answer: 0 }
        ]
      },
      {
        id: "d1207-5",
        title: "Robots in Space: Exploring Distant Worlds",
        level: "★★☆",
        genre: "科学・カルチャー",
        text: "When we think of exploring space, we often imagine brave astronauts in rockets. But in truth, most of our exploration of the solar system and beyond has been done not by people, but by robots. These robotic explorers, called space probes, travel to places far too distant and dangerous for humans to go, and send their discoveries back to us on Earth.\n\nA space probe is an uncrewed spacecraft, packed with cameras, sensors, and scientific instruments instead of people. Once launched, it may travel for many years to reach its target. Some probes have flown past distant planets, taking the first close-up photographs of them. Others have landed on the surface of a planet or a moon to study the ground beneath them.\n\nOne of the most amazing facts about these probes is how far they can travel. A few have journeyed so far from Earth, past all the planets, that they are now in the space between the stars. They are the most distant human-made objects in existence.\n\nAt such huge distances, even communication becomes strange. A probe sends its information back to Earth using radio signals, which travel at the speed of light. Yet the distance is so vast that a signal from the most distant probes can take many hours, or even a full day, to reach us.\n\nSo although they are quiet machines, these robotic explorers are among humanity's greatest adventurers. Travelling alone across unimaginable distances, they are our eyes and ears in the far reaches of space.",
        summaryJa: "宇宙のロボット、遠い世界を探ることについて。宇宙を探ると考えるとき、私たちはよくロケットに乗った勇敢な宇宙飛行士を思い描く。だが実は、太陽系とその先の探査の多くは、人でなくロボットによって行われてきた。宇宙探査機と呼ばれるこのロボットの探検家は、人が行くには遠すぎ危険すぎる場所へ旅し、発見を地球の私たちに送り返す。宇宙探査機は、人の代わりにカメラ・センサー・科学機器を詰めた、乗員のいない宇宙船だ。打ち上げられると、目標に達するまで何年も旅することがある。遠い惑星のそばを飛び、初めての接写を撮った探査機もある。惑星や衛星の表面に着陸し、足元の地面を調べたものもある。この探査機の最も驚くべき事実の一つは、どれほど遠くへ旅できるかだ。いくつかは、すべての惑星を越え、地球からあまりに遠く旅し、今や星と星の間の宇宙にいる。存在する中で最も遠い人工物だ。そんな巨大な距離では、通信さえ奇妙になる。探査機は光の速さで進む電波を使って情報を地球に送り返す。だが距離があまりに広大なので、最も遠い探査機からの信号が私たちに届くのに何時間も、丸一日さえかかりうる。静かな機械だが、このロボットの探検家は人類の最も偉大な冒険者の一つだ。想像を絶する距離を独りで旅し、遠い宇宙における私たちの目であり耳だ。",
        quiz: [
          { q: "What is a space probe?", options: ["An uncrewed spacecraft carrying cameras, sensors, and instruments instead of people", "A rocket full of astronauts", "A telescope on the ground"], answer: 0 },
          { q: "What is remarkable about a few of these probes?", options: ["They have traveled so far they are now in the space between the stars", "They never leave the Earth", "They can carry people to the Sun"], answer: 0 },
          { q: "Why can a signal from the most distant probes take many hours to reach us?", options: ["The distance is so vast, even at the speed of light", "The signals travel very slowly, like a car", "The probes forget to send them"], answer: 0 }
        ]
      }
    ]
    },
    {
    date: "2026-12-06",
    passages: [
      {
        id: "d1206-1",
        title: "What Is Customer Service?",
        level: "★★☆",
        genre: "ビジネス",
        text: "Imagine you buy a new pair of headphones, but when you get home, one side does not work. You contact the shop, and a friendly worker quickly apologises, sends you a new pair, and makes the whole problem disappear. The help you received is what we call customer service, and it is one of the most important parts of any successful business.\n\nCustomer service means all the help and support a company gives to its customers. This includes answering questions before a purchase, helping people choose the right product, and solving any problems that appear afterwards. It is the human face of a business, the part that customers actually talk to.\n\nWhy does it matter so much? The answer is simple: happy customers come back. A business can sell a wonderful product, but if its service is rude or unhelpful, customers will feel unwanted and may never return. On the other hand, a company that treats people with patience and kindness builds trust and loyalty. Customers who are treated well often tell their friends, which brings even more business.\n\nGood customer service usually shares a few qualities. The staff listen carefully, speak politely, and genuinely try to help. They treat a complaint not as an annoyance, but as a chance to make things right.\n\nIn a world where many companies sell similar products, excellent service can be what makes one business stand out from the rest.\n\nSo customer service is really about looking after people. By helping customers kindly and well, a company earns something priceless: their trust.",
        summaryJa: "顧客サービス（カスタマーサービス）とは何かについて。新しいヘッドホンを買ったが、家に着くと片側が鳴らないと想像しよう。店に連絡すると、親切な店員がすぐ謝り、新しいものを送り、問題をすっかり消してくれる。あなたが受けたこの助けを顧客サービスといい、成功するどんな商いにも最も重要な部分の一つだ。顧客サービスとは、会社が客に与えるあらゆる助けと支援を意味する。購入前の質問に答えること、適切な商品を選ぶのを手伝うこと、後から現れる問題を解決することを含む。商いの人間的な顔、客が実際に話す相手だ。なぜそれほど大切なのか。答えは単純だ。満足した客は戻ってくる。会社は素晴らしい商品を売れても、サービスが無礼で役立たずなら、客は歓迎されないと感じ、二度と戻らないかもしれない。一方、人を辛抱強く親切に扱う会社は信頼と愛着を築く。よく扱われた客はよく友人に話し、それがさらに多くの商いをもたらす。よい顧客サービスはたいてい幾つかの資質を共有する。店員は注意深く聞き、礼儀正しく話し、心から助けようとする。苦情を迷惑でなく、正す機会として扱う。多くの会社が似た商品を売る世界で、優れたサービスは一つの商いを他から際立たせるものになりうる。顧客サービスは実は人を大切にすることだ。客に親切によく接することで、会社は値のつけられないもの、その信頼を得る。",
        quiz: [
          { q: "What does customer service mean?", options: ["All the help and support a company gives to its customers", "The price of a product", "A kind of factory"], answer: 0 },
          { q: "Why does good customer service matter so much?", options: ["Happy customers come back and tell their friends", "It makes products heavier", "It has no effect on business"], answer: 0 },
          { q: "How does good service treat a complaint?", options: ["As a chance to make things right, not as an annoyance", "As a reason to ignore the customer", "As a joke"], answer: 0 }
        ]
      },
      {
        id: "d1206-2",
        title: "How Does a Battery Work?",
        level: "★★☆",
        genre: "テクノロジー",
        text: "From the remote control for your television to the phone in your pocket, countless devices run on batteries. A battery is a small, portable store of energy that we can carry anywhere and use whenever we need it. But what is actually happening inside that little case to make our devices come alive?\n\nThe secret of a battery is that it stores energy in the form of chemicals. Inside every battery are special materials, and these materials are able to react with one another in a way that produces electricity. However, the battery is cleverly designed so that this reaction cannot happen on its own while the battery just sits there. The chemicals are kept apart, waiting.\n\nThe reaction can only take place when the two ends of the battery are connected by a path, for example when you put the battery into a torch and switch it on. At that moment, the chemical reaction begins, and it pushes tiny particles called electrons to flow out of one end of the battery, through your device, and back into the other end. This flowing stream of electrons is the electric current that powers the device.\n\nAs the battery works, its special chemicals are slowly used up. Once they are gone, the reaction stops, and we say the battery is flat or dead. Some batteries can be recharged, which uses electricity to reverse the reaction and refill the store of energy.\n\nSo a battery is really a small chemical factory, quietly turning stored chemicals into the electricity that powers our modern lives.",
        summaryJa: "電池はどう働くのかについて。テレビのリモコンからポケットの電話まで、数えきれぬ装置が電池で動く。電池は、どこへでも持ち運び、必要なときいつでも使える、小さく持ち運べるエネルギーの蓄えだ。だが装置を目覚めさせるため、その小さな容器の中では実際何が起きているのか。電池の秘密は、エネルギーを化学物質の形で蓄えることだ。どの電池の中にも特別な材料があり、これらの材料は、電気を生む仕方で互いに反応できる。だが電池は巧妙に設計され、ただ置いてある間はこの反応がひとりでに起こらないようになっている。化学物質は離して保たれ、待っている。反応は、電池の両端が道でつながれたときにのみ起こりうる。例えば電池を懐中電灯に入れて点けたときだ。その瞬間、化学反応が始まり、電子と呼ばれる小さな粒を電池の一端から押し出し、装置を通って他端へ戻るよう流す。この流れる電子の流れが、装置を動かす電流だ。電池が働くにつれ、その特別な化学物質はゆっくり使い尽くされる。なくなると反応は止まり、電池が切れた・あがったという。充電できる電池もあり、電気を使って反応を逆にし、エネルギーの蓄えを満たし直す。電池は実は小さな化学工場で、蓄えた化学物質を、現代の暮らしを動かす電気に静かに変えている。",
        quiz: [
          { q: "In what form does a battery store energy?", options: ["In the form of chemicals", "As light", "As sound"], answer: 0 },
          { q: "When can the chemical reaction in a battery take place?", options: ["When the two ends are connected by a path, such as in a switched-on device", "Only when the battery is in its box", "Never"], answer: 0 },
          { q: "What does it mean when a battery is 'flat' or 'dead'?", options: ["Its special chemicals have been used up and the reaction stops", "It has become very cold", "It has changed colour"], answer: 0 }
        ]
      },
      {
        id: "d1206-3",
        title: "What Are the Olympic Games?",
        level: "★★★",
        genre: "世界情勢",
        text: "Every few years, something remarkable happens. For a few weeks, the attention of almost the entire world turns to a single city, where thousands of athletes from nearly every country on Earth gather to compete. This is the Olympic Games, one of the largest and most famous events in the world, and far more than just a sporting competition.\n\nThe Olympic Games have very old roots, going back thousands of years to ancient Greece. The modern Games, which began in the late nineteenth century, were created with a beautiful idea in mind: to bring the nations of the world together in friendly, peaceful competition. Today, the Games are held every four years, with separate Summer and Winter versions, and a different city hosts them each time.\n\nAt the Games, athletes compete in a huge range of sports, from running and swimming to skiing and gymnastics. Winning a gold medal is the dream of a lifetime for many. But the Olympics are about more than winning. One of their central ideas is that taking part, trying your best, and respecting your rivals matter just as much as victory.\n\nPerhaps most importantly, the Games are a rare moment when people from countries that may disagree about many things can come together peacefully. Crowds cheer for athletes from all over the world, celebrating human effort and talent.\n\nSo the Olympic Games are much more than sport. They are a global celebration of friendship, fairness, and the idea that the whole world can gather together in peace.",
        summaryJa: "オリンピックとは何かについて。数年ごとに、驚くべきことが起こる。数週間、ほぼ世界全体の注目が一つの都市に向き、そこに地球上のほぼすべての国から何千もの選手が競うために集まる。これがオリンピックで、世界で最も大きく有名な行事の一つであり、単なるスポーツの競技をはるかに超える。オリンピックはとても古い根を持ち、何千年も前の古代ギリシャにさかのぼる。十九世紀末に始まった近代のオリンピックは、美しい考えを念頭に作られた。世界の国々を友好的で平和な競争の中に集めることだ。今日、オリンピックは四年ごとに開かれ、夏と冬の別々の版があり、毎回異なる都市が主催する。オリンピックでは、選手が走ることや泳ぐことからスキーや体操まで、幅広い種目で競う。金メダルを取ることは多くの人にとって一生の夢だ。だがオリンピックは勝つこと以上のものだ。その中心の考えの一つは、参加すること、全力を尽くすこと、競争相手を敬うことが、勝利と同じくらい大切だということだ。おそらく最も重要なのは、オリンピックが、多くのことで対立するかもしれない国々の人が平和に集える稀な時だということだ。観衆は世界中の選手に声援を送り、人間の努力と才能を称える。オリンピックはスポーツ以上だ。友情・公平、そして世界全体が平和に集えるという考えの、世界的な祝典だ。",
        quiz: [
          { q: "What beautiful idea were the modern Olympic Games created with?", options: ["To bring the nations of the world together in friendly, peaceful competition", "To decide which country is strongest in war", "To sell sports equipment"], answer: 0 },
          { q: "Besides winning, what is a central idea of the Olympics?", options: ["Taking part, trying your best, and respecting your rivals", "Only gold medals matter", "Beating rivals by any means"], answer: 0 },
          { q: "Why are the Games described as special for the world?", options: ["People from countries that may disagree can come together peacefully", "Only one country is allowed to take part", "They happen every single day"], answer: 0 }
        ]
      },
      {
        id: "d1206-4",
        title: "Hatsumode: The First Shrine Visit of the New Year",
        level: "★★☆",
        genre: "日本",
        text: "In the first few days of January, something wonderful happens all across Japan. Millions upon millions of people, dressed warmly against the winter cold, make their way to shrines and temples. They go to take part in a cherished tradition called hatsumode, the first shrine or temple visit of the new year.\n\nThe purpose of hatsumode is to start the year in the right spirit. People go to give thanks for the year that has passed and to pray for good things in the year ahead, such as health, happiness, success in study or work, and safety for their families. It is a peaceful and hopeful way to begin a brand-new year.\n\nThe atmosphere is special. Famous shrines and temples become wonderfully crowded, especially in the first three days of January. The air is often filled with the smell of food from the many stalls that appear, selling warm snacks and sweet drinks to the happy crowds.\n\nWhile they are there, many people take part in small customs. They may make an offering, ring a bell, and bow to pray. Some buy a paper fortune, called omikuji, to see what luck the new year might bring. Others buy a lucky charm to keep them safe through the year.\n\nAlthough it comes from religious tradition, for most people today hatsumode is simply a warm and happy custom shared with family and friends.\n\nSo hatsumode is a gentle, hopeful beginning. It is the Japanese way of stepping into the new year with gratitude and a wish for happiness.",
        summaryJa: "初詣、新年最初の神社参りについて。一月の最初の数日、日本中で素晴らしいことが起こる。冬の寒さに備えて暖かく装った何百万もの人が、神社や寺へ向かう。初詣という大切にされた伝統、新年最初の神社・寺参りに加わるためだ。初詣の目的は、正しい心持ちで年を始めることだ。人々は過ぎた年に感謝し、来る年の良いこと、健康・幸せ・学業や仕事の成功・家族の安全などを祈りに行く。真新しい年を始める、平和で希望に満ちた方法だ。雰囲気は特別だ。有名な神社や寺は、特に一月の最初の三日間、素晴らしく混み合う。空気はしばしば、現れる多くの屋台の食べ物の匂いに満ちる。幸せな人出に温かい軽食や甘い飲み物を売る。そこにいる間、多くの人が小さな習慣に加わる。賽銭を供え、鈴を鳴らし、頭を下げて祈るかもしれない。おみくじという紙の運勢を買い、新年がどんな運をもたらすか見る人もいる。一年を安全に過ごすお守りを買う人もいる。宗教の伝統から来るものだが、今日の多くの人にとって初詣は、家族や友人と分かち合う、ただ温かく幸せな習慣だ。初詣は、やさしく希望に満ちた始まりだ。感謝と幸せへの願いとともに新年へ踏み出す、日本の流儀だ。",
        quiz: [
          { q: "What is hatsumode?", options: ["The first shrine or temple visit of the new year", "A summer swimming festival", "A kind of New Year cake"], answer: 0 },
          { q: "What do people pray for during hatsumode?", options: ["Good things such as health, happiness, success, and family safety", "Bad weather", "More homework"], answer: 0 },
          { q: "What is 'omikuji' that some people buy?", options: ["A paper fortune that tells what luck the new year might bring", "A warm winter coat", "A type of train ticket"], answer: 0 }
        ]
      },
      {
        id: "d1206-5",
        title: "How Do Plants Make Their Own Food?",
        level: "★★☆",
        genre: "科学・カルチャー",
        text: "Every living thing needs food to grow and stay alive. Animals, including humans, must eat other things, such as plants or meat, to get the energy they need. But plants are different. A tree or a flower cannot walk to a shop or hunt for a meal. So how do plants get their food? The amazing answer is that plants make their own food, using nothing more than sunlight, air, and water.\n\nThis remarkable process is called photosynthesis. To make food, a plant needs three simple ingredients. First, it needs sunlight, which it catches with its leaves. Second, it needs water, which it drinks up from the soil through its roots. Third, it needs a gas from the air called carbon dioxide, which it takes in through tiny holes in its leaves.\n\nInside the leaves, something clever happens. Using the energy of sunlight, the plant combines the water and the carbon dioxide to create a kind of sugar. This sugar is the plant's food, giving it the energy to grow tall, make flowers, and produce fruit.\n\nThere is a wonderful bonus to this process. As the plant makes its food, it releases a gas it does not need: oxygen. This is the very same oxygen that humans and animals must breathe to live.\n\nSo plants are like silent green factories, running on sunshine. By making their own food, they not only feed themselves but also fill the air with the oxygen that makes life on Earth possible.",
        summaryJa: "植物はどうやって自分の食べ物を作るのかについて。生きるものはみな、育ち生き続けるために食べ物が要る。人を含む動物は、必要なエネルギーを得るため、植物や肉など他のものを食べねばならない。だが植物は違う。木や花は店へ歩いたり食事を狩ったりできない。では植物はどう食べ物を得るのか。驚くべき答えは、植物は日光・空気・水だけを使って、自分の食べ物を作るということだ。この驚くべき過程を光合成という。食べ物を作るのに、植物は三つの単純な材料が要る。第一に日光で、葉で捉える。第二に水で、根から土を通して吸い上げる。第三に空気中の二酸化炭素という気体で、葉の小さな穴から取り込む。葉の中で、巧妙なことが起こる。日光のエネルギーを使い、植物は水と二酸化炭素を結びつけて一種の糖を作る。この糖が植物の食べ物で、高く育ち、花を咲かせ、実をつけるエネルギーを与える。この過程には素晴らしいおまけがある。植物は食べ物を作るとき、要らない気体、酸素を放つ。これはまさに、人や動物が生きるために吸わねばならない酸素だ。植物は、日光で動く静かな緑の工場のようだ。自分の食べ物を作ることで、自らを養うだけでなく、地球の生命を可能にする酸素で空気を満たす。",
        quiz: [
          { q: "What three ingredients does a plant need to make its food?", options: ["Sunlight, water, and carbon dioxide from the air", "Meat, salt, and sugar", "Sand, plastic, and metal"], answer: 0 },
          { q: "What is the process of a plant making its own food called?", options: ["Photosynthesis", "Digestion", "Evaporation"], answer: 0 },
          { q: "What useful gas does a plant release as it makes food?", options: ["Oxygen, which humans and animals breathe", "Smoke", "Carbon dioxide only"], answer: 0 }
        ]
      }
    ]
    },
    {
    date: "2026-12-05",
    passages: [
      {
        id: "d1205-1",
        title: "Why Do We Use Money?",
        level: "★★☆",
        genre: "ビジネス",
        text: "Every day, we hand over coins, notes, or a quick tap of a card to buy the things we need. We are so used to money that we rarely stop to ask a simple question: why do we use it at all? To understand the answer, it helps to imagine a world with no money.\n\nLong ago, before money existed, people traded by swapping goods directly. This is called barter. A farmer with too much wheat might swap some of it with a neighbour for a chicken. At first this sounds simple, but it has a big problem. Imagine you make shoes and you want some fish. You must find a fisherman who happens to want shoes at that very moment. If he does not need shoes, no trade can happen. This makes trading slow and difficult.\n\nMoney was invented to solve this problem. Money is something that everyone agrees to accept in exchange for goods and services. The shoemaker can now simply sell shoes to anyone for money, and then use that money to buy fish from the fisherman. The fisherman does not need shoes at all; he just needs the money, which he can spend on whatever he likes.\n\nMoney also makes it easy to compare the value of different things, and it can be saved for the future, unlike fish, which would quickly go bad.\n\nSo we use money because it makes trading simple, fair, and flexible. It is one of the most powerful and useful ideas humans have ever invented.",
        summaryJa: "なぜお金を使うのかについて。毎日、私たちは必要なものを買うために硬貨や紙幣を手渡し、あるいはカードをさっとかざす。お金にあまりに慣れ、単純な問いをめったに立ち止まって尋ねない。そもそもなぜお金を使うのか。答えを理解するには、お金のない世界を想像すると助けになる。昔、お金が存在する前、人々は品を直に交換して取引した。これを物々交換という。小麦が余った農家は、一部を隣人の鶏と交換したかもしれない。初めは単純に聞こえるが、大きな問題がある。あなたが靴を作り、魚が欲しいとしよう。ちょうどその瞬間に靴を欲しがる漁師を見つけねばならない。彼が靴を要らなければ、取引は起こらない。これは取引を遅く難しくする。お金はこの問題を解くために発明された。お金は、品やサービスと交換に誰もが受け取ると同意する何かだ。靴屋は今や誰にでもお金で靴を売り、そのお金で漁師から魚を買える。漁師は靴はまったく要らない。お金が要るだけで、好きなものに使える。お金はまた異なるものの価値を比べやすくし、すぐ腐る魚と違い、将来のために蓄えられる。お金を使うのは、取引を単純・公平・柔軟にするからだ。人間が発明した最も強力で役立つ考えの一つだ。",
        quiz: [
          { q: "What is barter?", options: ["Trading by swapping goods directly, without money", "A kind of modern bank card", "A type of coin"], answer: 0 },
          { q: "What big problem does barter have?", options: ["You must find someone who wants exactly what you have at that moment", "Goods are always too cheap", "It is too fast to control"], answer: 0 },
          { q: "How does money solve this problem?", options: ["Everyone accepts money in exchange, so you can buy and sell freely", "It makes all goods disappear", "It stops people from trading"], answer: 0 }
        ]
      },
      {
        id: "d1205-2",
        title: "How Does a Camera Work?",
        level: "★★☆",
        genre: "テクノロジー",
        text: "With a single press of a button, a camera can capture a moment forever, freezing a smiling face or a beautiful view into a picture we can keep for years. Whether it is a camera on a phone or a large professional one, the basic idea behind how it works is surprisingly simple, and it is quite similar to how our own eyes work.\n\nThe first key part of any camera is the lens. A lens is a specially shaped piece of clear glass or plastic. Its job is to gather the light that bounces off the scene in front of it and bend that light so that it comes together to form a sharp, clear image inside the camera.\n\nBut an image alone is not enough; the camera must also record it. In older cameras, the image was captured on a special film that reacted to light. In modern digital cameras and phones, the lens focuses the light onto an electronic sensor instead. This sensor is covered with millions of tiny points that measure the light falling on them, turning the picture into digital information the device can store.\n\nA camera must also control how much light enters. If too much light comes in, the picture looks too bright; if too little, it looks too dark. So the camera carefully controls the opening and the time the light is let in.\n\nSo a camera works by gathering light through a lens and recording the image it forms. It is, in a way, a mechanical eye with a perfect memory.",
        summaryJa: "カメラの仕組みについて。ボタンを一度押すだけで、カメラは一瞬を永遠に捉え、ほほえむ顔や美しい景色を、何年も保てる写真に凍らせられる。電話のカメラでも大きな専門のものでも、その働きの背後の基本の考えは意外に単純で、私たち自身の目の働きによく似ている。どのカメラでも最初の鍵となる部分はレンズだ。レンズは特別な形をした透明なガラスか樹脂の片だ。その仕事は、前の景色から跳ね返る光を集め、その光を曲げて、カメラの中で鋭く明瞭な像を結ばせることだ。だが像だけでは足りない。カメラはそれを記録もせねばならない。古いカメラでは、像は光に反応する特別なフィルムに捉えられた。現代のデジタルカメラや電話では、レンズは代わりに光を電子センサーに集める。このセンサーは、当たる光を測る何百万もの小さな点で覆われ、絵を装置が保存できるデジタル情報に変える。カメラは入る光の量も制御せねばならない。光が入りすぎれば写真は明るすぎ、少なすぎれば暗すぎる。だからカメラは開口と光を入れる時間を慎重に制御する。カメラはレンズで光を集め、結ぶ像を記録して働く。いわば完璧な記憶を持つ機械の目だ。",
        quiz: [
          { q: "What is the job of the camera's lens?", options: ["To gather light and bend it to form a sharp image inside the camera", "To make a loud sound", "To store the pictures"], answer: 0 },
          { q: "How do modern digital cameras record an image?", options: ["The lens focuses light onto an electronic sensor", "They paint it by hand", "They use special film only"], answer: 0 },
          { q: "Why must a camera control how much light enters?", options: ["Too much light looks too bright and too little looks too dark", "Light has no effect on the picture", "To make the camera heavier"], answer: 0 }
        ]
      },
      {
        id: "d1205-3",
        title: "What Does the World Health Organization Do?",
        level: "★★★",
        genre: "世界情勢",
        text: "Diseases do not carry passports. A sickness that begins in one country can, if we are not careful, spread quickly across borders to affect people all over the world. Because health is a problem that crosses borders, the countries of the world decided they needed a way to work together to protect it. For this reason, they created the World Health Organization, often shortened to the WHO.\n\nThe WHO is a large international body whose goal is to help all people live healthier lives. Nearly every country in the world is a member. Rather than replacing each country's own doctors and hospitals, the WHO works alongside them, helping nations cooperate on health.\n\nThe WHO does many important jobs. One of the most vital is watching for and fighting the spread of disease. When a dangerous illness appears somewhere, the WHO helps to track it, warns other countries, and sends experts and supplies to help. It also runs huge programmes to protect people, for example by helping to vaccinate millions of children against serious diseases.\n\nThe WHO also gathers and shares reliable health information. It studies what makes people ill and advises countries on how to keep their people safe and well.\n\nOf course, with so many countries and such big challenges, the WHO's work is difficult, and it cannot solve every problem alone.\n\nSo the World Health Organization is, at heart, a way for the world to guard its health together, built on the simple truth that when it comes to disease, no country is truly alone.",
        summaryJa: "世界保健機関（WHO）は何をするのかについて。病気はパスポートを持たない。ある国で始まった病は、気をつけないと、国境を越えて素早く広がり、世界中の人に影響しうる。健康は国境を越える問題なので、世界の国々はそれを守るために協力する方法が要ると決めた。このため、しばしばWHOと略される世界保健機関を作った。WHOは、すべての人がより健やかに暮らせるよう助けることを目標とする大きな国際組織だ。世界のほぼすべての国が加盟国だ。各国自身の医師や病院に取って代わるのでなく、WHOはそれらと並んで働き、国々が健康で協力するのを助ける。WHOは多くの重要な仕事をする。最も不可欠なものの一つは、病気の広がりを見張り、闘うことだ。危険な病がどこかに現れると、WHOはそれを追い、他の国に警告し、専門家や物資を送って助ける。人々を守る大規模な事業も運営し、例えば何百万もの子どもを重い病気から守る予防接種を助ける。WHOは信頼できる健康情報を集め分かち合いもする。何が人を病気にするか研究し、国々に人々を安全で健やかに保つ方法を助言する。もちろん、これほど多くの国と大きな課題があるので、WHOの仕事は難しく、独りですべての問題は解けない。WHOは要するに、世界が共に健康を守る方法で、病気に関しては真にひとりの国はないという単純な真実の上に築かれている。",
        quiz: [
          { q: "Why did countries create the World Health Organization?", options: ["Because health is a problem that crosses borders and needs cooperation", "To build hospitals on the Moon", "To stop all travel between countries"], answer: 0 },
          { q: "What is one of the WHO's most vital jobs?", options: ["Watching for and fighting the spread of disease", "Selling medicine for profit", "Making films about doctors"], answer: 0 },
          { q: "How does the WHO work with each country?", options: ["It works alongside them, helping nations cooperate on health", "It replaces all their doctors and hospitals", "It ignores them completely"], answer: 0 }
        ]
      },
      {
        id: "d1205-4",
        title: "Joya no Kane: The New Year's Eve Bells",
        level: "★★☆",
        genre: "日本",
        text: "As the very last minutes of the year tick away on the thirty-first of December, a deep and beautiful sound drifts through the cold night air across Japan. From Buddhist temples everywhere, great bells begin to ring, slowly and solemnly, one deep note after another. This moving New Year's Eve custom is called joya no kane, \"the bell of the watch-night.\"\n\nWhat makes this custom special is the number of times the bell is rung. Each temple rings its great bell exactly 108 times. This particular number is deeply meaningful in Buddhist tradition. It is said that human beings have 108 worldly desires or troubles, such as anger, greed, and jealousy, that cause us suffering.\n\nWith each slow ring of the bell, one of these 108 troubles is said to be driven away. By the time the final note sounds, usually just as the new year begins, all of them have symbolically been cleared from the heart. In this way, people can enter the new year with a calm and purified mind, free from the troubles of the old year.\n\nThe bells are rung slowly, so that the 108 rings stretch across the final hour of the year and into the first moments of the new one. Many people visit a temple to listen, or even to take a turn at ringing the great bell themselves.\n\nSo joya no kane is a peaceful and thoughtful farewell to the year. Its deep, slow notes invite everyone to let go of their troubles and begin again.",
        summaryJa: "除夜の鐘について。十二月三十一日、年のまさに最後の数分が刻々と過ぎるころ、深く美しい音が日本中の冷たい夜気に漂う。至る所の仏教寺院から、大きな鐘がゆっくり厳かに鳴り始め、深い一音また一音と続く。この心を動かす大晦日の習慣を除夜の鐘という。「夜を見守る鐘」の意だ。この習慣を特別にするのは、鐘を鳴らす回数だ。各寺はその大鐘をちょうど百八回鳴らす。この特別な数は仏教の伝統で深い意味を持つ。人間には、怒り・貪欲・嫉妬など、苦しみを起こす百八の煩悩があると言われる。鐘がゆっくり鳴るごとに、この百八の煩悩の一つが追い払われると言われる。最後の音が鳴るころ、たいてい新年が始まるちょうどその時、そのすべてが象徴的に心から払われている。こうして人々は、古い年の煩悩から自由に、穏やかで清められた心で新年に入れる。鐘はゆっくり鳴らされ、百八の音が年の最後の一時間から新しい年の最初の瞬間まで渡る。多くの人が寺を訪ね、聞いたり、自ら大鐘を鳴らす番に加わったりする。除夜の鐘は、年への平和で思慮深い別れだ。その深くゆっくりした音は、皆に煩悩を手放し、やり直すよう誘う。",
        quiz: [
          { q: "How many times is each temple bell rung for joya no kane?", options: ["Exactly 108 times", "Only once", "A thousand times"], answer: 0 },
          { q: "What does the number 108 represent in this tradition?", options: ["The 108 worldly desires or troubles that cause people suffering", "The number of temples in Japan", "The hours in a day"], answer: 0 },
          { q: "What is each ring of the bell said to do?", options: ["Drive away one of the 108 troubles from the heart", "Add a new wish", "Wake up the whole town"], answer: 0 }
        ]
      },
      {
        id: "d1205-5",
        title: "Why Is the Sky Blue?",
        level: "★★☆",
        genre: "科学・カルチャー",
        text: "On a clear, sunny day, we look up and see a vast dome of beautiful blue stretching overhead. It is such a familiar sight that few people ask why. Why is the sky blue, and not green, or purple, or simply the black of space? The answer is a lovely piece of science hidden in ordinary sunlight.\n\nThe first surprising fact is that sunlight, which looks white or colourless, is actually made up of all the colours of the rainbow mixed together. We can see this when sunlight passes through a glass prism or forms a rainbow, splitting into red, orange, yellow, green, blue, and violet.\n\nThese different colours of light behave in slightly different ways. As sunlight travels down through the air, it bumps into the countless tiny molecules of gas that make up our atmosphere. Here is the key: the blue part of the light gets scattered, or bounced around, by these tiny molecules far more than the other colours do.\n\nSo as you look up at the daytime sky, blue light is being scattered in every direction all across the sky, and much of it is bounced down towards your eyes. This scattered blue light, coming from all over, is what you see as the colour of the sky.\n\nThis same effect explains sunsets. When the sun is low, its light travels through much more air, scattering away the blue and leaving the reds and oranges we love.\n\nSo the sky is blue simply because tiny molecules in the air scatter blue light best of all.",
        summaryJa: "なぜ空は青いのかについて。よく晴れた日に、見上げると、頭上に広がる美しい青の巨大な天蓋が見える。あまりに見慣れた光景なので、なぜかと尋ねる人はほとんどいない。なぜ空は青く、緑や紫や、ただ宇宙の黒ではないのか。答えは、普通の日光に隠れた素敵な科学の一片だ。最初の意外な事実は、白く無色に見える日光が、実は虹のすべての色が混ざってできていることだ。日光がガラスのプリズムを通ったり虹を作ったりして、赤・橙・黄・緑・青・紫に分かれるとき、これが見える。これらの異なる色の光は、わずかに異なる振る舞いをする。日光が空気を通って降りてくるとき、大気を作る無数の小さな気体の分子にぶつかる。ここが鍵だ。光の青い部分は、この小さな分子に、他の色よりずっと多く散らされる、つまり跳ね回される。だから昼の空を見上げると、青い光が空一面であらゆる方向に散らされ、その多くがあなたの目に向かって跳ね下ろされる。この至る所から来る散らされた青い光が、空の色として見えるものだ。同じ効果が夕焼けを説明する。太陽が低いと、その光はずっと多くの空気を通り、青を散らし去り、私たちの好きな赤や橙を残す。空が青いのは、ただ空気中の小さな分子が青い光を最もよく散らすからだ。",
        quiz: [
          { q: "What is sunlight actually made of?", options: ["All the colours of the rainbow mixed together", "Only blue light", "Nothing but white paint"], answer: 0 },
          { q: "Why does the sky look blue?", options: ["Tiny molecules in the air scatter blue light much more than other colours", "The sky is painted blue", "Space itself is blue"], answer: 0 },
          { q: "Why do sunsets look red and orange?", options: ["The low sun's light travels through more air, scattering away the blue", "The sun changes colour at night", "Red light disappears at sunset"], answer: 0 }
        ]
      }
    ]
    }
  ] };
