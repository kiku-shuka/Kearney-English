/* デイリー配信リーディング
 * 毎朝の自動ルーチンがこのファイルを丸ごと上書き生成する（直近 7 日分を保持）。
 * days は日付降順。各 day = { date: "YYYY-MM-DD", passages: [readingPassages と同スキーマ + genre] }
 * このファイル以外は手書きデータであり、ルーチンは触らない。
 */
window.KE_DATA = window.KE_DATA || {};

KE_DATA.dailyReading = { days: [
    {
    date: "2026-12-31",
    passages: [
      {
        id: "d1231-1",
        title: "Why Do Companies Set Goals?",
        level: "★★☆",
        genre: "ビジネス",
        text: "At the start of a new year, many companies set goals for the months ahead. A goal is something that a business wants to achieve, such as selling more products, opening a new shop, or making customers happier. Setting clear goals is an important part of running a successful company.\n\nGoals help a company decide what to do each day. Without a goal, workers might feel lost, unsure of what is most important. With a clear goal, everyone can point their effort in the same direction. For example, if a company's goal is to serve customers faster, each team can think about how its own work supports that aim.\n\nGood goals are usually clear and possible to measure. Saying 'we want to do better' is too vague. Saying 'we want to answer every customer email within one day' is much stronger, because the company can check whether it has succeeded.\n\nGoals also help people stay motivated. When a team reaches a goal, members feel proud and encouraged to try again. If a goal is missed, the company can study what went wrong and make a better plan next time.\n\nMany businesses review their goals at the end of the year. They look back at what they achieved and set fresh goals for the year to come. In this way, goals act like a map, guiding a company forward and helping it grow step by step.",
        summaryJa: "新年の初めに、多くの会社がその先の目標を立てます。目標とは、もっと商品を売る、新しい店を開く、顧客の満足度を上げるなど、会社が達成したいことです。明確な目標を立てることは、会社をうまく経営するうえで大切です。目標があると、社員は毎日何をすべきか判断でき、全員が同じ方向に力を向けられます。よい目標はふつう明確で、測れるものです。「もっと良くしたい」では曖昧ですが、「すべての顧客メールに一日以内に返信する」は達成できたか確認できるので強い目標です。目標は人のやる気も高めます。多くの会社は年末に目標を振り返り、新しい一年の目標を立てます。目標は地図のように会社を前へ導きます。",
        quiz: [
          { q: "What is a goal for a business?", options: ["Something the business wants to achieve", "A kind of tax", "A type of machine"], answer: 0 },
          { q: "Why is a clear, measurable goal better than a vague one?", options: ["The company can check whether it has succeeded", "It costs more money", "It is harder to understand"], answer: 0 },
          { q: "When do many businesses review their goals?", options: ["At the end of the year", "Never", "Only when they close down"], answer: 0 }
        ]
      },
      {
        id: "d1231-2",
        title: "How Does a Touchscreen Work?",
        level: "★★☆",
        genre: "テクノロジー",
        text: "Touchscreens are all around us. We use them on phones, tablets, ticket machines, and even in cars. With a simple tap or swipe of a finger, we can open apps, type messages, and move pictures. But how does the screen know exactly where we are touching?\n\nMost modern phones use a type called a capacitive touchscreen. The screen is covered with a thin, clear layer that can hold a small amount of electricity. The human body also carries a tiny electric charge. When your finger touches the screen, it changes the electricity at that exact spot.\n\nSensors around the screen notice this change and quickly work out the position of your finger. The phone then decides what you wanted to do, such as press a button or scroll down. All of this happens in less than a second, so the screen feels as if it responds instantly.\n\nThis is also why these screens often do not work well when you wear thick gloves. The glove blocks the electric charge of your finger, so the screen cannot feel your touch. Special gloves with a thin tip are made to solve this problem.\n\nTouchscreens have changed the way we use machines. In the past, we needed many buttons, but now a single smooth screen can become a keyboard, a map, or a game. It is a simple idea that has quietly reshaped the devices we use every day.",
        summaryJa: "タッチスクリーンは私たちの身の回りにあふれています。スマホやタブレット、券売機、車にも使われ、指で軽く触れたりなぞったりするだけでアプリを開いたり文字を入力したりできます。多くのスマホは「静電容量式」と呼ばれる方式を使います。画面はわずかな電気をためられる薄く透明な層で覆われています。人の体もごく小さな電気を帯びており、指が触れるとその場所の電気が変化します。画面の周りのセンサーがこの変化を感じ取り、指の位置を素早く計算して、ボタンを押すなどの動作を判断します。これが一秒もかからず起こるため、すぐ反応するように感じます。厚い手袋では指の電気が遮られてうまく反応しないのもこのためです。タッチスクリーンは機械の使い方を大きく変えました。",
        quiz: [
          { q: "What type of touchscreen do most modern phones use?", options: ["A capacitive touchscreen", "A paper screen", "A wooden screen"], answer: 0 },
          { q: "What happens when your finger touches the screen?", options: ["It changes the electricity at that spot", "It heats the whole phone", "It makes a loud sound"], answer: 0 },
          { q: "Why do touchscreens often not work with thick gloves?", options: ["The glove blocks the electric charge of your finger", "The glove is too colourful", "Gloves turn off the phone"], answer: 0 }
        ]
      },
      {
        id: "d1231-3",
        title: "What Is a Calendar?",
        level: "★★★",
        genre: "世界情勢",
        text: "As one year ends and another begins, people everywhere look at their calendars. A calendar is a system for organising time into days, weeks, months, and years. It helps us plan our lives, remember important dates, and understand the changing seasons. But the calendar we use today took thousands of years to develop.\n\nLong ago, people watched the sky to measure time. They noticed that the sun rose and set each day, that the moon changed shape about every month, and that the seasons returned each year. Early calendars were based on the moon, the sun, or both. However, these natural cycles do not fit together neatly, which made early calendars difficult to keep accurate.\n\nThe calendar used in most of the world today is called the Gregorian calendar. It has twelve months and 365 days, with an extra day added every four years. This extra day, in a 'leap year,' keeps the calendar in step with the Earth's journey around the sun.\n\nNot every culture uses the same calendar, though. Many countries also follow traditional calendars for festivals and religious events. Because of this, the New Year does not begin on the same day everywhere. Some cultures welcome it in spring or at another time of year.\n\nA calendar may seem simple, but it is one of humanity's most useful inventions. It connects people across the world, letting us share plans, mark history, and count the days together.",
        summaryJa: "一年が終わり新しい年が始まるとき、人々はカレンダーを見ます。カレンダーは、時間を日・週・月・年に整理する仕組みで、生活の計画や大切な日の記憶、季節の移り変わりの理解に役立ちます。しかし今日のカレンダーは、完成までに何千年もかかりました。昔、人々は空を見て時間を測り、太陽や月、季節の巡りに気づきました。初期のカレンダーは月や太陽に基づきましたが、これらの自然の周期はきれいに合わないため、正確に保つのは難しいものでした。現在、世界の多くで使われるのはグレゴリオ暦で、12か月365日、4年ごとに1日を加える「うるう年」があります。文化によって伝統的な暦も使われ、新年が始まる日は世界で同じではありません。カレンダーは人類の最も役立つ発明の一つです。",
        quiz: [
          { q: "What is a calendar?", options: ["A system for organising time into days, weeks, months, and years", "A type of clock with no numbers", "A kind of map"], answer: 0 },
          { q: "What did people watch long ago to measure time?", options: ["The sun, the moon, and the seasons", "The traffic", "The television"], answer: 0 },
          { q: "Why is an extra day added in a leap year?", options: ["To keep the calendar in step with the Earth's journey around the sun", "To make the year shorter", "To remove a month"], answer: 0 }
        ]
      },
      {
        id: "d1231-4",
        title: "Kohaku: Japan's New Year's Eve Song Festival",
        level: "★★☆",
        genre: "日本",
        text: "On the evening of the thirty-first of December, many families in Japan gather around the television to watch a famous music show. This programme is often called Kohaku, and it has been a New Year's Eve tradition for a very long time.\n\nIn the show, many of the most popular singers and groups of the year perform one after another. The name Kohaku means 'red and white,' because the performers are divided into two teams. The red team and the white team take turns singing, and at the end, the audience and judges decide which team has won. This friendly contest adds extra excitement to the night.\n\nFor many people, watching Kohaku is a warm and relaxing way to spend the last hours of the year. Families sit together, enjoy food, and talk about their favourite performances. Grandparents, parents, and children often watch the same show, even if they like different singers.\n\nThe programme usually finishes just before midnight. After it ends, many people turn to the sound of temple bells or go out to visit a shrine, moving smoothly from one tradition to the next.\n\nAlthough younger people today have many other ways to enjoy music, Kohaku remains a special part of New Year's Eve for millions. It brings families together and marks the quiet, happy moment when one year gently turns into the next.",
        summaryJa: "12月31日の夜、日本では多くの家庭がテレビの前に集まって有名な音楽番組を見ます。この番組はよく「紅白」と呼ばれ、長年にわたる大晦日の伝統です。番組では、その年の人気歌手やグループが次々と歌います。「紅白」は紅組と白組の二つのチームに分かれて交互に歌い、最後に観客や審査員がどちらが勝ったかを決める、和やかな対抗戦です。多くの人にとって、紅白を見ることは一年の最後の時間を温かく過ごす方法で、家族で食べ物を楽しみ、好きな歌の話をします。番組は深夜前に終わり、その後は除夜の鐘を聞いたり神社へお参りに出かけたりと、次の伝統へ移っていきます。若い世代には音楽の楽しみ方が多くありますが、紅白は今も特別な存在です。",
        quiz: [
          { q: "When is Kohaku shown?", options: ["On the evening of December 31", "On a summer morning", "Every Monday"], answer: 0 },
          { q: "What does the name Kohaku mean?", options: ["'Red and white,' for the two teams", "'Loud music'", "'New shoes'"], answer: 0 },
          { q: "What do many people do after the programme ends?", options: ["Listen to temple bells or visit a shrine", "Start work immediately", "Go swimming in the sea"], answer: 0 }
        ]
      },
      {
        id: "d1231-5",
        title: "How Do Fireworks Work?",
        level: "★★☆",
        genre: "科学・カルチャー",
        text: "In many countries, people welcome the New Year with brilliant fireworks that fill the night sky with colour. Fireworks are beautiful, but they are also clever pieces of science. Each burst of light and sound is the result of careful planning.\n\nA firework is a tube packed with special powder. Inside, there are small balls called 'stars,' which contain the chemicals that create colour. There is also gunpowder, which makes the firework shoot up into the sky and then burst apart.\n\nWhen the firework is lit, the gunpowder at the bottom pushes it high into the air. A second part then burns and makes the firework explode. The heat makes the stars burn brightly, sending light in all directions. This is what we see as the glowing shapes high above us.\n\nThe colours come from different chemicals. For example, one chemical can make red light, another can make green, and others make blue or gold. By mixing these chemicals and arranging the stars in patterns, experts can create circles, flowers, and many other shapes.\n\nThe loud bang we hear comes from the sudden burst of gas and energy. Because light travels much faster than sound, we usually see the firework first and hear it a moment later.\n\nFireworks have been enjoyed for hundreds of years. They remain a joyful way to celebrate special moments, turning simple chemistry into a shared feeling of wonder.",
        summaryJa: "多くの国で、人々は夜空を彩る美しい花火で新年を迎えます。花火は美しいだけでなく、巧みな科学の産物でもあります。花火は特別な火薬を詰めた筒で、中には色を作る化学物質が入った「星」と呼ばれる小さな玉と、空へ打ち上げて破裂させる火薬が入っています。火をつけると、下の火薬が花火を高く押し上げ、次の部分が燃えて破裂します。熱で星が明るく燃え、光が四方に広がり、空に輝く形として見えます。色はさまざまな化学物質によるもので、赤・緑・青・金などを作り分け、星を並べて円や花の形を作ります。大きな音は気体とエネルギーの急な放出によるものです。光は音より速いため、ふつう先に見えて少し遅れて音が聞こえます。花火は何百年も楽しまれてきました。",
        quiz: [
          { q: "What are the small balls inside a firework called?", options: ["Stars", "Seeds", "Coins"], answer: 0 },
          { q: "What makes the firework shoot up into the sky?", options: ["Gunpowder at the bottom", "A strong wind only", "A magnet"], answer: 0 },
          { q: "Why do we usually see a firework before we hear it?", options: ["Light travels much faster than sound", "Sound comes first always", "The firework is silent"], answer: 0 }
        ]
      }
    ]
  },
    {
    date: "2026-12-30",
    passages: [
      {
        id: "d1230-1",
        title: "Why Do Companies Advertise?",
        level: "★★☆",
        genre: "ビジネス",
        text: "Advertising is everywhere. We see it on television, on websites, on posters in the street, and even on the clothes we wear. But why do companies spend so much money on advertising?\n\nThe main reason is simple: companies want people to know about their products. A business may make an excellent product, but if no one has heard of it, no one will buy it. Advertising tells people that the product exists, explains what it does, and tries to make it look attractive.\n\nAdvertising also helps a company stand out from others. Many businesses sell similar things, such as shoes, phones, or drinks. Through clever advertising, a company tries to show why its own product is special, perhaps because it is cheaper, stronger, or more stylish than the rest.\n\nAnother goal is to build trust and memory. When people see the same name many times, they start to feel that they know the company. Later, in a shop, they may choose the brand they remember rather than one they have never seen.\n\nOf course, advertising can sometimes make products seem better than they really are. Wise shoppers learn to think carefully and not believe every claim. Still, when it is honest, advertising gives useful information and helps people find what they need.\n\nFor companies, good advertising can mean the difference between success and failure. It is one of the most important tools a business has to reach its customers.",
        summaryJa: "広告はどこにでもあります。テレビやウェブサイト、街のポスター、さらには着る服にまで見られます。会社が広告に多くのお金をかける主な理由は単純で、人々に自社の製品を知ってもらいたいからです。よい製品でも、知られていなければ買ってもらえません。広告は製品の存在や働きを伝え、魅力的に見せようとします。また、似た商品を売る会社が多い中で、自社製品の特別さ（安い・丈夫・おしゃれなど）を示して目立たせる役割もあります。同じ名前を何度も見ると親しみがわき、店で見覚えのあるブランドを選びやすくなります。広告は実際より良く見せることもあるため、賢い買い物客は慎重に考えます。正直な広告は役立つ情報を与え、会社にとって顧客に届く大切な手段です。",
        quiz: [
          { q: "What is the main reason companies advertise?", options: ["To let people know about their products", "To hide their products", "To pay more taxes"], answer: 0 },
          { q: "How does advertising help a company stand out?", options: ["By showing why its product is special", "By copying every other company exactly", "By closing its shops"], answer: 0 },
          { q: "What do wise shoppers do about advertising?", options: ["Believe every single claim", "Think carefully and not believe every claim", "Never buy anything at all"], answer: 1 }
        ]
      },
      {
        id: "d1230-2",
        title: "How Does GPS Find Your Location?",
        level: "★★☆",
        genre: "テクノロジー",
        text: "When a map on your phone shows a small dot and says 'you are here,' it is using a system called GPS. GPS stands for Global Positioning System, and it helps people find their location almost anywhere on Earth.\n\nGPS works with a group of satellites that travel around the Earth high above us. These satellites constantly send out radio signals. Each signal includes the exact time it was sent and where the satellite is. Your phone, car, or watch has a small receiver that listens for these signals.\n\nTo find your position, your device needs signals from several satellites at once. By measuring how long each signal took to arrive, the device can work out how far away each satellite is. When it combines the distances from several satellites, it can calculate exactly where you are standing. This can be accurate to just a few metres.\n\nGPS is used for many things. Drivers use it to follow roads, ships and planes use it to travel safely, and farmers use it to guide their machines. Many apps also use GPS to show nearby shops or to track a running route.\n\nOne interesting fact is that GPS was first built for the military, but today anyone with a phone can use it for free. Because it quietly works in the background, many people rarely think about the satellites far above them that make it all possible.",
        summaryJa: "地図アプリが「現在地」を小さな点で示すとき、GPSという仕組みが使われています。GPSは全地球測位システムの略で、地球上のほぼどこでも位置を知るのに役立ちます。GPSは地球の上空を回る複数の衛星を使います。衛星は、送った正確な時刻と自分の位置を含む電波を絶えず発信します。スマホや車、時計の中の小さな受信機がこの信号を受け取ります。位置を求めるには同時に複数の衛星からの信号が必要で、信号が届くまでの時間から各衛星までの距離を計算し、それらを組み合わせて現在地を数メートルの精度で割り出します。GPSは運転や船・飛行機の航行、農業機械の誘導などに使われます。もとは軍事用でしたが、今は誰でも無料で使えます。",
        quiz: [
          { q: "What does GPS use to help find your location?", options: ["Satellites that send radio signals", "Underground cables only", "Printed paper maps"], answer: 0 },
          { q: "How does a device work out how far away a satellite is?", options: ["By measuring how long the signal took to arrive", "By weighing the satellite", "By counting the stars"], answer: 0 },
          { q: "What is one interesting fact about GPS?", options: ["It was first built for the military", "It only works at night", "It needs no satellites"], answer: 0 }
        ]
      },
      {
        id: "d1230-3",
        title: "Why Are There So Many Languages in the World?",
        level: "★★★",
        genre: "世界情勢",
        text: "There are thousands of languages spoken around the world today. Some, like English, Chinese, and Spanish, are used by hundreds of millions of people. Others are spoken by only a few hundred people in a single village. Why does the world have so many different languages?\n\nThe main reason is history and distance. Long ago, groups of people lived far apart, separated by mountains, seas, or deserts. With little contact between them, each group slowly developed its own way of speaking. Over many centuries, small changes added up, and separate languages were born. This is similar to how a single large family can spread out and change over generations.\n\nLanguages also carry culture. A language holds a people's stories, songs, jokes, and ways of thinking. When you learn a language, you also learn something about how its speakers see the world. For this reason, many communities feel proud of their language and work hard to keep it alive.\n\nSadly, many languages are now in danger. When young people move to cities and use a more common language for school and work, smaller languages can slowly disappear. Experts say that a language dies somewhere in the world every few weeks.\n\nSome people are now trying to protect these languages by recording them, teaching them to children, and writing them down. They believe that every language is a treasure, carrying knowledge and history that cannot be replaced once it is gone.",
        summaryJa: "今日、世界では何千もの言語が話されています。英語・中国語・スペイン語のように数億人が使うものもあれば、一つの村で数百人しか話さないものもあります。言語がこれほど多い主な理由は、歴史と距離です。昔、人々の集団は山や海、砂漠で隔てられて遠く離れて暮らし、互いの接触が少ないまま、それぞれ独自の話し方を少しずつ発達させました。長い年月で小さな変化が積み重なり、別々の言語が生まれました。言語は文化も担い、物語や歌、考え方を宿します。しかし今、多くの言語が危機にあります。若者が都市へ移り、より一般的な言語を使うようになると、小さな言語は消えていくことがあります。専門家は、言語を記録し子どもに教えて守ろうとしています。",
        quiz: [
          { q: "What is the main reason the world has so many languages?", options: ["History and distance between groups of people", "A single government rule", "Because languages were invented last year"], answer: 0 },
          { q: "Besides communication, what else does a language carry?", options: ["A people's stories, songs, and ways of thinking", "Only numbers", "Nothing important"], answer: 0 },
          { q: "Why are many smaller languages now in danger?", options: ["Young people often move to cities and use a more common language", "They are spoken too loudly", "They have too many words"], answer: 0 }
        ]
      },
      {
        id: "d1230-4",
        title: "Otoshidama: New Year Money for Children",
        level: "★★☆",
        genre: "日本",
        text: "Otoshidama is a happy New Year tradition in Japan that children look forward to every year. It is money given to children by their parents, grandparents, and other relatives during the New Year holiday.\n\nThe money is placed inside a small, decorated envelope called a pochibukuro. These envelopes often have cute pictures, such as the animal of the new year or a cheerful design. Receiving several of these envelopes is one of the most exciting parts of the New Year for many children.\n\nThe amount of money depends on the child's age and the family. Younger children usually receive a small amount, while older children may receive more. In many families, parents help younger children keep the money safe, or encourage them to save part of it rather than spend it all at once.\n\nThe tradition has a long history. Long ago, people gave small round rice cakes called mochi as a New Year gift, rather than money. Over time, the custom changed, and today money is the most common form.\n\nFor children, otoshidama is a chance to buy something they have wanted, such as a toy, a game, or a book. For adults, giving otoshidama is a way to show love and to wish the young ones a happy and healthy year. It is a small tradition, but it brings a warm feeling of family and generosity at the start of the year.",
        summaryJa: "お年玉は、日本で子どもたちが毎年楽しみにしている新年の習慣で、正月に親や祖父母、親戚から子どもへ渡されるお金です。お金は「ぽち袋」という小さな飾りのついた袋に入れられ、その年の干支やかわいい絵が描かれていることが多いです。金額は子どもの年齢や家庭によって異なり、年少の子は少なめ、年長の子は多めにもらうのが一般的です。親が小さな子のお金を預かったり、一部を貯金するよう勧めたりする家庭も多くあります。昔はお金ではなく餅を贈っていましたが、やがてお金が一般的になりました。子どもにとっては欲しかった物を買う機会であり、大人にとっては愛情を示し健やかな一年を願う手段です。",
        quiz: [
          { q: "What is otoshidama?", options: ["New Year money given to children", "A type of winter sport", "A New Year song"], answer: 0 },
          { q: "What is the small envelope called?", options: ["Pochibukuro", "A passport", "A nengajo"], answer: 0 },
          { q: "What did people give long ago instead of money?", options: ["Mochi, small round rice cakes", "Cars", "Gold rings"], answer: 0 }
        ]
      },
      {
        id: "d1230-5",
        title: "Why Is the Sky Blue?",
        level: "★★☆",
        genre: "科学・カルチャー",
        text: "If you look up on a clear day, the sky is a beautiful blue. But the air itself has no colour, so why does the sky look blue? The answer is hidden in sunlight and the way it travels through the air.\n\nSunlight looks white, but it is actually made of many colours mixed together. We can see these colours when sunlight passes through rain and makes a rainbow. Each colour travels as a wave, and the waves are different sizes. Blue light travels in short waves, while red light travels in longer waves.\n\nAs sunlight enters the air above us, it hits the tiny gases that make up our atmosphere. The short blue waves bump into these gases much more easily than the longer waves. This causes the blue light to scatter, which means it bounces in all directions across the whole sky. When you look up, you see this scattered blue light coming from everywhere above you.\n\nThis also explains why sunsets are red and orange. In the evening, the sunlight must travel through much more air to reach your eyes. By then, most of the blue light has scattered away, leaving the warm red and orange colours to shine through.\n\nSo the next time you enjoy a blue sky or a red sunset, remember that you are really watching sunlight and air play together in a quiet, everyday wonder.",
        summaryJa: "晴れた日に見上げると、空は美しい青色です。しかし空気そのものには色がないのに、なぜ空は青く見えるのでしょうか。その答えは、日光と、それが空気の中を進む様子に隠れています。日光は白く見えますが、実は多くの色が混ざってできています。雨を通ると虹になって色が見えます。各色は波として進み、波の大きさが違います。青い光は短い波、赤い光は長い波で進みます。日光が空気に入ると、大気を作る小さな気体にぶつかり、短い青の波の方がぶつかりやすく四方八方に散らばります。見上げると、この散らばった青い光が空全体から見えるのです。夕焼けが赤いのは、夕方は光がより多くの空気を通るため青い光が散ってしまい、赤やオレンジが残るからです。",
        quiz: [
          { q: "Why does the sky look blue?", options: ["Blue light scatters across the sky more than other colours", "The air is painted blue", "The sun is blue"], answer: 0 },
          { q: "How does blue light travel compared to red light?", options: ["In shorter waves", "In exactly the same waves", "It does not travel at all"], answer: 0 },
          { q: "Why are sunsets red and orange?", options: ["Sunlight travels through more air, so most blue light has scattered away", "The sun turns off", "Red paint falls from the sky"], answer: 0 }
        ]
      }
    ]
  },
    {
    date: "2026-12-29",
    passages: [
      {
        id: "d1229-1",
        title: "What Is Supply and Demand?",
        level: "★★☆",
        genre: "ビジネス",
        text: "Supply and demand is one of the most basic ideas in business and economics. It helps explain why prices go up and down. 'Demand' means how much people want to buy something. 'Supply' means how much of that thing is available to sell.\n\nWhen many people want a product but there is only a small amount available, the price usually rises. Sellers know that buyers are willing to pay more, so they can charge a higher price. For example, if a popular toy is almost sold out before a holiday, its price may go up.\n\nThe opposite is also true. When there is a lot of a product but few people want it, the price usually falls. Sellers lower the price to attract more buyers and to avoid being left with goods they cannot sell. Fruit that is in season, for instance, is often cheap because there is so much of it.\n\nPrices tend to settle at a point where supply and demand meet. At this price, the amount that sellers want to sell is close to the amount that buyers want to buy. If something changes, such as the weather, a new fashion, or a problem in a factory, supply or demand can shift, and prices move again.\n\nUnderstanding supply and demand helps shop owners, farmers, and even shoppers make better decisions. It is a simple idea, but it quietly shapes the price of almost everything we buy.",
        summaryJa: "需要と供給は、ビジネスと経済の最も基本的な考え方の一つで、価格が上下する理由を説明します。「需要」は人々がどれだけ買いたいか、「供給」はどれだけ売りに出されているかを表します。多くの人が欲しいのに量が少ないと、価格はふつう上がります。逆に、量が多いのに欲しい人が少ないと、価格は下がります。旬の果物が安いのはその例です。価格は、売り手が売りたい量と買い手が買いたい量が近づく点に落ち着きます。天候や流行、工場の問題などで需要や供給が変われば、価格はまた動きます。需要と供給を理解すると、店主や農家、買い物客がよりよい判断をしやすくなります。",
        quiz: [
          { q: "What does 'demand' mean?", options: ["How much people want to buy something", "How many factories exist", "The weight of a product"], answer: 0 },
          { q: "What usually happens to the price when many people want a product but little is available?", options: ["The price usually rises", "The price always stays the same", "The product disappears forever"], answer: 0 },
          { q: "Where do prices tend to settle?", options: ["At a point where supply and demand meet", "At zero every time", "Only where the government decides"], answer: 0 }
        ]
      },
      {
        id: "d1229-2",
        title: "How Does a Refrigerator Keep Food Cold?",
        level: "★★☆",
        genre: "テクノロジー",
        text: "A refrigerator is one of the most useful machines in our homes. It keeps food cold, which slows down the growth of the tiny living things that make food go bad. But a refrigerator does not actually 'make cold.' Instead, it moves heat from the inside to the outside.\n\nInside the walls of the refrigerator is a system of pipes filled with a special liquid. This liquid can change easily between a liquid and a gas. As it flows through the pipes inside the fridge, it takes in heat from the air and the food, and it turns into a gas. This makes the inside colder.\n\nThe gas is then pushed to the pipes at the back of the refrigerator. There, a part called the compressor squeezes the gas, and it releases the heat into the room. You can sometimes feel this warm air near the back or bottom of the machine. The liquid then returns to the inside to collect more heat, and the cycle repeats again and again.\n\nA thermostat measures the temperature inside and turns the system on and off to keep it steady. This is why you may hear a refrigerator humming, then go quiet, then start again.\n\nBecause it runs all day and night, a refrigerator uses a fair amount of electricity. Modern models are designed to use less energy, keeping our food fresh while being kinder to both our bills and the environment.",
        summaryJa: "冷蔵庫は家庭でとても役立つ機械で、食べ物を冷やして腐敗の原因となる小さな生き物の繁殖を遅らせます。しかし冷蔵庫は「冷たさを作る」のではなく、内側の熱を外へ移しています。壁の中には特別な液体が入った管があり、この液体は液体と気体の間で変化しやすい性質を持ちます。庫内を流れるときに熱を吸収して気体になり、内部を冷やします。気体は背面の管に送られ、コンプレッサーが圧縮して熱を部屋に放出します。液体は再び内部に戻り、この循環が繰り返されます。サーモスタットが庫内の温度を測り、システムを入り切りして一定に保ちます。一日中動くため電力を使いますが、最新の機種は省エネに作られています。",
        quiz: [
          { q: "How does a refrigerator keep food cold?", options: ["It moves heat from the inside to the outside", "It makes new cold air from nothing", "It freezes the whole room"], answer: 0 },
          { q: "What does the compressor do?", options: ["It squeezes the gas so it releases heat into the room", "It adds water to the food", "It measures the time"], answer: 0 },
          { q: "What does the thermostat do?", options: ["Measures the temperature and keeps it steady", "Cleans the food", "Turns the fridge into a freezer forever"], answer: 0 }
        ]
      },
      {
        id: "d1229-3",
        title: "What Is Renewable Energy?",
        level: "★★★",
        genre: "世界情勢",
        text: "Renewable energy is energy that comes from natural sources that do not run out. Sunlight, wind, flowing water, and heat from inside the Earth are all examples. Because these sources are replaced by nature all the time, we can use them again and again without using them up.\n\nFor most of modern history, the world has relied on coal, oil, and gas. These are called fossil fuels. They are powerful and easy to use, but they have two serious problems. First, there is only a limited amount of them, so one day they will become rare and expensive. Second, burning them releases gases that warm the planet and harm the air we breathe.\n\nRenewable energy offers a cleaner path. Solar panels turn sunlight into electricity, and large wind turbines turn moving air into power. Dams use the force of flowing water. These methods produce very little pollution once they are built.\n\nAround the world, many countries are now investing in renewable energy. Governments and companies are building wind farms and solar fields, and the cost of this technology has fallen quickly in recent years. This progress allows more homes and factories to use clean power.\n\nThere are still challenges. The sun does not always shine, and the wind does not always blow, so better ways to store energy are needed. Even so, renewable energy is growing fast, and many believe it is a key part of a safer future for the whole planet.",
        summaryJa: "再生可能エネルギーとは、尽きることのない自然の源から得られるエネルギーで、太陽光・風・流れる水・地中の熱などがあります。自然が常に補充するため、使い切らずに何度も利用できます。これまで世界は石炭・石油・ガスといった化石燃料に頼ってきましたが、量に限りがあり、燃やすと地球を暖める気体を出して空気を汚すという問題があります。再生可能エネルギーはより清潔な道で、太陽光パネルは日光を、風車は風を電気に変え、ダムは水の力を利用します。多くの国が投資を進め、技術の費用も近年急速に下がっています。太陽や風は安定しないため蓄電の工夫が必要ですが、再生可能エネルギーは急速に広がり、より安全な未来の鍵と考えられています。",
        quiz: [
          { q: "What is renewable energy?", options: ["Energy from natural sources that do not run out", "Energy that can only be used once", "A type of fossil fuel"], answer: 0 },
          { q: "What is one problem with fossil fuels?", options: ["Burning them releases gases that warm the planet", "They are completely unlimited", "They produce no energy"], answer: 0 },
          { q: "Why is better energy storage needed for renewable energy?", options: ["Because the sun and wind are not always available", "Because sunlight is too heavy", "Because water never moves"], answer: 0 }
        ]
      },
      {
        id: "d1229-4",
        title: "Nengajo: Japanese New Year Postcards",
        level: "★★☆",
        genre: "日本",
        text: "Nengajo are special postcards that people in Japan send to arrive on the first of January. They are a way to greet friends, family, coworkers, and others at the start of the new year. Sending nengajo is a long and much-loved tradition.\n\nOn a nengajo, people usually write a short message wishing the reader health and happiness in the coming year. Many cards show the animal of the new year, because Japan follows a cycle of twelve animals, with a different one for each year. The cards may also include a photo, a drawing, or a cheerful design.\n\nOne special feature of the post office is that if people send their nengajo during a certain period in December, the cards are saved and delivered together on New Year's Day. On the morning of the first of January, many families enjoy reading the pile of cards that arrives.\n\nNengajo often carry a lottery number printed at the bottom. In the middle of January, winning numbers are announced, and lucky people can receive small prizes. This adds a little extra fun to the tradition.\n\nIn recent years, some younger people send New Year greetings by phone message instead, and the number of paper cards has fallen. Even so, many people still enjoy writing nengajo by hand. For them, it is a warm way to stay in touch and to show they are thinking of the people who matter to them.",
        summaryJa: "年賀状は、日本で1月1日に届くように送る特別なはがきです。新年の初めに友人や家族、同僚などへあいさつをする、長く親しまれてきた伝統です。年賀状には、相手の健康と幸せを願う短いメッセージを書くことが多く、日本は十二の動物が一年ごとに巡るため、その年の干支の動物が描かれることもあります。郵便局では、12月の一定期間に出すと、元日にまとめて配達されます。元日の朝、多くの家庭が届いたはがきの束を読むのを楽しみます。年賀状の下部には抽選番号が印刷されており、1月中頃に当選番号が発表され、当たると小さな景品がもらえます。近年は携帯電話のメッセージで済ます若い人も増えましたが、今も手書きの年賀状を楽しむ人は多くいます。",
        quiz: [
          { q: "When are nengajo meant to arrive?", options: ["On the first of January", "In the middle of summer", "On the sender's birthday"], answer: 0 },
          { q: "What is often shown on a nengajo?", options: ["The animal of the new year", "A photo of the post office only", "A map of the world"], answer: 0 },
          { q: "What extra feature do many nengajo have at the bottom?", options: ["A lottery number that can win small prizes", "A piece of candy", "A train ticket"], answer: 0 }
        ]
      },
      {
        id: "d1229-5",
        title: "How Do Plants Make Their Own Food?",
        level: "★★☆",
        genre: "科学・カルチャー",
        text: "Unlike animals, plants do not need to search for food. Instead, they make their own food using sunlight. This amazing process is called photosynthesis, and it takes place mainly in the green leaves of a plant.\n\nTo make food, a plant needs three simple things: sunlight, water, and a gas called carbon dioxide, which is found in the air. The roots take in water from the soil, and tiny holes in the leaves let in the carbon dioxide. The green colour in leaves comes from a substance called chlorophyll, which captures the energy in sunlight.\n\nUsing this energy, the plant joins the water and carbon dioxide together to make a kind of sugar. This sugar is the plant's food, giving it the energy to grow, make flowers, and produce seeds. The plant can also store some of this food for later.\n\nDuring photosynthesis, the plant releases another gas called oxygen. This is very important for us, because humans and animals need oxygen to breathe. In this way, plants and animals help each other: animals breathe out carbon dioxide, which plants use, and plants give out oxygen, which animals use.\n\nThis is one reason why forests and other green places are so valuable. They quietly produce much of the oxygen in our air and remove carbon dioxide at the same time. Every green leaf, no matter how small, is like a tiny factory working silently in the sunlight.",
        summaryJa: "動物と違い、植物は食べ物を探しに行く必要がありません。太陽の光を使って自分で食べ物を作るからです。この驚くべき働きは光合成と呼ばれ、主に緑の葉で行われます。植物は、日光・水・空気中の二酸化炭素という気体の三つを必要とします。根が土から水を吸い、葉の小さな穴が二酸化炭素を取り込みます。葉の緑色はクロロフィル（葉緑素）という物質によるもので、日光のエネルギーを捉えます。そのエネルギーで水と二酸化炭素を結びつけて糖を作り、それが成長や花・種をつくるための食べ物になります。光合成の際に植物は酸素を出し、人や動物はそれを呼吸に使います。こうして植物と動物は互いに支え合っており、森などの緑はとても貴重です。",
        quiz: [
          { q: "What is the process of plants making their own food called?", options: ["Photosynthesis", "Digestion", "Evaporation"], answer: 0 },
          { q: "What three things does a plant need to make food?", options: ["Sunlight, water, and carbon dioxide", "Sand, salt, and ice", "Meat, milk, and bread"], answer: 0 },
          { q: "What gas do plants release that animals need to breathe?", options: ["Oxygen", "Smoke", "Helium"], answer: 0 }
        ]
      }
    ]
  },
    {
    date: "2026-12-28",
    passages: [
      {
        id: "d1228-1",
        title: "What Is a Brand?",
        level: "★★☆",
        genre: "ビジネス",
        text: "A brand is more than just a name or a logo. It is the whole image that people have in their minds when they think of a company or a product. A strong brand helps customers recognise a business quickly and decide whether they trust it.\n\nThink about a drink, a pair of shoes, or a phone. Often, people can name the maker just by looking at the colours, the shape, or a small symbol. This is the power of a brand. Companies spend a lot of time and money choosing a name, designing a logo, and deciding how they want to be seen.\n\nA good brand also makes a promise. For example, a brand might promise that its products are safe, cheap, or of high quality. If the company keeps this promise, customers come back again and tell their friends. If it breaks the promise, people lose trust and may choose a different company.\n\nBrands are useful for customers too. When you are busy, a familiar brand saves time, because you already know what to expect. You do not have to study every product carefully before buying.\n\nBuilding a brand takes many years, but it can be damaged very quickly by a single mistake. For this reason, companies try hard to protect their reputation. In today's world, where people share opinions online in seconds, a brand's good name is one of its most valuable things.",
        summaryJa: "ブランドとは、単なる名前やロゴ以上のものです。会社や商品を思い浮かべたときに人々の心に浮かぶイメージ全体を指します。強いブランドは、消費者がすぐにその会社を見分け、信頼できるかを判断するのに役立ちます。色や形、小さな記号だけで作り手が分かることもあり、企業は名前やロゴ、見せ方に多くの時間とお金をかけます。ブランドは「安全」「安い」「高品質」などの約束でもあり、約束を守れば顧客は戻り、破れば信頼を失います。信頼できるブランドは買い物の時間も節約します。ブランドを育てるには長い年月がかかりますが、一度の失敗で素早く傷つくため、企業は評判を守ろうとします。",
        quiz: [
          { q: "What is a brand?", options: ["The whole image people have of a company or product", "Only the price of a product", "A government tax on shops"], answer: 0 },
          { q: "Why do familiar brands help customers?", options: ["They make products free", "They save time because customers know what to expect", "They stop all shopping"], answer: 1 },
          { q: "According to the passage, a brand's reputation can be...", options: ["built in a single day", "damaged quickly by one mistake", "never changed once it is made"], answer: 1 }
        ]
      },
      {
        id: "d1228-2",
        title: "How Does Wi-Fi Work?",
        level: "★★☆",
        genre: "テクノロジー",
        text: "Wi-Fi lets our phones, computers, and other devices connect to the internet without any cables. Many homes, cafes, and offices use it every day, but how does it actually work?\n\nWi-Fi uses radio waves, the same kind of invisible waves that carry music to a radio. A small device called a router is connected to the internet, usually through a cable that comes into the building. The router changes the internet signal into radio waves and sends them through the air. Your phone or computer has a small part inside that can receive these waves and turn them back into useful information, such as a web page or a video.\n\nThe waves travel in all directions, but they become weaker as they move further away. Thick walls and other objects can also block them. This is why the internet may feel slow in a far room of a house, and faster when you sit near the router.\n\nMany devices can share the same Wi-Fi at the same time. The router manages all of them, sending and receiving data very quickly, so each user feels as if they have their own connection.\n\nBecause Wi-Fi signals travel through the air, they could be seen by other people nearby. For this reason, most networks use a password and special codes to keep the information private. Today, Wi-Fi is so common that many people forget it is there, until it suddenly stops working.",
        summaryJa: "Wi-Fiは、スマホやパソコンなどの機器をケーブルなしでインターネットにつなぐ仕組みです。ラジオと同じ電波を使います。ルーターという機器がケーブルでインターネットにつながり、その信号を電波に変えて空中に送ります。機器の中の小さな部品がこの電波を受け取り、ウェブページや動画などの情報に戻します。電波は遠くなるほど弱まり、厚い壁などで遮られるため、ルーターから遠い部屋では遅く感じます。多くの機器が同時に同じWi-Fiを共有でき、ルーターがデータを素早くやり取りして管理します。電波は空中を伝わるため、情報を守るためにパスワードや暗号が使われます。",
        quiz: [
          { q: "What does Wi-Fi use to send information through the air?", options: ["Radio waves", "Water pipes", "Electric cables to each phone"], answer: 0 },
          { q: "Why might the internet feel slow in a far room?", options: ["Because the waves become weaker and can be blocked", "Because routers only work at night", "Because phones turn off far away"], answer: 0 },
          { q: "Why do most Wi-Fi networks use a password?", options: ["To make the signal travel further", "To keep the information private from others nearby", "To save electricity"], answer: 1 }
        ]
      },
      {
        id: "d1228-3",
        title: "Why Do Countries Have Borders?",
        level: "★★★",
        genre: "世界情勢",
        text: "A border is the line that separates one country from another. On a map, borders look like clear lines, but in the real world they can be rivers, mountains, fences, or simply an imaginary line across open land. Almost every country in the world has borders, and they play an important role in how the world is organised.\n\nBorders decide where one government's rules end and another's begin. Inside its borders, a country makes its own laws, collects its own taxes, and runs its own schools and hospitals. When you cross a border, you may enter a place with a different language, a different currency, and different customs.\n\nMany borders were decided long ago, sometimes by natural features like a large river, and sometimes by agreements between leaders after wars or discussions. Because of this history, a few borders are still the subject of disagreement today, while most are peaceful and accepted by both sides.\n\nTo cross a border, travellers usually need a passport and sometimes special permission called a visa. Officers may check who is entering and what goods they are carrying. This helps countries stay safe and control trade.\n\nAt the same time, neighbouring countries often cooperate across their borders. They may trade goods, share rivers, or work together to protect the environment. In some regions, countries have even agreed to let people and goods cross easily, almost as if the border were not there. Borders, then, both divide the world and connect it.",
        summaryJa: "国境とは、ある国と別の国を分ける線のことです。地図でははっきりした線に見えますが、実際には川や山、柵、あるいは平地を横切る想像上の線であることもあります。国境は、どこまでが一つの政府の規則で、どこからが別の政府の規則かを決めます。国境の内側では、その国が独自の法律を作り、税を集め、学校や病院を運営します。多くの国境は昔、自然の地形や指導者同士の合意によって決められました。国境を越えるには通常パスポートやビザが必要で、係官が出入りや荷物を確認します。一方で、隣り合う国々は貿易や川の共有、環境保護などで協力することも多く、国境は世界を分けると同時につないでもいます。",
        quiz: [
          { q: "What is a border?", options: ["The line that separates one country from another", "A type of national holiday", "A map with no countries"], answer: 0 },
          { q: "What do travellers usually need to cross a border?", options: ["A passport and sometimes a visa", "Nothing at all, anywhere", "Only a bicycle"], answer: 0 },
          { q: "According to the passage, neighbouring countries often...", options: ["refuse to speak to each other", "cooperate on trade, rivers, or the environment", "share the same government"], answer: 1 }
        ]
      },
      {
        id: "d1228-4",
        title: "Hatsumode: Japan's First Shrine Visit of the New Year",
        level: "★★☆",
        genre: "日本",
        text: "Hatsumode is the Japanese custom of visiting a shrine or temple for the first time in the new year. It is one of the most popular traditions in Japan, and millions of people take part during the first few days of January.\n\nMany people go to hatsumode on the first, second, or third of January, often with family or friends. Famous shrines and temples can become very crowded, with long lines of visitors waiting patiently in the cold winter air. Some people also enjoy the food stalls that appear nearby, selling warm snacks and sweet drinks.\n\nAt the shrine, visitors usually make a small offering of money and then pray quietly. People often wish for good health, success in study or work, and happiness for their families in the coming year. It is a calm and hopeful moment at the start of a fresh year.\n\nMany visitors also buy a paper fortune called omikuji. The paper tells them whether their luck this year will be good or bad. If the fortune is not good, people often tie the paper to a special place at the shrine, hoping to leave the bad luck behind.\n\nSome people buy a small lucky charm called omamori to carry with them or give to someone they care about. Hatsumode is more than a religious act. For many, it is a warm way to begin the new year, to spend time with loved ones, and to think about their hopes for the months ahead.",
        summaryJa: "初詣は、新年に初めて神社や寺にお参りする日本の習慣です。日本で最も人気のある伝統の一つで、1月の最初の数日間に何百万もの人が参加します。多くの人は1月1日から3日に、家族や友人と出かけます。有名な神社や寺はとても混雑し、寒い中を人々が並んで待ちます。近くの屋台で温かい食べ物や甘い飲み物を楽しむ人もいます。参拝者は少額のお賽銭をして静かに祈り、健康や仕事・勉強の成功、家族の幸せを願います。おみくじを引いて運勢を占い、悪い運なら紙を所定の場所に結んで置いていく人も多いです。お守りを買って持ち歩いたり贈ったりもします。初詣は新年を温かく迎える大切なひとときです。",
        quiz: [
          { q: "What is hatsumode?", options: ["The first shrine or temple visit of the new year", "A summer fireworks festival", "A type of New Year food"], answer: 0 },
          { q: "What is omikuji?", options: ["A paper fortune telling your luck", "A warm winter drink", "A kind of boat"], answer: 0 },
          { q: "What do people often do if their omikuji fortune is bad?", options: ["Eat it for good luck", "Tie the paper at the shrine to leave bad luck behind", "Hide it at home forever"], answer: 1 }
        ]
      },
      {
        id: "d1228-5",
        title: "Why Do We Dream?",
        level: "★★☆",
        genre: "科学・カルチャー",
        text: "Almost everyone dreams, even if we do not always remember it in the morning. Dreams are the stories and images that appear in our minds while we sleep. Some dreams feel happy and strange, while others can feel frightening. For a long time, people have wondered why we dream at all.\n\nScientists know that most dreaming happens during a stage of sleep when our brains are very active. During this time, our eyes move quickly behind our closed eyelids, even though the rest of the body stays still. This stage returns several times during the night.\n\nThere are many ideas about why we dream. One popular idea is that dreaming helps the brain sort and store memories from the day. While we sleep, the brain may be deciding what to keep and what to forget. Another idea is that dreams let us practise dealing with feelings, such as fear or worry, in a safe way.\n\nDreams often mix real events with imagination. You might dream about a place you visited, but with strange changes, such as flying or meeting someone from long ago. This may be why dreams can feel both familiar and impossible at the same time.\n\nScientists still do not fully understand dreams, and much remains a mystery. What is clear is that sleep and dreaming are important for a healthy mind. When people do not sleep well, they often feel tired, forgetful, and less able to think clearly the next day.",
        summaryJa: "ほとんどの人は、たとえ朝に覚えていなくても夢を見ます。夢は、眠っている間に心に現れる物語やイメージです。楽しく不思議な夢もあれば、怖い夢もあります。科学者は、夢の多くが脳が活発に働く睡眠の段階で起こることを知っています。この段階では、まぶたの奥で目が素早く動き、夜に何度か繰り返されます。なぜ夢を見るかには諸説あり、脳がその日の記憶を整理して保存するのを助けるという考えや、恐れや不安などの感情に安全に対処する練習になるという考えがあります。夢は現実と想像を混ぜ合わせ、見覚えがあるのに起こりえない感じがすることがあります。夢には謎が多いですが、睡眠と夢は健康な心に大切で、よく眠れないと翌日疲れて考えにくくなります。",
        quiz: [
          { q: "When does most dreaming happen?", options: ["During a stage of sleep when the brain is very active", "Only when we are awake", "Only in the afternoon"], answer: 0 },
          { q: "What is one popular idea about why we dream?", options: ["Dreaming helps the brain sort and store memories", "Dreaming makes us taller", "Dreaming stops the heart"], answer: 0 },
          { q: "What happens when people do not sleep well?", options: ["They feel tired and find it harder to think clearly", "They never dream again", "They become much stronger"], answer: 0 }
        ]
      }
    ]
  },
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
    }
  ] };
