/* デイリー配信リーディング
 * 毎朝の自動ルーチンがこのファイルを丸ごと上書き生成する（直近 7 日分を保持）。
 * days は日付降順。各 day = { date: "YYYY-MM-DD", passages: [readingPassages と同スキーマ + genre] }
 * このファイル以外は手書きデータであり、ルーチンは触らない。
 */
window.KE_DATA = window.KE_DATA || {};

KE_DATA.dailyReading = { days: [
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
    },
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
    }
  ] };
