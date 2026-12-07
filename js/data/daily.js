/* デイリー配信リーディング
 * 毎朝の自動ルーチンがこのファイルを丸ごと上書き生成する（直近 7 日分を保持）。
 * days は日付降順。各 day = { date: "YYYY-MM-DD", passages: [readingPassages と同スキーマ + genre] }
 * このファイル以外は手書きデータであり、ルーチンは触らない。
 */
window.KE_DATA = window.KE_DATA || {};

KE_DATA.dailyReading = { days: [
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
    },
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
    }
  ] };
