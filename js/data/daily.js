/* デイリー配信リーディング
 * 毎朝の自動ルーチンがこのファイルを丸ごと上書き生成する（直近 7 日分を保持）。
 * days は日付降順。各 day = { date: "YYYY-MM-DD", passages: [readingPassages と同スキーマ + genre] }
 * このファイル以外は手書きデータであり、ルーチンは触らない。
 */
window.KE_DATA = window.KE_DATA || {};

KE_DATA.dailyReading = { days: [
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
    }
  ] };
