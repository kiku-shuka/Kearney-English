/* デイリー配信リーディング
 * 毎朝の自動ルーチンがこのファイルを丸ごと上書き生成する（直近 7 日分を保持）。
 * days は日付降順。各 day = { date: "YYYY-MM-DD", passages: [readingPassages と同スキーマ + genre] }
 * このファイル以外は手書きデータであり、ルーチンは触らない。
 */
window.KE_DATA = window.KE_DATA || {};

KE_DATA.dailyReading = { days: [
    {
    date: "2026-12-15",
    passages: [
      {
        id: "d1215-1",
        title: "What Is a Contract?",
        level: "★★☆",
        genre: "ビジネス",
        text: "When two people or companies agree to do business together, how can each side be sure that the other will keep its word? A spoken promise is easily forgotten or denied. This is why, for anything important, people use a contract. A contract is one of the most important tools in all of business and law.\n\nA contract is a formal agreement between two or more parties that the law can enforce. In simple terms, it is a clear, usually written, record of what each side promises to do. For example, when you start a new job, you often sign a contract. It states what work you will do, how much you will be paid, and what hours you will work. Both you and your employer agree to it and sign it.\n\nWhy are contracts so useful? First, they make everything clear. Because the promises are written down, there can be no confusion later about who agreed to what. Second, they offer protection. If one side breaks its promise, the other side can point to the contract, and the law will usually support them.\n\nContracts are everywhere in business. They are used for buying and selling goods, renting a building, hiring workers, and providing services. Before signing, it is always wise to read a contract carefully and make sure you understand and agree with every part.\n\nSo a contract turns a simple promise into a serious, protected agreement. By writing down what each side will do, it builds the trust that allows business to work smoothly.",
        summaryJa: "契約とは何かについて。二人の人や二つの会社が一緒に商いをすると合意するとき、各側はどうやって相手が約束を守ると確信できるのか。口頭の約束は簡単に忘れられたり否定されたりする。だから重要なことには、人々は契約を使う。契約は、商いと法のすべてで最も重要な道具の一つだ。契約とは、二つ以上の当事者の間の、法が強制できる正式な合意だ。簡単に言えば、各側が何をすると約束するかの、明確な、たいてい書面の記録だ。例えば、新しい仕事を始めるとき、しばしば契約に署名する。どんな仕事をするか、いくら払われるか、何時間働くかが書かれている。あなたと雇い主の双方が合意し署名する。なぜ契約はそれほど役立つのか。第一に、すべてを明確にする。約束が書き留められるので、誰が何に合意したか、後で混乱が起こりえない。第二に、保護を与える。一方が約束を破れば、他方は契約を指し示せ、法はたいていそれを支持する。契約は商いの至る所にある。品の売買、建物の賃借、労働者の雇用、サービスの提供に使われる。署名の前に、契約を注意深く読み、あらゆる部分を理解し同意していることを確かめるのが常に賢明だ。契約は単純な約束を、真剣で保護された合意に変える。各側が何をするか書き留めることで、商いが滑らかに働けるようにする信頼を築く。",
        quiz: [
          { q: "What is a contract?", options: ["A formal agreement between parties that the law can enforce", "A friendly spoken joke", "A kind of money"], answer: 0 },
          { q: "What does a job contract usually state?", options: ["What work you will do, your pay, and your hours", "Your favourite colour", "The weather for the year"], answer: 0 },
          { q: "What is one benefit of a contract if one side breaks its promise?", options: ["The other side can point to the contract and the law will usually support them", "Nothing can be done at all", "Both sides must start a new job"], answer: 0 }
        ]
      },
      {
        id: "d1215-2",
        title: "How Does a Loudspeaker Work?",
        level: "★★☆",
        genre: "テクノロジー",
        text: "From the tiny speaker in your phone to the huge ones at a concert, loudspeakers fill our world with sound: music, voices, and every other noise our devices make. A speaker takes an invisible electrical signal and turns it into sound that we can hear. But how does it perform this clever trick?\n\nTo understand a speaker, we must first remember what sound really is. Sound is a vibration travelling through the air. When something vibrates quickly back and forth, it pushes the air around it, creating waves that travel to our ears, and we hear them as sound. So, to make sound, a speaker must make the air vibrate.\n\nInside a speaker is a part called the cone, usually a stiff paper or plastic circle. The job of the speaker is to make this cone move rapidly in and out. To do this, it uses two things that work closely together: an electromagnet and a permanent magnet.\n\nThe electrical signal from your device flows into a coil of wire behind the cone, turning it into a magnet. Because the signal is constantly changing, this magnet constantly pushes and pulls against a fixed magnet behind it. This makes the coil, and the cone attached to it, vibrate rapidly back and forth, exactly matching the signal.\n\nAs the cone vibrates, it pushes the air, creating the sound waves that we hear.\n\nSo a loudspeaker works by using electricity and magnets to make a cone vibrate, turning an electrical signal back into sound. It is, in a way, the exact opposite of a microphone.",
        summaryJa: "スピーカーはどう働くのかについて。電話の小さなスピーカーから演奏会の巨大なものまで、スピーカーは私たちの世界を音で満たす。音楽・声・装置が出すあらゆる音だ。スピーカーは目に見えない電気信号を取り、私たちが聞ける音に変える。だがどうやってこの巧妙な技をするのか。スピーカーを理解するには、まず音とは本当は何かを思い出さねばならない。音は空気を伝わる振動だ。何かが速く前後に振動すると、周りの空気を押し、耳に届く波を作り、私たちはそれを音として聞く。だから音を作るには、スピーカーは空気を振動させねばならない。スピーカーの中にはコーンと呼ばれる部分があり、たいてい硬い紙か樹脂の円だ。スピーカーの仕事は、このコーンを速く出入りさせることだ。そのために、密に協力して働く二つのもの、電磁石と永久磁石を使う。装置からの電気信号がコーンの後ろの線のコイルに流れ込み、それを磁石に変える。信号は絶えず変わるので、この磁石は後ろの固定された磁石に対し絶えず押し引きする。これがコイルと、それに取りつけられたコーンを、信号にぴたりと合わせて速く前後に振動させる。コーンが振動すると空気を押し、私たちが聞く音の波を作る。スピーカーは電気と磁石を使ってコーンを振動させ、電気信号を音に戻して働く。いわばマイクのちょうど逆だ。",
        quiz: [
          { q: "What must a speaker do in order to make sound?", options: ["Make the air vibrate", "Make the air completely still", "Change the air's colour"], answer: 0 },
          { q: "What is the 'cone' in a speaker?", options: ["A stiff paper or plastic circle that moves rapidly to push the air", "A small battery", "A kind of light"], answer: 0 },
          { q: "A loudspeaker is described as the opposite of what device?", options: ["A microphone", "A refrigerator", "A clock"], answer: 0 }
        ]
      },
      {
        id: "d1215-3",
        title: "What Do Charities Do?",
        level: "★★★",
        genre: "世界情勢",
        text: "In every country, and all across the world, there are people who are struggling: those who do not have enough food, who are sick without care, who have lost their homes in a disaster, or who face other serious hardships. Helping all of these people is a huge task. Alongside governments, a special kind of organisation works to meet these needs. These are called charities.\n\nA charity is an organisation set up to help others, rather than to make a profit. This is the key difference between a charity and an ordinary business. A business exists to earn money for its owners, but a charity exists only to do good, and any money it raises goes towards its cause.\n\nCharities help in a great many ways. Some provide food and shelter to the poor. Others fund medical research, care for sick people, protect animals, or rush aid to areas hit by earthquakes and floods. Many large charities work across borders, helping people in countries far from their own.\n\nWhere does a charity get the money to do all this? Charities rely mainly on the generosity of others. People give donations, large and small, and many kind people also give their time for free, working as volunteers.\n\nCharities play a vital role in the world. They reach people and problems that others may overlook, powered by human kindness and the simple wish to help.\n\nSo charities are organisations built not for profit, but for good, turning the generosity of many people into real help for those who need it most.",
        summaryJa: "慈善団体は何をするのかについて。どの国にも、そして世界中に、苦しんでいる人々がいる。十分な食べ物がない人、手当てを受けられず病気の人、災害で家を失った人、その他の深刻な困難に直面する人だ。このすべての人を助けるのは巨大な務めだ。政府と並んで、特別な種類の組織がこの必要に応えようと働く。これを慈善団体という。慈善団体とは、利益を上げるためでなく、他者を助けるために設けられた組織だ。これが慈善団体と普通の商いの鍵となる違いだ。商いは持ち主のためにお金を稼ぐために存在するが、慈善団体は善をなすためだけに存在し、集めるお金はその大義のために使われる。慈善団体は実に多くの仕方で助ける。貧しい人に食べ物と住まいを与えるものもある。医学研究に資金を出し、病人を世話し、動物を守り、地震や洪水に襲われた地域に援助を急送するものもある。多くの大きな慈善団体は国境を越えて働き、自国から遠い国の人々を助ける。慈善団体はこのすべてをする資金をどこから得るのか。慈善団体は主に他者の寛大さに頼る。人々は大小の寄付をし、多くの親切な人は無償で時間も与え、ボランティアとして働く。慈善団体は世界で不可欠な役割を果たす。他が見落とすかもしれない人々や問題に届き、人間の親切と助けたいという単純な願いに動かされる。慈善団体は利益のためでなく善のために築かれた組織で、多くの人の寛大さを、最も必要とする人への本当の助けに変える。",
        quiz: [
          { q: "What is the key difference between a charity and an ordinary business?", options: ["A charity exists to do good, not to make a profit for owners", "A charity is always much bigger", "A charity sells more products"], answer: 0 },
          { q: "What is one way charities help people?", options: ["Providing food and shelter, funding medical care, or sending disaster aid", "Charging the poor extra money", "Closing hospitals"], answer: 0 },
          { q: "Where do charities mainly get their money?", options: ["From donations and the help of volunteers", "From selling weapons", "From a secret bank only they can use"], answer: 0 }
        ]
      },
      {
        id: "d1215-4",
        title: "Maneki-neko: The Beckoning Cat",
        level: "★★☆",
        genre: "日本",
        text: "If you have ever visited a Japanese shop, restaurant, or home, you may have noticed a cheerful little figure sitting near the entrance: a small cat statue with one paw raised up high, as if waving. This charming figure is the maneki-neko, which means \"beckoning cat.\" It is one of Japan's most famous and best-loved good-luck symbols.\n\nThe raised paw is the key to its meaning. In Japan, people traditionally beckon, or call someone over, with the palm facing down and the fingers waving. The maneki-neko is making this very gesture. It is not waving goodbye; it is inviting good things to come closer. That is why it is so often placed in shops and restaurants, where it is believed to beckon in customers and good fortune.\n\nThere are small details that are said to change its meaning. A cat raising its left paw is thought to invite more customers and people, while one raising its right paw is believed to invite money and good luck. Some have a paw that moves back and forth, endlessly beckoning.\n\nThe cats come in different colours too. The classic calico, with its patches of white, black, and orange, is considered especially lucky, while other colours are linked to health, love, or safety.\n\nToday, the beckoning cat is loved around the world and has become a well-known symbol of Japan.\n\nSo the maneki-neko is a small statue with a big, warm wish. With its raised paw, it quietly invites happiness, good fortune, and friendly faces to come closer.",
        summaryJa: "招き猫について。日本の店、飲食店、家を訪ねたことがあれば、入口近くに座る陽気な小さな像に気づいたかもしれない。片方の前足を高く上げ、まるで手を振るような小さな猫の置物だ。この魅力的な像が招き猫で、「招く猫」を意味する。日本の最も有名で愛される幸運の象徴の一つだ。上げた前足がその意味の鍵だ。日本では、人を伝統的に手招きする、つまり呼び寄せるとき、手のひらを下に向け指を振る。招き猫はまさにこの仕草をしている。さよならを振っているのでなく、良いものがより近く来るよう招いている。だから店や飲食店によく置かれ、客と幸運を招き入れると信じられる。意味を変えると言われる小さな細部がある。左の前足を上げる猫はより多くの客や人を招くと考えられ、右の前足を上げるものはお金と幸運を招くと信じられる。前後に動き、絶えず招き続ける前足を持つものもある。猫は異なる色もある。白・黒・橙のまだらの古典的な三毛は特に縁起が良いとされ、他の色は健康・愛・安全に結びつく。今日、招き猫は世界中で愛され、日本のよく知られた象徴になった。招き猫は大きく温かい願いを持つ小さな像だ。上げた前足で、幸せ・幸運・親しげな顔がより近く来るよう静かに招く。",
        quiz: [
          { q: "What does 'maneki-neko' mean?", options: ["Beckoning cat", "Sleeping dog", "Jumping fish"], answer: 0 },
          { q: "What is the raised paw doing?", options: ["Beckoning — inviting good things and people to come closer", "Waving goodbye", "Pointing at the door"], answer: 0 },
          { q: "What is a cat raising its right paw believed to invite?", options: ["Money and good luck", "Rain and storms", "More homework"], answer: 0 }
        ]
      },
      {
        id: "d1215-5",
        title: "How Do Tornadoes Form?",
        level: "★★☆",
        genre: "科学・カルチャー",
        text: "A tornado is one of nature's most violent and dramatic events: a spinning column of air that reaches down from a storm cloud to the ground, strong enough to lift cars and tear roofs from houses. These powerful whirlwinds seem almost alive as they twist across the land. But how does the calm air around us turn into such a furious, spinning funnel?\n\nTornadoes are born inside very large, powerful thunderstorms. The key ingredient is a meeting of very different kinds of air. When warm, wet air near the ground meets cold, dry air higher up, the conditions become unstable. The warm air is lighter, so it rises quickly and powerfully through the cold air, creating a tall, strong storm.\n\nFor a tornado to form, the winds must also be blowing at different speeds and directions at different heights. This difference in the winds can start the air rolling and spinning, at first like an invisible tube lying on its side. The powerful rising air inside the storm can then tip this spinning tube upright and stretch it.\n\nAs the spinning column is stretched, it spins faster and faster, in the same way that a spinning skater spins faster when they pull their arms in. If this fast-spinning column reaches down and touches the ground, a tornado is born.\n\nTornadoes are still difficult for scientists to predict, and they can be very dangerous.\n\nSo a tornado forms when a powerful storm, the right mix of warm and cold air, and changing winds work together to create a fast, spinning funnel of air.",
        summaryJa: "竜巻はどうできるのかについて。竜巻は自然の最も激しく劇的な出来事の一つだ。嵐の雲から地面まで伸びる回転する空気の柱で、車を持ち上げ家から屋根を引きはがすほど強い。この強力なつむじ風は、土地をねじれて横切るとき、ほとんど生きているように見える。だが周りの穏やかな空気は、どうやってそんな猛烈な回転する漏斗になるのか。竜巻はとても大きく強力な雷雨の中で生まれる。鍵となる要素は、まったく異なる種類の空気の出会いだ。地面近くの暖かく湿った空気が、より高い所の冷たく乾いた空気と出会うと、状態が不安定になる。暖かい空気は軽いので、冷たい空気の中を素早く力強く上り、高く強い嵐を作る。竜巻ができるには、風も異なる高さで異なる速さと向きに吹いていなければならない。この風の違いが、空気を転がし回転させ始める。初めは横たわった目に見えない管のように。それから嵐の中の強力な上昇する空気が、この回転する管を立てて引き伸ばせる。回転する柱が引き伸ばされると、ますます速く回る。回転するスケート選手が腕を引き寄せると速く回るのと同じだ。この速く回る柱が下に伸びて地面に触れると、竜巻が生まれる。竜巻は今も科学者には予測が難しく、とても危険でありうる。竜巻は、強力な嵐、暖かい空気と冷たい空気の適切な混合、そして変わる風が共に働いて、速く回転する空気の漏斗を作るときにできる。",
        quiz: [
          { q: "Where are tornadoes born?", options: ["Inside very large, powerful thunderstorms", "In clear blue skies", "Deep under the sea"], answer: 0 },
          { q: "What meeting of air helps create the storm?", options: ["Warm, wet air near the ground meeting cold, dry air higher up", "Two streams of equally warm air", "Air that never moves"], answer: 0 },
          { q: "Why does the spinning column spin faster as it is stretched?", options: ["Like a skater spinning faster when they pull their arms in", "Because it gets heavier", "Because the wind stops"], answer: 0 }
        ]
      }
    ]
    },
    {
    date: "2026-12-14",
    passages: [
      {
        id: "d1214-1",
        title: "Why Is Saving Money Important?",
        level: "★★☆",
        genre: "ビジネス",
        text: "When people receive money, it can be very tempting to spend all of it straight away on things they want. Yet one of the wisest habits a person can build is to save some of their money regularly, instead of spending it all. But why is saving so important, and what makes it such a valuable habit?\n\nThe first and most important reason to save is to prepare for emergencies. Life is full of surprises, and not all of them are pleasant. A person might suddenly lose their job, face an unexpected medical bill, or need to repair a broken appliance. Someone who has saved money has a cushion to fall back on, and can handle such problems without panic or debt. Savings bring peace of mind.\n\nThe second reason is to reach future goals. Many of the things we want in life are expensive and cannot be bought with a single week's pay. By saving a little at a time, a person can slowly build up enough money for something big, such as a car, a holiday, an education, or one day a home.\n\nSaving also gives a person freedom and choice. With money set aside, you are not forced to accept any job or any situation out of desperation.\n\nThe secret to saving is to make it a regular habit, putting aside a small amount each time money comes in, before it can be spent.\n\nSo saving money is important because it protects us from life's surprises and brings our dreams within reach. A little saved regularly grows into real security.",
        summaryJa: "なぜお金を貯めることが大切なのかについて。お金を受け取ると、欲しいものにすぐ全部使ってしまいたくなることがある。だが人が築ける最も賢い習慣の一つは、全部使う代わりに、定期的にいくらか貯めることだ。だがなぜ貯蓄はそれほど大切で、何がそれをそれほど価値ある習慣にするのか。貯める第一の最も重要な理由は、緊急事態に備えることだ。人生は驚きに満ち、すべてが心地よいわけではない。人は突然職を失い、予期せぬ医療費に直面し、壊れた電化製品を修理する必要があるかもしれない。お金を貯めた人は、頼れる備えがあり、慌てたり借金したりせずにそうした問題に対処できる。貯蓄は心の安らぎをもたらす。第二の理由は、将来の目標に達することだ。人生で欲しいものの多くは高価で、一週間の給料では買えない。少しずつ貯めることで、車・休暇・教育、いつかは家など、大きなもののための十分なお金をゆっくり築ける。貯蓄は人に自由と選択も与える。お金を取り分けていれば、追い詰められてどんな仕事やどんな状況も受け入れざるをえない、ということがない。貯蓄の秘訣は、それを定期的な習慣にすることだ。お金が入るたび、使われる前に少額を取り分ける。お金を貯めることが大切なのは、人生の驚きから守り、夢を手の届く所にもたらすからだ。定期的に少し貯めれば、本当の安心に育つ。",
        quiz: [
          { q: "What is the first and most important reason to save money?", options: ["To prepare for emergencies and unexpected costs", "To impress other people", "To make money disappear"], answer: 0 },
          { q: "How can saving help a person reach a big, expensive goal?", options: ["By saving a little at a time until there is enough", "By buying it with a single week's pay", "By never wanting anything"], answer: 0 },
          { q: "What is the secret to saving, according to the passage?", options: ["Make it a regular habit, putting a little aside each time money comes in", "Wait until the end of the year and save nothing before then", "Only save when all the money is already spent"], answer: 0 }
        ]
      },
      {
        id: "d1214-2",
        title: "How Does a Bicycle Work?",
        level: "★★☆",
        genre: "テクノロジー",
        text: "A bicycle is one of the simplest and most brilliant machines ever invented. With no engine and no fuel, it lets a person travel far faster and more easily than they could on foot, using only the power of their own legs. But how does a bicycle turn a gentle push on the pedals into smooth, speedy movement?\n\nThe heart of a bicycle is the way it carries your effort to the wheels. When you push the pedals round, they turn a toothed wheel called a gear. Looped around this gear is a strong metal chain, which connects to a second, smaller gear attached to the back wheel. As the chain moves, it turns the back wheel, and the bicycle rolls forward. In this way, the strength of your legs is carried directly to the wheel.\n\nMost bicycles also have several gears of different sizes, and these are very clever. By changing gears, the rider can make pedaling easier or harder. A low gear makes it easy to climb a steep hill slowly, while a high gear lets the rider go very fast on flat ground. The rider chooses the best gear for the situation.\n\nThe round wheels are important too. Being round, they roll smoothly with very little effort, which is why a bicycle feels so much easier than walking.\n\nSo a bicycle works by using a chain and gears to carry the power of your legs to the wheels, turning simple pedaling into efficient, speedy travel. It is a masterpiece of simple engineering.",
        summaryJa: "自転車はどう働くのかについて。自転車は、これまで発明された最も単純で見事な機械の一つだ。エンジンも燃料もなく、自分の脚の力だけで、人が徒歩よりずっと速く容易に移動できるようにする。だが自転車は、ペダルへのやさしい一押しを、どうやって滑らかで速い動きに変えるのか。自転車の心臓は、あなたの努力を車輪へ運ぶ仕方だ。ペダルを押して回すと、ギアと呼ばれる歯のついた輪を回す。このギアの周りには強い金属の鎖が巻かれ、後輪に取りつけられた二つ目の小さなギアにつながる。鎖が動くと後輪を回し、自転車は前へ転がる。こうして脚の力が直に車輪へ運ばれる。ほとんどの自転車は異なる大きさのいくつかのギアも持ち、これがとても巧妙だ。ギアを変えることで、乗り手はペダルを漕ぐのを楽にも大変にもできる。低いギアは急な坂をゆっくり楽に登れるようにし、高いギアは平らな地面で非常に速く進ませる。乗り手は状況に最適なギアを選ぶ。丸い車輪も重要だ。丸いのでほとんど力をかけず滑らかに転がり、だから自転車は歩くよりずっと楽に感じる。自転車は、鎖とギアを使って脚の力を車輪へ運び、単純なペダル漕ぎを効率的で速い移動に変えて働く。単純な工学の傑作だ。",
        quiz: [
          { q: "How is the power of your legs carried to the back wheel?", options: ["Through a chain looped around gears turned by the pedals", "By a hidden electric motor", "By the wind"], answer: 0 },
          { q: "What is the advantage of having several gears?", options: ["The rider can make pedaling easier for hills or faster on flat ground", "The bicycle becomes much heavier", "The wheels stop turning"], answer: 0 },
          { q: "Why do round wheels help?", options: ["Being round, they roll smoothly with very little effort", "They make the bike harder to move", "They stop the chain from working"], answer: 0 }
        ]
      },
      {
        id: "d1214-3",
        title: "Why Does the World Have So Many Languages?",
        level: "★★★",
        genre: "世界情勢",
        text: "When travelling through different countries, one of the first things you notice is that people speak in many different ways. Across the world, there are not just a handful of languages, but thousands of them, each with its own words, sounds, and rules. Why does our single planet have such an astonishing variety of languages?\n\nThe main reason lies in history and distance. Long ago, before cars, planes, or the internet, groups of people lived far apart and had little contact with one another. Each group needed to communicate, so each developed its own way of speaking. Over many centuries, as these separate groups kept talking among themselves, their languages slowly grew and changed in different directions, until they became completely different tongues.\n\nThis is similar to how a single family, if its members move to different parts of the world, might slowly develop different habits over generations. Languages drift apart in the same way.\n\nEach language is far more than just a set of words. It carries the history, stories, jokes, and way of thinking of the people who speak it. When you learn a language, you also get a window into a whole culture.\n\nSadly, some languages are now in danger. As the world becomes more connected and a few large languages spread, many small languages, spoken by only a few people, are at risk of disappearing. Many people are working hard to protect them.\n\nSo the world has many languages because human groups grew apart over time, and each language is a precious treasure of human culture.",
        summaryJa: "なぜ世界にはこれほど多くの言語があるのかについて。異なる国を旅すると、最初に気づくことの一つは、人々が多くの異なる話し方をすることだ。世界中で、言語はほんの一握りでなく何千もあり、それぞれ独自の言葉・音・規則を持つ。なぜ私たちの一つの惑星に、これほど驚くべき多様な言語があるのか。主な理由は歴史と距離にある。昔、車も飛行機もインターネットもない時代、人々の集団は遠く離れて暮らし、互いにほとんど接触がなかった。各集団は意思疎通が必要だったので、それぞれ独自の話し方を発達させた。幾世紀もかけ、この別々の集団が仲間内で話し続けるうち、言語はゆっくり育ち、異なる方向へ変わり、ついにまったく異なる言葉になった。これは、一つの家族の構成員が世界の異なる場所へ移れば、世代をかけてゆっくり異なる習慣を発達させうるのに似ている。言語も同じように離れていく。各言語は単なる言葉の集まりをはるかに超える。それを話す人々の歴史・物語・冗談・考え方を帯びる。言語を学ぶと、文化全体への窓も得る。悲しいことに、今危機にある言語もある。世界がよりつながり、いくつかの大きな言語が広がるにつれ、わずかな人しか話さない多くの小さな言語が消える危険にある。多くの人がそれを守ろうと懸命に働いている。世界に多くの言語があるのは、人間の集団が時とともに離れていったからで、各言語は人間の文化の貴重な宝だ。",
        quiz: [
          { q: "What is the main reason the world has so many languages?", options: ["Groups of people once lived far apart and each developed its own way of speaking", "One country invented all the languages", "Languages fell from the sky"], answer: 0 },
          { q: "What does a language carry besides words?", options: ["The history, stories, and way of thinking of its people", "Only numbers", "Nothing at all"], answer: 0 },
          { q: "Why are some small languages now in danger?", options: ["As the world connects and a few large languages spread, small ones risk disappearing", "Because they are too easy to learn", "Because no one ever spoke them"], answer: 0 }
        ]
      },
      {
        id: "d1214-4",
        title: "The Japanese Tea Ceremony",
        level: "★★☆",
        genre: "日本",
        text: "In a quiet room, a host carefully prepares a bowl of green tea for a guest. Every movement is slow, graceful, and deliberate. This is the Japanese tea ceremony, a centuries-old tradition that turns the simple act of making tea into a beautiful and meaningful art.\n\nThe tea ceremony is built around the preparation and serving of matcha, a special powdered green tea. But it is about far more than just drinking tea. At its heart lie deep values: respect, calmness, and a careful attention to the present moment. The host spends a great deal of time and care preparing everything, from cleaning the room to choosing the bowls, all as a way of showing respect and hospitality to the guests.\n\nEvery part of the ceremony is done with purpose. The host follows a precise set of steps to prepare the tea, folding the cloth, warming the bowl, and whisking the matcha with graceful, practised movements. The guests, in turn, receive the tea politely, often turning the bowl in their hands and offering thanks before drinking.\n\nA famous idea connected to the tea ceremony is \"ichi-go ichi-e,\" which means \"one time, one meeting.\" It reminds everyone that this particular gathering, with these particular people, will never happen in exactly the same way again, and so it should be treasured.\n\nSo the Japanese tea ceremony is not just about tea. It is a quiet, graceful celebration of respect, mindfulness, and the simple beauty of sharing a moment with others.",
        summaryJa: "日本の茶道について。静かな部屋で、主人が客のために一杯の緑茶を丁寧に点てる。あらゆる動きがゆっくり、優美で、意図的だ。これが日本の茶道で、茶を点てるという単純な行為を、美しく意味深い芸術に変える何世紀もの伝統だ。茶道は、抹茶という特別な粉末の緑茶を点て供することを中心に組み立てられる。だが単に茶を飲むことをはるかに超える。その中心には深い価値がある。敬意、静けさ、そして今この瞬間への入念な心配りだ。主人は、部屋を清めることから茶碗を選ぶことまで、すべてを多くの時間と心遣いで準備し、それらすべてが客への敬意ともてなしを示す方法だ。儀式のあらゆる部分が目的を持って行われる。主人は茶を点てる正確な一連の手順に従う。布をたたみ、茶碗を温め、優美で熟練した動きで抹茶を点てる。客は順に、礼儀正しく茶を受け取り、しばしば茶碗を手で回し、飲む前に感謝を示す。茶道に結びつく有名な考えが「一期一会」で、「一度、一つの出会い」を意味する。この特定の集まりが、この特定の人々と、二度とまったく同じようには起こらないと皆に思い出させ、だからこそ大切にすべきだと。日本の茶道は茶だけのことではない。敬意・心の集中・他者と一瞬を分かち合う単純な美しさの、静かで優美な祝いだ。",
        quiz: [
          { q: "What special kind of tea is the ceremony built around?", options: ["Matcha, a powdered green tea", "Black coffee", "Iced lemon tea"], answer: 0 },
          { q: "What deep values lie at the heart of the tea ceremony?", options: ["Respect, calmness, and attention to the present moment", "Speed and competition", "Making as much money as possible"], answer: 0 },
          { q: "What does the idea 'ichi-go ichi-e' remind people?", options: ["This gathering will never happen in exactly the same way again, so treasure it", "Tea should always be drunk quickly", "Every meeting is exactly the same"], answer: 0 }
        ]
      },
      {
        id: "d1214-5",
        title: "Why Do We Get Goosebumps?",
        level: "★★☆",
        genre: "科学・カルチャー",
        text: "Have you ever felt a cold wind and suddenly noticed tiny bumps rising all over your arms? Or felt your skin prickle during an exciting piece of music or a frightening moment in a film? These little bumps are called goosebumps, and although they seem strange, they have a fascinating explanation rooted deep in our history.\n\nGoosebumps appear when tiny muscles at the base of each of your body hairs tighten. When these little muscles pull, they make the hair stand up straight, and this pulls the skin into a small bump around each hair. You do not decide to do this; it happens automatically, usually when you are cold or feeling a strong emotion.\n\nBut why would our bodies do this? The answer comes from our distant ancestors, who were much hairier than we are today. For a furry animal, goosebumps are genuinely useful. When the animal is cold, its raised hairs trap a thick layer of warm air close to the skin, like a cozy blanket. And when the animal is frightened, its raised fur makes it look bigger and more threatening to an enemy. A frightened cat with its fur puffed up is a perfect example.\n\nHumans have lost most of that thick body hair, so for us goosebumps no longer do very much. They are a kind of leftover, a small echo of our animal past.\n\nSo goosebumps are caused by tiny muscles lifting our hairs, a once-useful reflex that remains with us as a curious reminder of where we came from.",
        summaryJa: "なぜ鳥肌が立つのかについて。冷たい風を感じ、腕一面に小さな粒が突然現れるのに気づいたことはあるだろうか。わくわくする音楽や、映画の怖い場面で、肌がぞくぞくするのを感じたことは。この小さな粒を鳥肌といい、奇妙に見えるが、私たちの歴史の深くに根ざした興味深い説明がある。鳥肌は、体の各毛の付け根の小さな筋肉が縮むと現れる。この小さな筋肉が引くと、毛をまっすぐ立たせ、これが各毛の周りの皮膚を小さな粒に引き上げる。自分で決めてするのではない。自動的に起こり、たいてい寒いときや強い感情を感じているときだ。だがなぜ体はこれをするのか。答えは、今の私たちよりずっと毛深かった遠い祖先から来る。毛深い動物にとって、鳥肌は本当に役立つ。動物が寒いとき、立った毛が皮膚の近くに暖かい空気の厚い層を閉じ込め、心地よい毛布のようになる。そして動物が怖がっているとき、立った毛は敵に対し、より大きく脅威的に見せる。毛を膨らませた怖がる猫が完璧な例だ。人間はその厚い体毛の大半を失ったので、私たちにとって鳥肌はもうあまり役に立たない。一種の名残、私たちの動物の過去の小さなこだまだ。鳥肌は小さな筋肉が毛を持ち上げて起こる、かつて役立った反射で、どこから来たかの不思議な思い出として私たちに残っている。",
        quiz: [
          { q: "What happens in the skin to make goosebumps appear?", options: ["Tiny muscles at the base of each hair tighten and make the hair stand up", "The skin fills with water", "The bones move"], answer: 0 },
          { q: "How were goosebumps useful for our hairier ancestors when cold?", options: ["Raised hairs trapped a layer of warm air close to the skin", "They made the animal invisible", "They cooled the animal down"], answer: 0 },
          { q: "Why don't goosebumps do much for humans today?", options: ["We have lost most of our thick body hair, so it is a leftover reflex", "Our muscles are too strong", "We never feel cold"], answer: 0 }
        ]
      }
    ]
    },
    {
    date: "2026-12-13",
    passages: [
      {
        id: "d1213-1",
        title: "What Is a Meeting For?",
        level: "★★☆",
        genre: "ビジネス",
        text: "In almost every workplace, people spend part of their time in meetings, sitting together in a room or joining a call to talk about their work. Some people love meetings, while others find them a waste of time. But used well, a meeting is a powerful and important tool. So what is a meeting actually for?\n\nA meeting has a few main purposes. The first is to share information. Rather than sending many separate messages, a team can gather so that everyone hears the same news at the same time and can ask questions right away.\n\nThe second purpose is to make decisions together. When a choice affects several people, it is often best to discuss it as a group. By talking it through, the team can share ideas, weigh the options, and agree on the best way forward.\n\nThe third purpose is to solve problems. When something has gone wrong, bringing the right people together allows them to combine their knowledge and find a solution faster than any one person could alone.\n\nHowever, meetings are only useful if they are run well. A good meeting has a clear purpose, includes only the people who are needed, and does not last longer than necessary. A meeting with no clear goal can waste everyone's valuable time.\n\nThe best meetings end with everyone knowing what was decided and what they must do next.\n\nSo a meeting is a tool for sharing, deciding, and solving things together. When it has a clear purpose and is kept focused, it helps a team work as one.",
        summaryJa: "会議は何のためにあるのかについて。ほぼどの職場でも、人は時間の一部を会議で過ごす。部屋に一緒に座ったり通話に加わったりして、仕事について話す。会議を愛する人もいれば、時間の無駄と思う人もいる。だがうまく使えば、会議は強力で重要な道具だ。では会議は実際何のためにあるのか。会議にはいくつかの主な目的がある。第一は情報の共有だ。多くの別々のメッセージを送る代わりに、チームが集まって、皆が同じ知らせを同時に聞き、すぐに質問できる。第二の目的は共に決定することだ。選択が数人に影響するとき、集団として論じるのが最善であることが多い。話し合うことで、チームは考えを分かち合い、選択肢を比べ、最善の進め方に合意できる。第三の目的は問題解決だ。何かがうまくいかなかったとき、適切な人を集めれば、知識を合わせ、一人よりも速く解決を見つけられる。だが会議は、うまく運営されてこそ役立つ。良い会議は目的が明確で、必要な人だけを含み、必要以上に長引かない。明確な目標のない会議は、皆の貴重な時間を無駄にしうる。最良の会議は、何が決まり、次に何をすべきかを皆が分かって終わる。会議は、共に共有し、決定し、解決する道具だ。明確な目的があり焦点が保たれると、チームが一つになって働く助けになる。",
        quiz: [
          { q: "What is one main purpose of a meeting?", options: ["To share information so everyone hears the same news at once", "To avoid doing any work", "To keep information secret"], answer: 0 },
          { q: "Why is it often best to make certain decisions in a group?", options: ["The team can share ideas, weigh options, and agree on the best way forward", "One person should decide everything alone", "Decisions do not matter"], answer: 0 },
          { q: "What does a good meeting have?", options: ["A clear purpose, only the needed people, and no wasted time", "No purpose and many extra people", "No ending at all"], answer: 0 }
        ]
      },
      {
        id: "d1213-2",
        title: "Why Do We Put Telescopes in Space?",
        level: "★★☆",
        genre: "テクノロジー",
        text: "For hundreds of years, people have used telescopes on the ground to study the stars. But some of the most amazing pictures of distant galaxies come from a very different kind of telescope: one that floats high above the Earth, out in space. Building and launching a telescope into space is enormously difficult and expensive. So why do scientists go to all this trouble, instead of simply using telescopes on the ground?\n\nThe answer is our atmosphere, the blanket of air around our planet. While this air is essential for us to breathe, it is a serious problem for astronomers. As light from distant stars passes through the moving air, it gets bent and blurred. This is the same effect that makes stars appear to twinkle. Twinkling is pretty to look at, but it makes it very hard to see faint, distant objects clearly.\n\nA telescope in space is above all of this air. With no atmosphere to blur the view, it can see the universe with incredible sharpness and detail, capturing images that no telescope on the ground could ever match.\n\nThere is another benefit. Our atmosphere also blocks certain kinds of light, such as some of the light given off by very distant or very hot objects. A space telescope can detect this hidden light, revealing things that are completely invisible from the ground.\n\nSo we put telescopes in space to rise above the blurring, blocking air. From that clear, dark vantage point, they give us our sharpest and deepest views of the vast universe around us.",
        summaryJa: "なぜ望遠鏡を宇宙に置くのかについて。何百年もの間、人々は地上の望遠鏡で星を研究してきた。だが遠い銀河の最も驚くべき写真のいくつかは、まったく異なる種類の望遠鏡から来る。地球のはるか上、宇宙に浮かぶものだ。望遠鏡を造り宇宙へ打ち上げるのは、途方もなく難しく費用がかかる。ではなぜ科学者は、単に地上の望遠鏡を使う代わりに、これほどの苦労をするのか。答えは私たちの大気、惑星を包む空気の毛布だ。この空気は私たちが呼吸するのに不可欠だが、天文学者には深刻な問題だ。遠い星からの光が動く空気を通ると、曲げられ、ぼやける。これは星が瞬いて見えるのと同じ効果だ。瞬きは見るには美しいが、かすかで遠い天体をはっきり見るのを非常に難しくする。宇宙の望遠鏡は、このすべての空気の上にある。視界をぼやかす大気がないので、信じがたい鋭さと詳細で宇宙を見られ、地上のどの望遠鏡も決して及ばない画像を捉える。もう一つの利点がある。私たちの大気は、ある種の光、例えば非常に遠い、または非常に熱い天体が放つ光の一部も遮る。宇宙望遠鏡はこの隠れた光を捉え、地上からまったく見えないものを明らかにできる。望遠鏡を宇宙に置くのは、ぼやかし遮る空気の上に出るためだ。その澄んだ暗い見晴らしから、周りの広大な宇宙の最も鋭く深い眺めを与えてくれる。",
        quiz: [
          { q: "Why is Earth's atmosphere a problem for telescopes?", options: ["Moving air bends and blurs the light from distant stars", "It makes stars too bright to see", "It has no effect at all"], answer: 0 },
          { q: "What makes stars appear to twinkle?", options: ["Their light passing through the moving air", "The stars turning on and off", "Clouds covering them"], answer: 0 },
          { q: "What is one benefit of a telescope being above the atmosphere?", options: ["It can see the universe with incredible sharpness and detect hidden light", "It is cheaper and easier to build", "It can breathe the air better"], answer: 0 }
        ]
      },
      {
        id: "d1213-3",
        title: "How Do People Around the World Celebrate the New Year?",
        level: "★★★",
        genre: "世界情勢",
        text: "As one year ends and another begins, something wonderful happens across the whole planet. All around the world, in almost every country, people pause to mark the arrival of the new year. Yet while the moment is shared, the ways people celebrate it are wonderfully different from place to place.\n\nIn many Western countries, the new year is welcomed at midnight with noise and light. Huge crowds gather to count down the final seconds, and when the clock strikes twelve, the sky fills with bright fireworks, and people cheer, hug, and wish one another a happy new year.\n\nIn Japan, the mood is often quieter and more thoughtful. Families gather, special foods are eaten, and at midnight, temple bells ring slowly to clear away the troubles of the old year. Many people then visit a shrine to pray for good fortune.\n\nIn Spain and some other countries, there is a charming custom of eating twelve grapes, one at each stroke of midnight, for good luck in the twelve months ahead. In other places, people make loud noises to drive away bad spirits, or wear special colours believed to bring luck.\n\nDespite these many differences, something deep is shared. Almost everywhere, the new year is a time to say goodbye to the past, to gather with loved ones, and to hope for better things to come.\n\nSo the new year shows us both our wonderful variety and our common humanity. The customs differ from country to country, but the hope for a happy fresh start unites people everywhere.",
        summaryJa: "世界の人々はどう新年を祝うのかについて。一つの年が終わり別の年が始まるとき、惑星全体で素晴らしいことが起こる。世界中、ほぼすべての国で、人々は立ち止まって新年の到来を記す。だがその瞬間は共有されても、祝い方は場所ごとに見事に異なる。多くの西洋の国では、新年は真夜中に音と光で迎えられる。巨大な人出が最後の数秒を数え、時計が十二時を打つと、空は明るい花火で満ち、人々は歓声を上げ、抱き合い、互いに新年を祝う。日本では、雰囲気はしばしばより静かで思慮深い。家族が集まり、特別な食べ物が食べられ、真夜中には寺の鐘がゆっくり鳴って古い年の煩悩を払う。多くの人はそれから神社を訪ね幸運を祈る。スペインや他のいくつかの国では、十二の葡萄を、真夜中の鐘の一打ごとに一粒食べ、来る十二か月の幸運を願う魅力的な習慣がある。他の場所では、人々は悪霊を追い払うため大きな音を立てたり、幸運をもたらすとされる特別な色を身につけたりする。この多くの違いにもかかわらず、深い何かが共有される。ほぼどこでも、新年は過去に別れを告げ、愛する人と集まり、来るより良いことを願う時だ。新年は、私たちの素晴らしい多様性と共通の人間性の両方を示す。習慣は国ごとに異なるが、幸せな新たな始まりへの希望は、どこの人々も結びつける。",
        quiz: [
          { q: "How is the new year often welcomed in many Western countries?", options: ["At midnight with a countdown, fireworks, and cheering", "By staying completely silent all day", "By sleeping through it"], answer: 0 },
          { q: "What is the Spanish custom mentioned for good luck?", options: ["Eating twelve grapes, one at each stroke of midnight", "Eating twelve cakes at noon", "Planting twelve trees"], answer: 0 },
          { q: "What deep thing is shared across all these different celebrations?", options: ["Saying goodbye to the past and hoping for better things to come", "Using exactly the same customs everywhere", "Refusing to celebrate at all"], answer: 0 }
        ]
      },
      {
        id: "d1213-4",
        title: "Daruma: The Doll of Perseverance",
        level: "★★☆",
        genre: "日本",
        text: "In homes and shops across Japan, especially around the new year, you will often see a curious and charming object: a round, hollow doll, usually painted bright red, with a serious face, a fine moustache, and two large circles where its eyes should be. Strangely, these eye-circles are often left completely blank and white. This is a daruma, one of Japan's most beloved good-luck symbols.\n\nThe daruma is far more than a decoration. It is connected to the idea of working hard to achieve a goal. When a person has an important wish or goal, they buy a daruma and, with a brush, paint in just one of its two blank eyes. This single eye is a promise to themselves, a reminder of the goal they are working towards.\n\nThen the daruma is placed somewhere it can be seen every day. Each time the person looks at its one staring eye, they are reminded of their aim and encouraged to keep trying. Finally, when the goal is at last achieved, there is a happy reward: the person paints in the second eye, completing the daruma's face.\n\nThe daruma also carries a famous message about never giving up. Because it is round and weighted at the bottom, if you push it over, it always rolls back upright. This represents a well-known saying: \"fall down seven times, stand up eight.\"\n\nSo the daruma is a doll of determination. It watches over our goals with its single eye, quietly reminding us to keep going until our wish comes true.",
        summaryJa: "だるま、不屈の人形について。日本中の家や店で、とりわけ新年のころ、不思議で魅力的な品をよく見る。丸くて中空の人形で、たいてい明るい赤に塗られ、真剣な顔、立派な口ひげ、そして目があるべき場所に二つの大きな円がある。奇妙なことに、この目の円はしばしばまったく白紙のまま残される。これがだるまで、日本で最も愛される幸運の象徴の一つだ。だるまは飾り以上のものだ。目標を達成するため懸命に働くという考えに結びつく。重要な願いや目標があるとき、人はだるまを買い、筆でその二つの白紙の目の片方だけを描き入れる。この片目は自分への約束、取り組む目標の思い出させだ。それからだるまは毎日見える所に置かれる。その見つめる片目を見るたび、人は目的を思い出し、努力を続けるよう励まされる。最後に、目標がついに達成されると、幸せな報酬がある。人は二つ目の目を描き入れ、だるまの顔を完成させる。だるまは決して諦めないという有名な教えも帯びる。丸く底が重いので、倒しても必ず起き上がる。これは「七転び八起き」という有名なことわざを表す。だるまは決意の人形だ。片目で私たちの目標を見守り、願いがかなうまで続けるよう静かに思い出させる。",
        quiz: [
          { q: "What does a person do when they first get a daruma with a goal?", options: ["Paint in just one of its two blank eyes as a promise to themselves", "Paint in both eyes at once", "Throw it away"], answer: 0 },
          { q: "When is the second eye painted in?", options: ["When the goal is finally achieved", "On the first day of every month", "Never"], answer: 0 },
          { q: "What saying does the daruma represent, since it always rolls back upright?", options: ["\"Fall down seven times, stand up eight\"", "\"Look before you leap\"", "\"Better late than never\""], answer: 0 }
        ]
      },
      {
        id: "d1213-5",
        title: "How Does Our Sense of Taste Work?",
        level: "★★☆",
        genre: "科学・カルチャー",
        text: "Biting into a sweet, juicy peach or a slice of sour lemon creates an instant, powerful sensation on your tongue. This is your sense of taste at work, one of the ways your body explores the world and, importantly, checks the food you eat. But how does your tongue actually tell the difference between sweet, salty, and sour?\n\nThe secret lies in thousands of tiny structures on your tongue called taste buds. Although they are too small to see easily, your tongue is covered with them. Each taste bud contains special cells that can detect the chemicals in your food once it is mixed with your saliva.\n\nFor a long time, people believed there were four basic tastes: sweet, salty, sour, and bitter. Today, scientists recognise a fifth basic taste as well, called umami, which is a savoury, meaty taste found in foods like cheese and soup. When you eat, your taste buds detect which of these basic tastes are present and send signals to your brain, which combines them into the flavour you experience.\n\nHere is a surprising fact: much of what we call taste is actually smell. Your sense of taste and your sense of smell work closely together. This is why, when you have a bad cold and your nose is blocked, food can suddenly seem to have very little flavour.\n\nSo your sense of taste works through tiny taste buds that detect the basic tastes and report to the brain. Together with smell, it turns every meal into a rich experience.",
        summaryJa: "味覚はどう働くのかについて。甘く汁気の多い桃や、酸っぱいレモンの一切れをかじると、舌に即座の強い感覚が生まれる。これが働いている味覚で、体が世界を探り、そして重要なことに、食べる食べ物を確かめる方法の一つだ。だが舌は実際どうやって、甘い・塩辛い・酸っぱいの違いを分かるのか。秘密は、舌にある味蕾と呼ばれる何千もの小さな構造にある。簡単には見えないほど小さいが、舌はそれで覆われている。各味蕾には、食べ物が唾液と混ざると、その中の化学物質を感知できる特別な細胞がある。長い間、人々は四つの基本の味があると信じていた。甘味・塩味・酸味・苦味だ。今日、科学者は五つ目の基本の味も認め、うま味と呼ばれる。チーズやスープのような食べ物にある、風味豊かでこくのある味だ。食べるとき、味蕾はこの基本の味のどれがあるか感知し、脳に信号を送り、脳がそれらを、あなたが感じる風味に組み合わせる。意外な事実がある。私たちが味と呼ぶものの多くは、実は匂いだ。味覚と嗅覚は密に協力して働く。だからひどい風邪で鼻が詰まると、食べ物が急にほとんど風味がないように思えることがある。味覚は、基本の味を感知し脳に報告する小さな味蕾を通じて働く。嗅覚とともに、あらゆる食事を豊かな経験に変える。",
        quiz: [
          { q: "What are the tiny structures on the tongue that detect taste called?", options: ["Taste buds", "Blood vessels", "Muscles"], answer: 0 },
          { q: "What is the fifth basic taste that scientists now recognise?", options: ["Umami, a savoury taste found in foods like cheese and soup", "A spicy taste", "A cold taste"], answer: 0 },
          { q: "Why does food seem to have little flavour when you have a blocked nose?", options: ["Taste and smell work closely together, and smell is blocked", "The tongue stops working in winter", "Food loses all its chemicals"], answer: 0 }
        ]
      }
    ]
    },
    {
    date: "2026-12-12",
    passages: [
      {
        id: "d1212-1",
        title: "What Is Profit?",
        level: "★★☆",
        genre: "ビジネス",
        text: "Why do people start businesses? There are many reasons, but for most companies, one goal is essential: to make a profit. Profit is one of the most important ideas in all of business, and understanding it is simple once you see how it works.\n\nProfit is the money a business has left over after it has paid for all of its costs. Imagine a small bakery. Each day, it earns money by selling bread and cakes. This money coming in is called revenue. But the bakery also has to spend money: on flour and sugar, on the wages of its workers, on electricity, and on rent for the shop. These are its costs.\n\nProfit is simply what remains when you take the costs away from the revenue. If the bakery earns 1,000 in a day but spends 700 on all its costs, its profit is 300. If, however, the costs are higher than the revenue, the business makes a loss, which is the opposite of a profit.\n\nWhy does profit matter so much? Profit is what allows a business to survive and grow. A company can use its profit to pay its owners, to save for hard times, or to invest in becoming bigger and better, perhaps by opening a new shop or buying better equipment.\n\nA business that never makes a profit cannot last for long.\n\nSo profit is the reward that is left after all the bills are paid. It is the lifeblood that keeps a business alive and gives it the means to grow.",
        summaryJa: "利益とは何かについて。なぜ人は商いを始めるのか。理由は多いが、ほとんどの会社にとって、一つの目標が不可欠だ。利益を上げることだ。利益は商い全体で最も重要な考えの一つで、どう働くか分かれば理解は単純だ。利益とは、商いがすべての費用を払った後に残るお金だ。小さなパン屋を想像しよう。毎日、パンや菓子を売ってお金を稼ぐ。この入ってくるお金を収益という。だがパン屋はお金を使いもせねばならない。小麦粉や砂糖に、働く人の賃金に、電気に、店の家賃に。これが費用だ。利益は単に、収益から費用を引いて残るものだ。パン屋が一日に1,000稼ぎ、すべての費用に700使えば、利益は300だ。だが費用が収益より高ければ、商いは損失を出し、それは利益の逆だ。なぜ利益はそれほど大切なのか。利益は、商いが生き延び成長できるようにするものだ。会社は利益を、持ち主に払うのに、苦しい時に備えて蓄えるのに、あるいはより大きくより良くなる投資に使える。おそらく新しい店を開いたり、より良い設備を買ったりして。決して利益を上げない商いは長く続けない。利益は、すべての勘定を払った後に残る報酬だ。商いを生かし続け、成長する手段を与える命の血だ。",
        quiz: [
          { q: "What is profit?", options: ["The money left over after a business pays all its costs", "The total money coming in before any costs", "A kind of tax"], answer: 0 },
          { q: "If a bakery earns 1,000 but spends 700 on costs, what is its profit?", options: ["300", "1,000", "700"], answer: 0 },
          { q: "Why does profit matter so much?", options: ["It allows a business to survive and grow", "It makes a business close down", "It has no real use"], answer: 0 }
        ]
      },
      {
        id: "d1212-2",
        title: "How Does a Lock and Key Work?",
        level: "★★☆",
        genre: "テクノロジー",
        text: "Every day we trust locks to keep our homes, our bicycles, and our valuables safe. We slide in a key, give it a turn, and the lock opens as if by magic, yet the wrong key will not work at all. How does a simple metal lock know the difference between the right key and the wrong one?\n\nThe most common type of lock contains a clever system of small pins. Inside the lock is a round part called the plug, which must turn in order to open the lock. But the plug is held still by a set of small metal pins of different lengths, which drop down and block it from turning. As long as these pins are in the way, the plug cannot move, and the door stays locked.\n\nHere is where the key comes in. If you look closely at a key, you will see that its top edge is cut into a jagged shape of different heights. When you push the correct key into the lock, these bumps and dips push each pin up by exactly the right amount. When every pin is lifted to precisely the correct height, they all line up and clear the way, allowing the plug to turn freely and the lock to open.\n\nA wrong key has the wrong pattern of bumps. It lifts the pins to the wrong heights, so they still block the plug, and the lock will not turn.\n\nSo a lock and key work like a tiny, precise puzzle. Only the key with exactly the right shape can solve it and open the lock.",
        summaryJa: "錠と鍵の仕組みについて。毎日、私たちは家・自転車・貴重品を守るため錠を信頼する。鍵を差し込み、回すと、まるで魔法のように錠が開く。だが間違った鍵はまったく働かない。単純な金属の錠は、どうやって正しい鍵と間違った鍵の違いを知るのか。最も一般的な種類の錠は、小さなピンの巧妙な仕組みを含む。錠の中にはプラグと呼ばれる丸い部分があり、錠を開けるには回らねばならない。だがプラグは、異なる長さの小さな金属のピンの組に静止させられ、それが落ちて回転を妨げる。このピンが邪魔している限り、プラグは動けず、扉は施錠されたままだ。ここで鍵が登場する。鍵をよく見ると、その上の縁が異なる高さのぎざぎざの形に切られているのが分かる。正しい鍵を錠に押し込むと、この凸凹が各ピンをちょうど正しい分だけ押し上げる。すべてのピンが正確に正しい高さに持ち上げられると、みな一直線に並んで道を開け、プラグが自由に回り、錠が開く。間違った鍵は凸凹の型が違う。ピンを間違った高さに持ち上げるので、なおプラグを妨げ、錠は回らない。錠と鍵は小さく精密なパズルのように働く。ちょうど正しい形の鍵だけがそれを解き、錠を開けられる。",
        quiz: [
          { q: "What holds the plug still so the lock stays closed?", options: ["A set of small metal pins of different lengths", "A drop of glue", "A tiny battery"], answer: 0 },
          { q: "What does the correct key do to the pins?", options: ["It pushes each pin up to exactly the right height so they line up", "It melts the pins", "It removes the pins completely"], answer: 0 },
          { q: "Why does a wrong key fail to open the lock?", options: ["It lifts the pins to the wrong heights, so they still block the plug", "It is too heavy to turn", "It is the wrong colour"], answer: 0 }
        ]
      },
      {
        id: "d1212-3",
        title: "How Does International Mail Work?",
        level: "★★★",
        genre: "世界情勢",
        text: "Imagine writing a letter and posting it in a small box on your street. A week or two later, that same letter is delivered to a friend living on the other side of the world, in a completely different country. This everyday miracle happens millions of times a day, and it only works because the countries of the world cooperate in a remarkable way.\n\nAt first, there seems to be a problem. Each country has its own postal service, its own stamps, and its own language. How can a letter posted in one country be understood and delivered by a totally separate postal system in another?\n\nThe answer is international cooperation. Long ago, the nations of the world agreed to work together on mail. They created shared rules so that almost every country's post office agrees to accept, carry, and deliver letters coming from other countries.\n\nSo when you post an international letter, your own country's postal service collects it and carries it to the border. There, it is handed over to the destination country's postal service, which takes responsibility for the final delivery, carrying it the last distance to your friend's door.\n\nThe stamp you buy helps pay for this whole journey, and countries have systems to share these costs fairly between them.\n\nBecause of this quiet agreement, a letter can pass smoothly from the hands of one nation's postal workers into another's.\n\nSo international mail is a beautiful example of global teamwork, a worldwide chain of trust that carries our words and parcels across every border on Earth.",
        summaryJa: "国際郵便はどう働くのかについて。手紙を書き、通りの小さな箱に投函すると想像しよう。一、二週間後、その同じ手紙が、世界の反対側、まったく異なる国に住む友人に届けられる。この日常の奇跡は毎日何百万回も起こり、それは世界の国々が見事な仕方で協力してのみ働く。初めは、問題があるように見える。どの国も独自の郵便事業、独自の切手、独自の言語を持つ。ある国で投函された手紙を、別の国のまったく別個の郵便の仕組みが、どう理解し届けられるのか。答えは国際協力だ。昔、世界の国々は郵便で協力することに合意した。共有の規則を作り、ほぼすべての国の郵便局が、他国から来る手紙を受け取り、運び、届けることに同意する。だから国際郵便を投函すると、自国の郵便事業がそれを集め、国境まで運ぶ。そこで宛先国の郵便事業に引き渡され、最後の配達の責任を負い、友人の戸口まで最後の距離を運ぶ。買う切手は、この旅全体の費用を払う助けになり、国々はこの費用を互いに公平に分ける仕組みを持つ。この静かな合意のおかげで、手紙は一つの国の郵便職員の手から別の国の手へ滑らかに渡れる。国際郵便は世界的な協働の美しい例で、私たちの言葉と小包を地球のあらゆる国境を越えて運ぶ、世界規模の信頼の鎖だ。",
        quiz: [
          { q: "Why is it surprising that international mail works?", options: ["Each country has its own postal service, stamps, and language", "Letters can walk by themselves", "Every country shares one post office"], answer: 0 },
          { q: "What makes international mail possible?", options: ["Countries agreed on shared rules to accept and deliver each other's mail", "One country delivers all the world's mail", "Letters are carried only by travellers"], answer: 0 },
          { q: "Who makes the final delivery to your friend's door?", options: ["The destination country's postal service", "Your own country's postal service", "The friend themselves"], answer: 0 }
        ]
      },
      {
        id: "d1212-4",
        title: "Origami: The Art of Paper Folding",
        level: "★★☆",
        genre: "日本",
        text: "Take a simple square of paper. With nothing but careful folding, no scissors and no glue, it can be transformed into a graceful crane, a leaping frog, or a delicate flower. This beautiful art of folding paper is called origami, and it is one of Japan's most charming and well-loved traditions.\n\nThe word origami comes from two Japanese words meaning \"folding\" and \"paper.\" The rules are simple but strict: you start with a flat piece of paper, usually a square, and create your design using only folds. A skilled folder can make astonishingly detailed shapes, from simple animals to complex dragons, all from one uncut sheet.\n\nOrigami is enjoyed by people of all ages in Japan, and it is often one of the first crafts that children learn. It is far more than just play, however. Folding origami teaches patience, care, and the ability to follow steps in the right order. It also helps develop clever fingers and a good sense of shapes.\n\nThe most famous origami model of all is the paper crane. In Japan, the crane is a symbol of good luck and long life. There is a well-known belief that a person who folds a thousand paper cranes may be granted a wish, and strings of colourful cranes are often made as a heartfelt sign of hope.\n\nToday, origami is loved all around the world.\n\nSo origami is proof that great beauty can come from the simplest things. With patience and a single square of paper, anyone can create a small work of art.",
        summaryJa: "折り紙、紙を折る芸術について。単純な一枚の四角い紙を取ろう。はさみも糊も使わず、丁寧に折るだけで、優美な鶴、跳ねる蛙、繊細な花に変えられる。この美しい紙を折る芸術を折り紙といい、日本の最も魅力的で愛される伝統の一つだ。折り紙という語は、「折る」と「紙」を意味する二つの日本語から来る。規則は単純だが厳格だ。平らな紙、たいてい四角から始め、折りだけで意匠を作る。熟練した折り手は、単純な動物から複雑な竜まで、驚くほど精巧な形を、一枚の切らない紙から作れる。折り紙は日本であらゆる年齢の人に楽しまれ、しばしば子どもが最初に学ぶ工作の一つだ。だが単なる遊びをはるかに超える。折り紙を折ることは、忍耐・心遣い・正しい順に手順を追う力を教える。器用な指と形の良い感覚を育てる助けにもなる。最も有名な折り紙の型は折り鶴だ。日本で鶴は幸運と長寿の象徴だ。千羽の折り鶴を折る人は願いがかなうかもしれないという有名な言い伝えがあり、色とりどりの鶴の連なりがしばしば心からの希望のしるしとして作られる。今日、折り紙は世界中で愛される。折り紙は、最も単純なものから大きな美が生まれうる証だ。忍耐と一枚の四角い紙があれば、誰でも小さな芸術作品を作れる。",
        quiz: [
          { q: "What are the rules of origami?", options: ["Start with a piece of paper and create a design using only folds, no scissors or glue", "Cut the paper into many pieces", "Use glue and paint only"], answer: 0 },
          { q: "What skills does folding origami teach?", options: ["Patience, care, and following steps in the right order", "Running fast", "Shouting loudly"], answer: 0 },
          { q: "What is the paper crane a symbol of in Japan?", options: ["Good luck and long life", "Bad weather", "Hunger"], answer: 0 }
        ]
      },
      {
        id: "d1212-5",
        title: "Why Does Ice Float?",
        level: "★★☆",
        genre: "科学・カルチャー",
        text: "Drop an ice cube into a glass of water, and it floats. Look at a frozen pond in winter, and you will see a solid layer of ice sitting on top of the liquid water below. We see this so often that it seems completely normal. But it is actually very strange, and understanding why reveals one of water's most unusual and important secrets.\n\nNormally, when a liquid becomes a solid, it gets denser and heavier, and the solid form sinks. Most substances behave this way. So we might expect ice, the solid form of water, to be heavier than liquid water and to sink to the bottom. Yet ice does the opposite: it floats.\n\nThe reason is that water is unusual. When water freezes into ice, its tiny particles arrange themselves into a special open pattern that actually takes up more space than the liquid. Because the same amount of water now fills more space as ice, the ice is lighter, or less dense, than the water around it. And anything less dense than water will float.\n\nThis strange behaviour is incredibly important for life. In winter, because ice floats, it forms a layer on top of a lake or pond, not the bottom. This floating ice acts like a blanket, keeping the water below from freezing solid. This allows fish and other creatures to survive the winter in the liquid water beneath the ice.\n\nSo ice floats because frozen water takes up more space and becomes lighter, a small, strange fact that helps keep life safe through the cold.",
        summaryJa: "なぜ氷は浮くのかについて。氷の塊を水の入ったコップに落とすと、浮く。冬の凍った池を見ると、下の液体の水の上に固い氷の層が乗っているのが見える。あまりによく見るので、まったく普通に思える。だが実はとても奇妙で、なぜかを理解すると、水の最も珍しく重要な秘密の一つが明らかになる。普通、液体が固体になると、より密に重くなり、固体の形は沈む。ほとんどの物質はこう振る舞う。だから水の固体の形である氷は、液体の水より重く、底に沈むと思うかもしれない。だが氷は逆をする。浮くのだ。理由は、水が珍しいからだ。水が凍って氷になると、その小さな粒が、実は液体より多くの場所を取る特別な開いた型に自らを並べる。同じ量の水が今や氷としてより多くの場所を満たすので、氷は周りの水より軽い、つまり密度が低い。そして水より密度の低いものは何でも浮く。この奇妙な振る舞いは生命にとって信じがたく重要だ。冬、氷が浮くので、湖や池の底でなく上に層を作る。この浮く氷は毛布のように働き、下の水が固く凍るのを防ぐ。これが魚やその他の生き物が、氷の下の液体の水の中で冬を生き延びることを可能にする。氷が浮くのは、凍った水がより多くの場所を取り軽くなるからで、寒さの間、生命を安全に保つ助けになる、小さく奇妙な事実だ。",
        quiz: [
          { q: "What do most substances do when they turn from liquid to solid?", options: ["They get denser and the solid form sinks", "They always float", "They disappear"], answer: 0 },
          { q: "Why does ice float on water?", options: ["Frozen water takes up more space, so ice is less dense than water", "Ice is heavier than water", "Ice is pushed up by fish"], answer: 0 },
          { q: "Why is floating ice important for life?", options: ["It acts like a blanket, keeping the water below from freezing solid", "It makes the whole pond freeze faster", "It has no effect on living things"], answer: 0 }
        ]
      }
    ]
    },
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
    }
  ] };
