/* 週次配信コンテンツ（追記専用）
 * 週次の自動ルーチンがこのファイルの各配列に追記する。
 * 手書きの基本データ（sentences.js / phrases.js 等）とは分離されており、
 * ルーチンはこのファイルと daily.js 以外を変更しない。
 * ID 規約: ISO週番号を含める（例: w2628-s01）。既存 ID と衝突しないこと。
 */
window.KE_DATA = window.KE_DATA || {};

/* 瞬間英作文の追加文（sentences.js の items と同スキーマ: {id, ja, en, note}） */
KE_DATA.extraSentences = [
  { id: "w2628-s01", ja: "この件は私が引き取って、明日までに対応します。", en: "Let me take this one and get it done by tomorrow.", note: "take = 引き受ける。頼れる一言" },
  { id: "w2628-s02", ja: "会議の目的を最初に確認させてください。", en: "Let me confirm the purpose of this meeting first.", note: "" },
  { id: "w2628-s03", ja: "その依頼は今週は難しいですが、来週なら対応できます。", en: "That's difficult this week, but I can handle it next week.", note: "断るときは代案とセットで" },
  { id: "w2628-s04", ja: "もう少し具体的に言うと、コストが2割増える可能性があります。", en: "To be more specific, costs could increase by 20 percent.", note: "to be more specific = 具体化の型" },
  { id: "w2628-s05", ja: "このデータはいつ時点のものですか。", en: "When was this data last updated?", note: "" },
  { id: "w2628-s06", ja: "率直なフィードバックをいただけるとありがたいです。", en: "I'd appreciate your honest feedback.", note: "I'd appreciate ... は丁寧な依頼の型" },
  { id: "w2628-s07", ja: "私たちの提案の強みを3点にまとめます。", en: "Let me summarize the strengths of our proposal in three points.", note: "" },
  { id: "w2628-s08", ja: "予算の制約を考えると、段階的な導入が現実的です。", en: "Given the budget constraints, a phased rollout is realistic.", note: "given = 〜を考慮すると" },
  { id: "w2628-s09", ja: "認識に齟齬がないよう、議事録を共有します。", en: "To make sure we're aligned, I'll share the meeting notes.", note: "aligned = 認識が揃っている" },
  { id: "w2628-s10", ja: "その点は持ち帰って、チームと相談させてください。", en: "Let me take that back and discuss it with my team.", note: "take back = 持ち帰る" },
  { id: "w2628-s11", ja: "予定が重なってしまったので、時間の変更をお願いできますか。", en: "I have a scheduling conflict — could we change the time?", note: "scheduling conflict = 予定の重複" },
  { id: "w2628-s12", ja: "結論を先に言うと、この投資は見送るべきです。", en: "To give you the conclusion first, we should hold off on this investment.", note: "hold off on = 見送る・保留する" },
  { id: "w2629-s01", ja: "まず全体像を共有してから、詳細に入ります。", en: "Let me share the big picture first, then get into the details.", note: "big picture = 全体像" },
  { id: "w2629-s02", ja: "その数字の前提を確認させてください。", en: "Let me double-check the assumptions behind that number.", note: "double-check = 再確認する" },
  { id: "w2629-s03", ja: "今週は立て込んでいるので、来週初めではいかがですか。", en: "I'm swamped this week, so how about early next week?", note: "swamped = 非常に忙しい" },
  { id: "w2629-s04", ja: "この点については認識が一致していますね。", en: "We're on the same page on this point, right?", note: "on the same page = 認識一致" },
  { id: "w2629-s05", ja: "リスクを3つに分けて説明します。", en: "Let me break the risks down into three categories.", note: "break down = 分解する" },
  { id: "w2629-s06", ja: "念のため、確認のメールをお送りします。", en: "Just to be safe, I'll send a confirmation email.", note: "just to be safe = 念のため" },
  { id: "w2629-s07", ja: "この案のメリットとデメリットを比較しましょう。", en: "Let's weigh the pros and cons of this option.", note: "weigh the pros and cons = 利害を比較する" },
  { id: "w2629-s08", ja: "予算内に収める方法を一緒に考えましょう。", en: "Let's figure out how to keep this within budget.", note: "within budget = 予算内で" },
  { id: "w2629-s09", ja: "そのフィードバックを反映して修正します。", en: "I'll revise it based on your feedback.", note: "based on = 〜を踏まえて" },
  { id: "w2629-s10", ja: "この件は優先度を上げて対応します。", en: "I'll bump up the priority on this and handle it.", note: "bump up = 引き上げる" },
  { id: "w2629-s11", ja: "現時点での見通しを率直に共有します。", en: "Let me be honest about where we stand right now.", note: "where we stand = 現状" },
  { id: "w2629-s12", ja: "この決定は次のステアリングで最終確認します。", en: "We'll finalize this decision at the next steering committee.", note: "finalize = 最終決定する" },
  { id: "w2630-s01", ja: "アジェンダを共有しますので、事前にご確認ください。", en: "I'll share the agenda, so please review it in advance.", note: "in advance = 事前に" },
  { id: "w2630-s02", ja: "議論が長引いているので、一度整理させてください。", en: "The discussion is getting long, so let me sum up where we are.", note: "sum up = 要約する" },
  { id: "w2630-s03", ja: "その仮定は少し楽観的すぎるかもしれません。", en: "That assumption might be a little too optimistic.", note: "婉曲に異論を述べる型" },
  { id: "w2630-s04", ja: "詳細は割愛して、結論だけ申し上げます。", en: "I'll skip the details and just give you the conclusion.", note: "skip = 省く" },
  { id: "w2630-s05", ja: "この点はあなたの判断にお任せします。", en: "I'll leave this point to your judgment.", note: "leave ... to = 〜に委ねる" },
  { id: "w2630-s06", ja: "スケジュールに余裕を持たせておきましょう。", en: "Let's build some buffer into the schedule.", note: "buffer = 余裕・緩衝" },
  { id: "w2630-s07", ja: "その数字は少し保守的に見積もっています。", en: "We've estimated that number a bit conservatively.", note: "conservatively = 保守的に" },
  { id: "w2630-s08", ja: "認識に相違があれば、遠慮なくおっしゃってください。", en: "If your understanding differs, please don't hesitate to say so.", note: "don't hesitate to = 遠慮なく〜する" },
  { id: "w2630-s09", ja: "この件は関係部署にも共有しておきます。", en: "I'll loop in the relevant departments on this.", note: "loop in = 情報共有の輪に入れる" },
  { id: "w2630-s10", ja: "想定外の事態に備えて代替案も用意しています。", en: "We've prepared a plan B in case something unexpected happens.", note: "plan B = 代替案" },
  { id: "w2630-s11", ja: "本題に入る前に、前回の確認をさせてください。", en: "Before we dive in, let me recap the last meeting.", note: "dive in = 本題に入る、recap = 要約" },
  { id: "w2630-s12", ja: "最終的な判断は来週まで保留にしましょう。", en: "Let's hold off on the final decision until next week.", note: "hold off on = 保留する" },
  { id: "w2631-s01", ja: "この提案の費用対効果を一言でいうと？", en: "In one sentence, what's the return on this proposal?", note: "return on = 〜の見返り・費用対効果" },
  { id: "w2631-s02", ja: "申し訳ありませんが、その締切は現実的ではありません。", en: "I'm afraid that deadline isn't realistic.", note: "I'm afraid = 残念ながら（丁寧な否定）" },
  { id: "w2631-s03", ja: "まずは小さく試して、うまくいけば広げましょう。", en: "Let's start small, and scale it up if it works.", note: "scale up = 規模を拡大する" },
  { id: "w2631-s04", ja: "その数字の出どころを教えてください。", en: "Could you tell me where that number comes from?", note: "根拠・出典を尋ねる型" },
  { id: "w2631-s05", ja: "結論から言うと、私は賛成です。", en: "To cut to the chase, I'm in favor.", note: "cut to the chase = 要点に入る" },
  { id: "w2631-s06", ja: "認識を合わせるために、用語を定義しておきましょう。", en: "Let's define our terms so we're on the same page.", note: "define terms = 用語をそろえる" },
  { id: "w2631-s07", ja: "それは想定の範囲内です。", en: "That's within our expectations.", note: "within expectations = 想定内" },
  { id: "w2631-s08", ja: "このリスクは許容できる範囲だと考えます。", en: "I'd say this risk is acceptable.", note: "acceptable = 受け入れられる" },
  { id: "w2631-s09", ja: "来週までに一次案をお送りします。", en: "I'll send you a first draft by next week.", note: "first draft = 初稿・一次案" },
  { id: "w2631-s10", ja: "恐れ入りますが、もう一度ご説明いただけますか。", en: "Sorry, could you run that by me again?", note: "run that by me = もう一度説明して" },
  { id: "w2631-s11", ja: "この点は譲れませんが、他は柔軟に対応します。", en: "This point is non-negotiable, but we're flexible on the rest.", note: "non-negotiable = 譲れない" },
  { id: "w2631-s12", ja: "全員の合意が取れたと理解してよいですか。", en: "Can I take it that we're all in agreement?", note: "take it that = 〜と理解する" },
  { id: "w2632-s01", ja: "今日はお時間をいただきありがとうございます。", en: "Thank you for taking the time to meet today.", note: "会議冒頭の定番" },
  { id: "w2632-s02", ja: "結論としては、この案で進めたいと考えています。", en: "In conclusion, we'd like to move forward with this plan.", note: "in conclusion = 結論として" },
  { id: "w2632-s03", ja: "その見積もりには予備の費用も含まれていますか。", en: "Does that estimate include a buffer for extra costs?", note: "buffer = 予備・余裕" },
  { id: "w2632-s04", ja: "念のため、前提を一つ確認させてください。", en: "Just to be sure, let me confirm one assumption.", note: "assumption = 前提" },
  { id: "w2632-s05", ja: "今の段階では何とも言えません。", en: "It's too early to say at this point.", note: "様子見の丁寧な言い方" },
  { id: "w2632-s06", ja: "その課題は私のほうで引き取ります。", en: "I'll take ownership of that issue.", note: "take ownership = 責任を持って担当する" },
  { id: "w2632-s07", ja: "優先順位を一緒に整理しましょう。", en: "Let's sort out our priorities together.", note: "sort out = 整理する" },
  { id: "w2632-s08", ja: "この提案の狙いを一言で言うと、コスト削減です。", en: "In a nutshell, this proposal is about cutting costs.", note: "in a nutshell = 一言で言えば" },
  { id: "w2632-s09", ja: "締切を一週間延ばしていただくことは可能でしょうか。", en: "Would it be possible to push the deadline back a week?", note: "push back = 後ろ倒しにする" },
  { id: "w2632-s10", ja: "その点は次回までの宿題にさせてください。", en: "Let me take that as an action item for next time.", note: "action item = 宿題・対応事項" },
  { id: "w2632-s11", ja: "数字の裏付けを添えて説明します。", en: "I'll explain it with the numbers to back it up.", note: "back up = 裏付ける" },
  { id: "w2632-s12", ja: "認識が合っているか、最後に確認させてください。", en: "Let me check at the end that we're aligned.", note: "aligned = 認識が一致した" },
  { id: "w2633-s01", ja: "この件、少し時間をいただいて検討させてください。", en: "Let me take some time to think this over.", note: "think over = じっくり検討する" },
  { id: "w2633-s02", ja: "御社のご要望を正しく理解しているか確認させてください。", en: "Let me make sure I understand your request correctly.", note: "認識確認の丁寧な型" },
  { id: "w2633-s03", ja: "予算内であれば前向きに検討します。", en: "If it's within budget, we'll seriously consider it.", note: "seriously consider = 前向きに検討する" },
  { id: "w2633-s04", ja: "その点については専門のチームにつなぎます。", en: "I'll connect you with the team that handles that.", note: "connect you with = 〜につなぐ" },
  { id: "w2633-s05", ja: "申し訳ありませんが、今回は見送らせてください。", en: "I'm afraid we'll have to pass this time.", note: "pass = 見送る・断る" },
  { id: "w2633-s06", ja: "次のステップを整理して共有します。", en: "I'll lay out the next steps and share them.", note: "lay out = 整理して示す" },
  { id: "w2633-s07", ja: "想定より時間がかかっていて申し訳ありません。", en: "I'm sorry this is taking longer than expected.", note: "遅延の丁寧なお詫び" },
  { id: "w2633-s08", ja: "その数字にはどこまで含まれていますか。", en: "What exactly is included in that figure?", note: "figure = 数字・金額" },
  { id: "w2633-s09", ja: "では、この方向で進めるということでよろしいですか。", en: "So, shall we go ahead in this direction?", note: "go ahead = 進める" },
  { id: "w2633-s10", ja: "懸念があれば、今のうちに共有してください。", en: "If you have any concerns, please share them now.", note: "concern = 懸念" },
  { id: "w2633-s11", ja: "優先度が高いので、今週中に対応します。", en: "This is a high priority, so I'll handle it this week.", note: "high priority = 優先度が高い" },
  { id: "w2633-s12", ja: "本日の決定事項をメールでまとめてお送りします。", en: "I'll email a summary of what we decided today.", note: "決定事項のまとめ・議事メモの型" },
  { id: "w2634-s01", ja: "まず現状を共有し、それから課題に入ります。", en: "Let me share where we are, then move on to the issues.", note: "where we are = 現状" },
  { id: "w2634-s02", ja: "その提案には賛成ですが、一点だけ懸念があります。", en: "I'm on board with the proposal, but I have one concern.", note: "on board = 賛成・参加している" },
  { id: "w2634-s03", ja: "数字が正しいか、もう一度確認させてください。", en: "Let me double-check whether the numbers are right.", note: "double-check = 再確認する" },
  { id: "w2634-s04", ja: "予算の都合上、今回は範囲を絞りましょう。", en: "Given the budget, let's narrow the scope this time.", note: "narrow the scope = 範囲を絞る" },
  { id: "w2634-s05", ja: "ご期待に添えず申し訳ありません。", en: "I'm sorry we couldn't meet your expectations.", note: "丁寧なお詫びの型" },
  { id: "w2634-s06", ja: "この件、私が責任を持って進めます。", en: "I'll take responsibility and move this forward.", note: "take responsibility = 責任を持つ" },
  { id: "w2634-s07", ja: "要点だけ先にお伝えします。", en: "Let me give you the key points first.", note: "key points = 要点" },
  { id: "w2634-s08", ja: "それは想定していませんでした。確認します。", en: "I hadn't anticipated that. Let me check.", note: "anticipate = 予想する" },
  { id: "w2634-s09", ja: "次回までに叩き台を用意します。", en: "I'll prepare a rough draft by next time.", note: "rough draft = 叩き台・下書き" },
  { id: "w2634-s10", ja: "お互いの期待をすり合わせておきましょう。", en: "Let's align our expectations with each other.", note: "align expectations = 期待をすり合わせる" },
  { id: "w2634-s11", ja: "その条件でしたら、前向きに検討できます。", en: "Under those terms, we can consider it positively.", note: "under those terms = その条件では" },
  { id: "w2634-s12", ja: "最後に、次のアクションを確認しましょう。", en: "Finally, let's confirm the next actions.", note: "next actions = 次の行動・宿題" },
  { id: "w2635-s01", ja: "ご連絡が遅くなり申し訳ありません。", en: "I'm sorry for the late reply.", note: "late reply = 返信の遅れ。定番の一言" },
  { id: "w2635-s02", ja: "この点について、簡単に補足させてください。", en: "Let me add a quick note on this point.", note: "add a note = 補足する" },
  { id: "w2635-s03", ja: "予算が限られているので、優先順位をつけましょう。", en: "Since the budget is limited, let's set priorities.", note: "set priorities = 優先順位をつける" },
  { id: "w2635-s04", ja: "その解釈で合っているか確認させてください。", en: "Let me make sure I'm reading this correctly.", note: "read = 解釈する。柔らかい確認の型" },
  { id: "w2635-s05", ja: "結論から申し上げると、計画通りに進んでいます。", en: "To get straight to the point, we're on track.", note: "on track = 順調・予定通り" },
  { id: "w2635-s06", ja: "詳細は追ってメールでお送りします。", en: "I'll send the details in a follow-up email.", note: "follow-up = 追っての・後続の" },
  { id: "w2635-s07", ja: "その件は担当者に確認して折り返します。", en: "Let me check with the person in charge and get back to you.", note: "person in charge = 担当者" },
  { id: "w2635-s08", ja: "今のところ大きな問題はありません。", en: "So far, there are no major issues.", note: "so far = 今のところ" },
  { id: "w2635-s09", ja: "認識を合わせるために、一度整理させてください。", en: "Let me recap so we're all on the same page.", note: "recap = 要点をまとめ直す" },
  { id: "w2635-s10", ja: "その提案には一長一短がありますね。", en: "That proposal has its pros and cons.", note: "pros and cons = 良い点と悪い点" },
  { id: "w2635-s11", ja: "無理のない範囲で対応します。", en: "I'll handle it as much as is reasonable.", note: "reasonable = 無理のない・妥当な" },
  { id: "w2635-s12", ja: "最後に、次回までの宿題を確認しましょう。", en: "Finally, let's confirm the action items before next time.", note: "action items = 宿題・やるべきこと" },
  { id: "w2636-s01", ja: "本題に入る前に、簡単に自己紹介させてください。", en: "Before we get started, let me briefly introduce myself.", note: "before we get started = 本題の前に" },
  { id: "w2636-s02", ja: "その数字の根拠を教えていただけますか。", en: "Could you tell me the basis for that number?", note: "basis = 根拠" },
  { id: "w2636-s03", ja: "申し訳ありませんが、少し遅れそうです。", en: "I'm afraid I'll be a little late.", note: "I'm afraid ... = 残念ながら（丁寧な前置き）" },
  { id: "w2636-s04", ja: "この提案は長期的に見れば理にかなっています。", en: "This proposal makes sense in the long run.", note: "in the long run = 長期的には" },
  { id: "w2636-s05", ja: "まず優先すべきことを整理しましょう。", en: "Let's first sort out our priorities.", note: "sort out = 整理する" },
  { id: "w2636-s06", ja: "ご質問があれば、いつでもお知らせください。", en: "If you have any questions, please let me know anytime.", note: "丁寧な締めの定番" },
  { id: "w2636-s07", ja: "その件については、後ほど詳しく説明します。", en: "I'll go into more detail on that later.", note: "go into detail = 詳しく述べる" },
  { id: "w2636-s08", ja: "これは想定内の結果です。", en: "This result is within our expectations.", note: "within expectations = 想定内" },
  { id: "w2636-s09", ja: "予算を超えないよう気をつけましょう。", en: "Let's be careful not to go over budget.", note: "go over budget = 予算を超える" },
  { id: "w2636-s10", ja: "一歩下がって全体像を見てみましょう。", en: "Let's step back and look at the big picture.", note: "step back = 一歩引いて考える" },
  { id: "w2636-s11", ja: "その点について、少し考える時間をいただけますか。", en: "Could I have some time to think about that?", note: "丁寧に保留を求める型" },
  { id: "w2636-s12", ja: "では、今日はこのあたりで終わりましょう。", en: "Well then, let's wrap up for today.", note: "wrap up = 締めくくる" },
  { id: "w2637-s01", ja: "念のため、認識をすり合わせておきたいです。", en: "Just to be sure, I'd like to get on the same page.", note: "get on the same page = 認識を合わせる" },
  { id: "w2637-s02", ja: "その数字は前年比で15%増えています。", en: "That figure is up 15 percent from last year.", note: "up X% from last year = 前年比X%増" },
  { id: "w2637-s03", ja: "申し訳ありませんが、その締切は厳しいです。", en: "I'm afraid that deadline is too tight.", note: "too tight = きつすぎる" },
  { id: "w2637-s04", ja: "この点について、皆さんの意見を伺いたいです。", en: "I'd like to hear everyone's thoughts on this.", note: "hear one's thoughts = 意見を聞く" },
  { id: "w2637-s05", ja: "まず現状を正確に把握しましょう。", en: "Let's first get an accurate picture of the current situation.", note: "get a picture of = 把握する" },
  { id: "w2637-s06", ja: "その提案の狙いをもう少し詳しく教えてください。", en: "Could you explain the aim of that proposal in more detail?", note: "aim = 狙い・目的" },
  { id: "w2637-s07", ja: "私の理解が正しければ、次はテスト段階ですね。", en: "If I understand correctly, the next step is testing.", note: "if I understand correctly = 私の理解では" },
  { id: "w2637-s08", ja: "その件は私の担当ではありませんが、確認します。", en: "That's not my area, but I'll look into it.", note: "not my area = 担当外／look into = 調べる" },
  { id: "w2637-s09", ja: "コストと効果のバランスを考える必要があります。", en: "We need to balance cost and benefit.", note: "balance A and B = AとBのバランスを取る" },
  { id: "w2637-s10", ja: "結論としては、この案で進めたいと思います。", en: "In conclusion, I'd like to move forward with this plan.", note: "move forward with = 〜で進める" },
  { id: "w2637-s11", ja: "何か懸念があれば、遠慮なくおっしゃってください。", en: "If you have any concerns, please don't hesitate to say so.", note: "don't hesitate to = 遠慮なく〜する" },
  { id: "w2637-s12", ja: "本日は活発なご議論をありがとうございました。", en: "Thank you all for the lively discussion today.", note: "lively = 活発な" },
  { id: "w2638-s01", ja: "ご多忙のところ恐れ入りますが、ご確認いただけますか。", en: "I'm sorry to trouble you, but could you check this?", note: "I'm sorry to trouble you = お忙しいところ恐れ入りますが" },
  { id: "w2638-s02", ja: "今期の売上は目標を上回りました。", en: "This quarter's sales exceeded our target.", note: "exceed = 上回る" },
  { id: "w2638-s03", ja: "その点については、社内で持ち帰って検討します。", en: "Let me take that back to the team and consider it.", note: "take back = 持ち帰る" },
  { id: "w2638-s04", ja: "結論を急がず、選択肢を並べてみましょう。", en: "Let's not rush to a conclusion; let's lay out the options.", note: "lay out = 並べて示す" },
  { id: "w2638-s05", ja: "この資料の要点を3つに絞りました。", en: "I've narrowed this document down to three key points.", note: "narrow down = 絞り込む" },
  { id: "w2638-s06", ja: "認識に相違があれば、早めにお知らせください。", en: "If there's any misunderstanding, please let me know early.", note: "misunderstanding = 認識の相違" },
  { id: "w2638-s07", ja: "その提案は費用対効果が高いと思います。", en: "I think that proposal offers good value for the cost.", note: "value for the cost = 費用対効果" },
  { id: "w2638-s08", ja: "スケジュールに余裕を持たせておきましょう。", en: "Let's leave some room in the schedule.", note: "leave room = 余裕を残す" },
  { id: "w2638-s09", ja: "ご期待に応えられるよう全力を尽くします。", en: "We'll do our best to meet your expectations.", note: "meet expectations = 期待に応える" },
  { id: "w2638-s10", ja: "その数字は概算ですので、後で精査します。", en: "That number is a rough estimate; I'll check it in detail later.", note: "rough estimate = 概算" },
  { id: "w2638-s11", ja: "一度、優先順位を見直す必要がありそうです。", en: "It seems we need to review our priorities.", note: "review = 見直す" },
  { id: "w2638-s12", ja: "本日の決定事項をメールでまとめて共有します。", en: "I'll summarize today's decisions in an email and share them.", note: "summarize = 要約する" },
  { id: "w2639-s01", ja: "お手数をおかけしますが、ご返信お待ちしております。", en: "Sorry for the trouble, but I look forward to your reply.", note: "look forward to your reply = 返信をお待ちする" },
  { id: "w2639-s02", ja: "そのプロジェクトは予定より一週間早く終わりました。", en: "The project finished a week ahead of schedule.", note: "ahead of schedule = 予定より早く" },
  { id: "w2639-s03", ja: "恐れ入りますが、もう一度ご説明いただけますか。", en: "I'm sorry, but could you explain that once more?", note: "丁寧に再説明を求める型" },
  { id: "w2639-s04", ja: "この問題の根本原因を突き止めましょう。", en: "Let's find the root cause of this problem.", note: "root cause = 根本原因" },
  { id: "w2639-s05", ja: "まずは小さく始めて、様子を見ましょう。", en: "Let's start small and see how it goes.", note: "start small = 小さく始める" },
  { id: "w2639-s06", ja: "その件は優先度が高いので、今日中に対応します。", en: "That's high priority, so I'll deal with it today.", note: "high priority = 優先度が高い" },
  { id: "w2639-s07", ja: "双方にとって良い結果を目指しましょう。", en: "Let's aim for a result that is good for both sides.", note: "win-winを目指す発想" },
  { id: "w2639-s08", ja: "予算内に収まるよう、計画を調整します。", en: "I'll adjust the plan to stay within budget.", note: "stay within budget = 予算内に収める" },
  { id: "w2639-s09", ja: "その提案には、いくつか確認したい点があります。", en: "I have a few points I'd like to check about that proposal.", note: "points to check = 確認事項" },
  { id: "w2639-s10", ja: "決定は来週まで保留にしましょう。", en: "Let's hold off on the decision until next week.", note: "hold off on = 保留にする" },
  { id: "w2639-s11", ja: "フィードバックをありがとうございます。改善に活かします。", en: "Thank you for the feedback. I'll use it to improve.", note: "use it to improve = 改善に活かす" },
  { id: "w2639-s12", ja: "引き続き、どうぞよろしくお願いいたします。", en: "I look forward to continuing to work with you.", note: "継続の関係を伝える挨拶" },
  { id: "w2640-s01", ja: "念のため、締切をもう一度確認させてください。", en: "Just to be sure, let me double-check the deadline.", note: "just to be sure = 念のため" },
  { id: "w2640-s02", ja: "その数字の根拠を教えていただけますか。", en: "Could you tell me what that number is based on?", note: "based on = 〜に基づく" },
  { id: "w2640-s03", ja: "今期の売上は前年を上回る見込みです。", en: "We expect this quarter's sales to beat last year's.", note: "beat = 上回る" },
  { id: "w2640-s04", ja: "この問題の原因を切り分けましょう。", en: "Let's narrow down the cause of this problem.", note: "narrow down = 絞り込む" },
  { id: "w2640-s05", ja: "お手数ですが、資料を再送いただけますか。", en: "Sorry to trouble you, but could you send the document again?", note: "Sorry to trouble you = お手数ですが" },
  { id: "w2640-s06", ja: "結論から申し上げると、計画は予定どおり進んでいます。", en: "To get to the point, the plan is on schedule.", note: "to get to the point = 結論から言うと" },
  { id: "w2640-s07", ja: "このリスクは事前に共有しておくべきでした。", en: "We should have shared this risk in advance.", note: "should have + 過去分詞 = 〜すべきだった" },
  { id: "w2640-s08", ja: "追加の費用が発生する場合は、必ず事前にご連絡します。", en: "If any extra costs come up, I'll let you know beforehand.", note: "come up = 発生する" },
  { id: "w2640-s09", ja: "全員の予定が合う時間を探しています。", en: "I'm looking for a time that works for everyone.", note: "work for = 都合が合う" },
  { id: "w2640-s10", ja: "この件は優先度を上げて対応します。", en: "I'll move this up the priority list.", note: "move up = 優先度を上げる" },
  { id: "w2640-s11", ja: "次回までに各自の担当を決めておきましょう。", en: "Let's decide who does what before the next meeting.", note: "who does what = 役割分担" },
  { id: "w2640-s12", ja: "厳しいご意見も含め、率直なご意見に感謝します。", en: "I appreciate your honest feedback, including the critical points.", note: "critical = 批判的な・厳しい" },
  { id: "w2641-s01", ja: "この資料に目を通しておいていただけますか。", en: "Could you look over this document beforehand?", note: "look over = ざっと目を通す" },
  { id: "w2641-s02", ja: "申し訳ありませんが、その締切は厳しいです。", en: "I'm afraid that deadline is going to be tight.", note: "I'm afraid ... = 残念な知らせの前置き" },
  { id: "w2641-s03", ja: "私の理解が正しいか確認させてください。", en: "Let me make sure I understand correctly.", note: "make sure = 確実にする・確認する" },
  { id: "w2641-s04", ja: "この問題は優先的に対応する必要があります。", en: "We need to deal with this issue as a priority.", note: "as a priority = 優先事項として" },
  { id: "w2641-s05", ja: "来週の会議の議題を送っていただけますか。", en: "Could you send me the agenda for next week's meeting?", note: "agenda = 議題・予定表" },
  { id: "w2641-s06", ja: "コスト削減のため、いくつか案を検討しています。", en: "We're considering a few options to cut costs.", note: "cut costs = 費用を削減する" },
  { id: "w2641-s07", ja: "ご不明な点があれば、遠慮なくお尋ねください。", en: "If anything is unclear, please feel free to ask.", note: "feel free to = 遠慮なく〜する" },
  { id: "w2641-s08", ja: "現時点では、まだ結論は出ていません。", en: "At this point, we haven't reached a conclusion yet.", note: "reach a conclusion = 結論に達する" },
  { id: "w2641-s09", ja: "そのスケジュールで問題ありません。", en: "That schedule works fine for us.", note: "work fine = 都合がよい・問題なく機能する" },
  { id: "w2641-s10", ja: "念のため、もう一度数字を確認してもらえますか。", en: "Just in case, could you check the figures once more?", note: "figures = 数字・データ" },
  { id: "w2641-s11", ja: "この件については、来週改めてご連絡します。", en: "I'll get back to you on this next week.", note: "get back to = 後で返答する" },
  { id: "w2641-s12", ja: "長期的には、このやり方の方が効率的です。", en: "In the long run, this approach is more efficient.", note: "in the long run = 長期的には" },
  { id: "w2642-s01", ja: "このプロジェクトの進捗を共有させてください。", en: "Let me give you an update on this project.", note: "give an update = 進捗を共有する" },
  { id: "w2642-s02", ja: "その点については私の見落としでした。申し訳ありません。", en: "That was an oversight on my part. I apologize.", note: "oversight = 見落とし・不注意" },
  { id: "w2642-s03", ja: "見積もりは明日までにお送りできます。", en: "I can send you the estimate by tomorrow.", note: "estimate = 見積もり" },
  { id: "w2642-s04", ja: "この方針で進めてよろしいでしょうか。", en: "Shall we go ahead with this plan?", note: "go ahead with = 〜を進める" },
  { id: "w2642-s05", ja: "少しお時間をいただければ、調べてお答えします。", en: "If you give me a moment, I'll look into it and get back to you.", note: "look into = 調べる" },
  { id: "w2642-s06", ja: "コストと品質のバランスを取る必要があります。", en: "We need to balance cost and quality.", note: "balance A and B = AとBの釣り合いを取る" },
  { id: "w2642-s07", ja: "その数字にはいくつか前提があります。", en: "There are a few assumptions behind those figures.", note: "assumption = 前提・仮定" },
  { id: "w2642-s08", ja: "ご都合のよい日程を2、3候補いただけますか。", en: "Could you give me two or three dates that work for you?", note: "候補日を複数もらう丁寧な依頼" },
  { id: "w2642-s09", ja: "問題が解決するまで、私が対応します。", en: "I'll handle this until the problem is solved.", note: "handle = 対応する" },
  { id: "w2642-s10", ja: "この件は経営陣の承認が必要です。", en: "This will need approval from management.", note: "approval = 承認" },
  { id: "w2642-s11", ja: "遠回しに言わず、率直にお伝えします。", en: "I'll be direct rather than beating around the bush.", note: "beat around the bush = 遠回しに言う" },
  { id: "w2642-s12", ja: "ご期待に応えられるよう全力を尽くします。", en: "I'll do my best to meet your expectations.", note: "meet expectations = 期待に応える" },
  { id: "w2643-s01", ja: "本日はお時間をいただきありがとうございます。", en: "Thank you for taking the time to meet today.", note: "会議冒頭の定番の挨拶" },
  { id: "w2643-s02", ja: "まず、前回の要点を振り返らせてください。", en: "First, let me recap the main points from last time.", note: "recap = 要点を振り返る" },
  { id: "w2643-s03", ja: "その案には賛成ですが、一つ懸念があります。", en: "I agree with the idea, but I have one concern.", note: "賛成と懸念をセットで伝える型" },
  { id: "w2643-s04", ja: "予算内で収まるか確認する必要があります。", en: "We need to check whether it fits within the budget.", note: "fit within the budget = 予算内に収まる" },
  { id: "w2643-s05", ja: "詳細は後ほどメールでお送りします。", en: "I'll send you the details by email later.", note: "" },
  { id: "w2643-s06", ja: "この件は専門のチームに引き継ぎます。", en: "I'll hand this over to the specialist team.", note: "hand over = 引き継ぐ" },
  { id: "w2643-s07", ja: "想定していなかった問題が出てきました。", en: "An issue has come up that we did not expect.", note: "come up = 生じる・持ち上がる" },
  { id: "w2643-s08", ja: "もう少し情報をいただければ助かります。", en: "It would help if you could give me a little more information.", note: "It would help if ... = 〜していただけると助かる" },
  { id: "w2643-s09", ja: "全体のスケジュールを一度見直しましょう。", en: "Let's review the overall schedule once.", note: "review = 見直す" },
  { id: "w2643-s10", ja: "結果が出次第、すぐにご報告します。", en: "I'll report to you as soon as we have the results.", note: "as soon as = 〜次第すぐに" },
  { id: "w2643-s11", ja: "その条件であれば、前向きに検討できます。", en: "On those terms, we can seriously consider it.", note: "on those terms = その条件で" },
  { id: "w2643-s12", ja: "何かあれば、いつでもご連絡ください。", en: "Please contact me anytime if anything comes up.", note: "anytime = いつでも" },
  { id: "w2644-s01", ja: "この点について、皆さんのご意見を伺いたいです。", en: "I'd like to hear everyone's opinion on this point.", note: "I'd like to hear ... = 〜の意見を聞きたい" },
  { id: "w2644-s02", ja: "申し訳ありませんが、少し遅れて参加します。", en: "I'm sorry, but I'll be joining a little late.", note: "join late = 遅れて参加する" },
  { id: "w2644-s03", ja: "その件は確認してから折り返します。", en: "Let me check on that and get back to you.", note: "check on = 確認する" },
  { id: "w2644-s04", ja: "今回の目標を改めて確認しましょう。", en: "Let's go over our goal for this project again.", note: "go over = 再確認する・見直す" },
  { id: "w2644-s05", ja: "資料は会議の前日までにお送りします。", en: "I'll send the materials by the day before the meeting.", note: "by the day before = 前日までに" },
  { id: "w2644-s06", ja: "この作業には思ったより時間がかかりそうです。", en: "This task looks like it will take longer than I expected.", note: "take longer than expected = 予想より時間がかかる" },
  { id: "w2644-s07", ja: "ご指摘ありがとうございます。すぐに修正します。", en: "Thank you for pointing that out. I'll fix it right away.", note: "point out = 指摘する" },
  { id: "w2644-s08", ja: "予算については別途ご相談させてください。", en: "Let me discuss the budget with you separately.", note: "separately = 別途・別に" },
  { id: "w2644-s09", ja: "全員が同じ理解でいるか確認したいです。", en: "I want to make sure we are all on the same page.", note: "on the same page = 認識が一致している" },
  { id: "w2644-s10", ja: "ご不便をおかけして申し訳ありません。", en: "I'm sorry for the inconvenience.", note: "inconvenience = 不便・迷惑" },
  { id: "w2644-s11", ja: "では、次のステップに移りましょう。", en: "Well then, let's move on to the next step.", note: "move on to = 次へ進む" },
  { id: "w2644-s12", ja: "引き続き状況を注視します。", en: "We'll keep a close eye on the situation.", note: "keep a close eye on = 注意深く見守る" },
  { id: "w2645-s01", ja: "一つ確認させてください。", en: "Let me just confirm one thing.", note: "Let me just confirm = 確認させてください" },
  { id: "w2645-s02", ja: "では、本題に入りましょう。", en: "Well then, let's get down to business.", note: "get down to business = 本題に入る" },
  { id: "w2645-s03", ja: "その点については後ほど触れます。", en: "I'll come back to that point later.", note: "come back to = 後で戻る・触れる" },
  { id: "w2645-s04", ja: "簡単に背景を説明させてください。", en: "Let me give you some quick background.", note: "background = 背景・経緯" },
  { id: "w2645-s05", ja: "結論から申し上げます。", en: "Let me start with the conclusion.", note: "start with = ～から始める" },
  { id: "w2645-s06", ja: "詳細は追ってメールでお送りします。", en: "I'll follow up with the details by email.", note: "follow up = 追って連絡する" },
  { id: "w2645-s07", ja: "そのスケジュールは少し厳しいかもしれません。", en: "That schedule might be a little tight.", note: "tight = (日程が)厳しい・きつい" },
  { id: "w2645-s08", ja: "何か見落としていないか確認させてください。", en: "Let me make sure we're not missing anything.", note: "miss = 見落とす" },
  { id: "w2645-s09", ja: "ご都合のよい時間を教えていただけますか。", en: "Could you let me know what time works for you?", note: "works for you = 都合が合う" },
  { id: "w2645-s10", ja: "この件は私が引き受けます。", en: "I'll take care of this one.", note: "take care of = 引き受ける・対応する" },
  { id: "w2645-s11", ja: "少し考える時間をいただけますか。", en: "Could I have some time to think it over?", note: "think over = じっくり考える" },
  { id: "w2645-s12", ja: "ご期待に応えられるよう努めます。", en: "I'll do my best to meet your expectations.", note: "meet expectations = 期待に応える" },
  { id: "w2646-s01", ja: "差し支えなければ、理由を伺えますか。", en: "If you don't mind, could I ask the reason?", note: "if you don't mind = 差し支えなければ" },
  { id: "w2646-s02", ja: "念のため、もう一度確認させてください。", en: "Just to be sure, let me check once more.", note: "just to be sure = 念のため" },
  { id: "w2646-s03", ja: "その方向で進めて問題ないでしょうか。", en: "Are you okay with us moving ahead in that direction?", note: "move ahead = 進める" },
  { id: "w2646-s04", ja: "こちらの手違いでした。申し訳ありません。", en: "That was our mistake. I apologize.", note: "our mistake = こちらの手違い" },
  { id: "w2646-s05", ja: "率直なご意見をお聞かせください。", en: "Please give me your honest opinion.", note: "honest opinion = 率直な意見" },
  { id: "w2646-s06", ja: "期限に間に合わせるよう最善を尽くします。", en: "I'll do my best to meet the deadline.", note: "meet the deadline = 期限に間に合わせる" },
  { id: "w2646-s07", ja: "この点について補足させてください。", en: "Let me add a little to this point.", note: "add to = 補足する" },
  { id: "w2646-s08", ja: "後ほど議事録を共有します。", en: "I'll share the meeting notes later.", note: "meeting notes = 議事録" },
  { id: "w2646-s09", ja: "ご質問があればいつでもどうぞ。", en: "Feel free to ask if you have any questions.", note: "feel free to = 遠慮なく～する" },
  { id: "w2646-s10", ja: "そろそろ結論を出しましょう。", en: "Let's try to reach a decision soon.", note: "reach a decision = 結論を出す" },
  { id: "w2646-s11", ja: "想定の範囲内です、ご心配なく。", en: "It's within what we expected, so don't worry.", note: "within what we expected = 想定の範囲内" },
  { id: "w2646-s12", ja: "引き続きよろしくお願いします。", en: "Thank you, and I look forward to working with you.", note: "look forward to ~ing = ～を楽しみにする" },
  { id: "w2647-s01", ja: "お忙しいところ恐れ入ります。", en: "I'm sorry to bother you when you're busy.", note: "sorry to bother you = お忙しいところ恐れ入ります" },
  { id: "w2647-s02", ja: "こちらで対応いたします。", en: "I'll handle it on our end.", note: "on our end = こちら側で" },
  { id: "w2647-s03", ja: "認識に相違があるようです。", en: "It seems we have a different understanding.", note: "different understanding = 認識の相違" },
  { id: "w2647-s04", ja: "念のため、書面で残しておきましょう。", en: "Just in case, let's put it in writing.", note: "put it in writing = 書面にする" },
  { id: "w2647-s05", ja: "その案には賛成しかねます。", en: "I'm afraid I can't agree with that idea.", note: "I'm afraid I can't ~ = 残念ながら～できません" },
  { id: "w2647-s06", ja: "現時点では何とも言えません。", en: "I can't say for certain at this point.", note: "at this point = 現時点では" },
  { id: "w2647-s07", ja: "優先順位をつけて進めましょう。", en: "Let's prioritize and move forward.", note: "prioritize = 優先順位をつける" },
  { id: "w2647-s08", ja: "追加の費用が発生する可能性があります。", en: "Additional costs may arise.", note: "arise = 生じる・発生する" },
  { id: "w2647-s09", ja: "ご協力に感謝いたします。", en: "I appreciate your cooperation.", note: "appreciate = 感謝する" },
  { id: "w2647-s10", ja: "念のため控えを取っておきます。", en: "I'll keep a copy, just to be safe.", note: "keep a copy = 控えを取る" },
  { id: "w2647-s11", ja: "そろそろお時間でしょうか。", en: "Are we about out of time?", note: "out of time = 時間切れ" },
  { id: "w2647-s12", ja: "本日はありがとうございました。", en: "Thank you for your time today.", note: "Thank you for your time = お時間をありがとうございます" },
  { id: "w2648-s01", ja: "まずは結論からお伝えします。", en: "Let me tell you the conclusion first.", note: "conclusion = 結論" },
  { id: "w2648-s02", ja: "ここまででご理解いただけましたでしょうか。", en: "Does that make sense so far?", note: "make sense = 理解できる・筋が通る" },
  { id: "w2648-s03", ja: "その件は一度持ち帰って検討します。", en: "Let me take that back and think it over.", note: "take back = 持ち帰る" },
  { id: "w2648-s04", ja: "スケジュールを前倒しできますか。", en: "Could we move the schedule up?", note: "move up = 前倒しする" },
  { id: "w2648-s05", ja: "詳細を詰めていきましょう。", en: "Let's work out the details.", note: "work out = 詰める・まとめる" },
  { id: "w2648-s06", ja: "念のため、一点だけ補足させてください。", en: "Just one more thing I'd like to add.", note: "add = 補足する" },
  { id: "w2648-s07", ja: "ご期待に沿えず申し訳ありません。", en: "I'm sorry we fell short of your expectations.", note: "fall short of = 及ばない・期待を下回る" },
  { id: "w2648-s08", ja: "追って正式にご連絡いたします。", en: "I'll contact you officially in due course.", note: "in due course = 追って・そのうち" },
  { id: "w2648-s09", ja: "その前提で進めてよろしいですか。", en: "May I proceed on that assumption?", note: "assumption = 前提・仮定" },
  { id: "w2648-s10", ja: "一旦ここで区切りましょう。", en: "Let's pause here for now.", note: "pause = 区切る・中断する" },
  { id: "w2648-s11", ja: "お手数ですが、ご確認をお願いします。", en: "Sorry to trouble you, but please check this.", note: "sorry to trouble you = お手数ですが" },
  { id: "w2648-s12", ja: "良いお年をお迎えください。", en: "I hope you have a happy New Year.", note: "happy New Year = 良いお年を" },
  { id: "w2649-s01", ja: "本題に入りましょう。", en: "Let's get down to business.", note: "get down to business = 本題に入る" },
  { id: "w2649-s02", ja: "現時点で分かっていることを共有します。", en: "Let me share what we know so far.", note: "so far = 現時点まで" },
  { id: "w2649-s03", ja: "それは私の担当範囲外です。", en: "That's outside my area of responsibility.", note: "area of responsibility = 担当範囲" },
  { id: "w2649-s04", ja: "誤解があったようです。", en: "It seems there was a misunderstanding.", note: "misunderstanding = 誤解" },
  { id: "w2649-s05", ja: "こちらで対応します。", en: "I'll take care of it.", note: "take care of = 対応する・引き受ける" },
  { id: "w2649-s06", ja: "優先順位を見直す必要があります。", en: "We need to reconsider our priorities.", note: "reconsider = 見直す / priorities = 優先順位" },
  { id: "w2649-s07", ja: "最新の状況を教えていただけますか。", en: "Could you give me an update?", note: "update = 最新情報" },
  { id: "w2649-s08", ja: "その数字の根拠は何ですか。", en: "What are these figures based on?", note: "based on = 〜に基づく" },
  { id: "w2649-s09", ja: "期限に間に合いそうにありません。", en: "I'm afraid we won't make the deadline.", note: "make the deadline = 期限に間に合う" },
  { id: "w2649-s10", ja: "代替案を用意しています。", en: "We have a backup plan ready.", note: "backup plan = 代替案・予備の計画" },
  { id: "w2649-s11", ja: "今年も大変お世話になりました。", en: "Thank you for all your help this year.", note: "年末の定番の挨拶" },
  { id: "w2649-s12", ja: "来年もよろしくお願いいたします。", en: "I look forward to working with you again next year.", note: "look forward to ...ing = 〜を楽しみにする" },
  { id: "w2650-s01", ja: "ご提案ありがとうございます。", en: "Thank you for your proposal.", note: "proposal = 提案" },
  { id: "w2650-s02", ja: "少し確認させてください。", en: "Let me double-check that.", note: "double-check = よく確認する" },
  { id: "w2650-s03", ja: "結論を急ぎすぎないようにしましょう。", en: "Let's not rush to a conclusion.", note: "rush to = 急いで〜する" },
  { id: "w2650-s04", ja: "この点について補足があります。", en: "I have something to add on this point.", note: "add = 補足する・付け加える" },
  { id: "w2650-s05", ja: "予算内に収める必要があります。", en: "We need to stay within budget.", note: "stay within budget = 予算内に収める" },
  { id: "w2650-s06", ja: "認識に相違があるようです。", en: "It seems we're not on the same page.", note: "on the same page = 認識が一致している" },
  { id: "w2650-s07", ja: "折り返しご連絡します。", en: "I'll call you back shortly.", note: "call back = 折り返し電話する" },
  { id: "w2650-s08", ja: "まず優先順位を決めましょう。", en: "Let's set our priorities first.", note: "set priorities = 優先順位を決める" },
  { id: "w2650-s09", ja: "その条件は受け入れかねます。", en: "I'm afraid we can't accept those terms.", note: "terms = 条件" },
  { id: "w2650-s10", ja: "引き続きよろしくお願いいたします。", en: "Thank you for your continued support.", note: "continued support = 引き続きのご支援" },
  { id: "w2650-s11", ja: "なるべく早くお返事します。", en: "I'll reply as soon as I can.", note: "as soon as I can = できるだけ早く" },
  { id: "w2650-s12", ja: "この件は私が責任を持ちます。", en: "I'll take responsibility for this.", note: "take responsibility for = 〜の責任を持つ" },
  { id: "w2651-s01", ja: "ご確認いただけますでしょうか。", en: "Could you confirm this for me?", note: "confirm = 確認する" },
  { id: "w2651-s02", ja: "もう少し詳しく教えていただけますか。", en: "Could you tell me more about that?", note: "丁寧に詳細を求める型" },
  { id: "w2651-s03", ja: "私の理解では、こういうことです。", en: "The way I understand it is this.", note: "The way I understand it = 私の理解では" },
  { id: "w2651-s04", ja: "問題が起きたらすぐ知らせてください。", en: "Please let me know right away if any problem comes up.", note: "come up = 持ち上がる・起きる" },
  { id: "w2651-s05", ja: "それは想定外でした。", en: "That was unexpected.", note: "unexpected = 予想外の" },
  { id: "w2651-s06", ja: "条件を交渉させていただきたいのですが。", en: "I'd like to negotiate the terms.", note: "negotiate = 交渉する" },
  { id: "w2651-s07", ja: "予定を調整し直します。", en: "I'll rearrange my schedule.", note: "rearrange = 調整し直す" },
  { id: "w2651-s08", ja: "今後の見通しを共有させてください。", en: "Let me share my outlook with you.", note: "outlook = 見通し" },
  { id: "w2651-s09", ja: "ご都合のよい時間はいつでしょうか。", en: "When would be a good time for you?", note: "日程調整の定番" },
  { id: "w2651-s10", ja: "こちらの不手際でした。申し訳ありません。", en: "That was our mistake. I'm sorry.", note: "率直に非を認める表現" },
  { id: "w2651-s11", ja: "前向きに検討いたします。", en: "I'll give it serious thought.", note: "give it serious thought = 真剣に検討する" },
  { id: "w2651-s12", ja: "良い週末をお過ごしください。", en: "Have a good weekend.", note: "週末前の別れの挨拶" },
  { id: "w2652-s01", ja: "本年は大変お世話になりました。", en: "Thank you very much for everything this year.", note: "年末の定番の挨拶" },
  { id: "w2652-s02", ja: "来年もどうぞよろしくお願いします。", en: "I look forward to working with you next year too.", note: "look forward to ...ing = 楽しみにする" },
  { id: "w2652-s03", ja: "年明けに改めてご連絡します。", en: "I'll contact you again early in the new year.", note: "early in the new year = 年明け早々に" },
  { id: "w2652-s04", ja: "年内に仕上げるようにします。", en: "I'll try to finish it before the end of the year.", note: "before the end of the year = 年内に" },
  { id: "w2652-s05", ja: "休暇中は連絡が取りにくくなります。", en: "I'll be hard to reach during the holidays.", note: "hard to reach = 連絡が取りにくい" },
  { id: "w2652-s06", ja: "今年の目標はおおむね達成できました。", en: "We mostly achieved our goals this year.", note: "mostly = おおむね" },
  { id: "w2652-s07", ja: "来期の計画を立て始めましょう。", en: "Let's start planning for next term.", note: "next term = 来期" },
  { id: "w2652-s08", ja: "反省点を次に生かしましょう。", en: "Let's learn from this and do better next time.", note: "learn from = 〜から学ぶ・教訓にする" },
  { id: "w2652-s09", ja: "ご多忙のところ恐れ入ります。", en: "I'm sorry to bother you when you're so busy.", note: "丁寧な前置き" },
  { id: "w2652-s10", ja: "こちらで一旦まとめます。", en: "I'll pull this together on my end.", note: "pull together = まとめる / on my end = こちら側で" },
  { id: "w2652-s11", ja: "認識に齟齬がないか確認させてください。", en: "Let me make sure we're not misunderstanding each other.", note: "make sure = 確かめる" },
  { id: "w2652-s12", ja: "それでは、良いお年を。", en: "Well then, have a happy new year.", note: "年末の別れの挨拶" }
];

/* 型・表現の追加（phrases.js の items と同スキーマ: {id, en, ja, tip}） */
KE_DATA.extraPhrases = [
  { id: "w2628-p01", en: "Could you walk me through your thinking?", ja: "どういう考えでそうしたのか、順を追って教えてもらえますか。", tip: "詰問にならない確認の型" },
  { id: "w2628-p02", en: "Here's what I'd suggest instead.", ja: "代わりに、こうしてはどうでしょう。", tip: "建設的な代案の切り出し" },
  { id: "w2628-p03", en: "I'm on a tight deadline — can this wait until Friday?", ja: "締切が迫っているので、この件は金曜まで待てますか。", tip: "on a tight deadline = 締切に追われている" },
  { id: "w2628-p04", en: "Let's take this offline.", ja: "この話は会議の後で個別にやりましょう。", tip: "会議の脱線を止める定番" },
  { id: "w2628-p05", en: "I'll keep you posted.", ja: "進捗があれば随時お知らせします。", tip: "keep you posted = 逐次報告する" },
  { id: "w2628-p06", en: "Can we lock in the date?", ja: "日程を確定してしまいましょうか。", tip: "lock in = 確定させる" },
  { id: "w2628-p07", en: "That works for me.", ja: "私はそれで大丈夫です。", tip: "日程・提案への同意の最短形" },
  { id: "w2628-p08", en: "I owe you one.", ja: "一つ借りができました（ありがとう）。", tip: "助けてもらった時のカジュアルな感謝" },
  { id: "w2630-p01", en: "Let me play that back to make sure I understand.", ja: "理解が合っているか、言い直して確認させてください。", tip: "play back = 復唱して確認する" },
  { id: "w2630-p02", en: "That's outside my area, but I can connect you with the right person.", ja: "それは私の担当外ですが、適任者におつなぎできます。", tip: "できない時の丁寧な受け渡し" },
  { id: "w2630-p03", en: "Let's not reinvent the wheel.", ja: "一から作り直すのはやめましょう（既存を活かそう）。", tip: "reinvent the wheel = 無駄に一から作る" },
  { id: "w2630-p04", en: "Can you give me the short version?", ja: "手短に要点だけ教えてもらえますか。", tip: "the short version = 要約版" },
  { id: "w2630-p05", en: "I'll take it from here.", ja: "ここからは私が引き継ぎます。", tip: "take it from here = 以降を引き受ける" },
  { id: "w2630-p06", en: "Let's touch base next week.", ja: "来週、状況をすり合わせましょう。", tip: "touch base = 近況を確認し合う" },
  { id: "w2630-p07", en: "That's a hard no for us, unfortunately.", ja: "残念ですが、それは我々には受け入れられません。", tip: "a hard no = きっぱりした拒否" },
  { id: "w2630-p08", en: "Let's circle back once we have the data.", ja: "データが揃ってから改めて議論しましょう。", tip: "circle back = 後で改めて取り上げる" },
  { id: "w2632-p01", en: "Let me get back to you on that.", ja: "その件は後ほど回答します。", tip: "即答を避ける丁寧な保留" },
  { id: "w2632-p02", en: "Correct me if I'm wrong, but ...", ja: "間違っていたら指摘してほしいのですが…", tip: "やわらかく確認・反論する前置き" },
  { id: "w2632-p03", en: "That's a good point.", ja: "それは良い指摘ですね。", tip: "相手の意見を受け止める一言" },
  { id: "w2632-p04", en: "Let's keep it simple.", ja: "シンプルにいきましょう。", tip: "複雑化を避ける提案" },
  { id: "w2632-p05", en: "Can we put a pin in that for now?", ja: "それは一旦保留にできますか。", tip: "put a pin in = 一旦置いておく" },
  { id: "w2632-p06", en: "I'll loop you in when it's ready.", ja: "準備ができたら共有します。", tip: "loop you in = 情報共有の輪に入れる" },
  { id: "w2632-p07", en: "Where do we go from here?", ja: "ここからどう進めましょうか。", tip: "次の一手を促す" },
  { id: "w2632-p08", en: "Let's call it a day.", ja: "今日はここまでにしましょう。", tip: "会議・作業を切り上げる定番" },
  { id: "w2634-p01", en: "Let's not lose sight of the goal.", ja: "目的を見失わないようにしましょう。", tip: "lose sight of = 見失う" },
  { id: "w2634-p02", en: "Can you give me a rough estimate?", ja: "おおよその見積もりをもらえますか。", tip: "rough estimate = 概算" },
  { id: "w2634-p03", en: "I see where you're coming from.", ja: "おっしゃる趣旨は分かります。", tip: "相手の立場に理解を示す一言" },
  { id: "w2634-p04", en: "Let's play it by ear.", ja: "様子を見ながら進めましょう。", tip: "play it by ear = 臨機応変に対応する" },
  { id: "w2634-p05", en: "That's on my radar.", ja: "それは把握しています。", tip: "on my radar = 認識済み・気にかけている" },
  { id: "w2634-p06", en: "Let's touch base after lunch.", ja: "昼食後に状況を確認し合いましょう。", tip: "touch base = 近況を確認する" },
  { id: "w2634-p07", en: "I'll run it by my manager.", ja: "上司に確認してみます。", tip: "run it by = 〜に相談・確認する" },
  { id: "w2634-p08", en: "Let's park this and move on.", ja: "これは一旦置いて先に進みましょう。", tip: "park = 一旦保留にする" },
  { id: "w2636-p01", en: "Let me play devil's advocate for a moment.", ja: "少しあえて反対の立場から言わせてください。", tip: "議論を深めるための前置き" },
  { id: "w2636-p02", en: "Let's not reinvent the wheel.", ja: "一から作り直すのはやめましょう。", tip: "reinvent the wheel = 車輪の再発明（無駄なやり直し）" },
  { id: "w2636-p03", en: "Can we take this offline?", ja: "この件は後で個別に話しませんか。", tip: "take offline = 会議の場でなく後で個別に話す" },
  { id: "w2636-p04", en: "I'll circle back on that.", ja: "その件はまた改めて連絡します。", tip: "circle back = 後で戻って対応する" },
  { id: "w2636-p05", en: "Let's align on the next steps.", ja: "次のステップについて認識を合わせましょう。", tip: "align on = 〜で合意・認識を揃える" },
  { id: "w2636-p06", en: "That's a fair point.", ja: "それはもっともな指摘ですね。", tip: "相手の意見を尊重して受け止める型" },
  { id: "w2636-p07", en: "Let's keep this on the back burner for now.", ja: "これはひとまず優先度を下げておきましょう。", tip: "on the back burner = 後回しにする" },
  { id: "w2636-p08", en: "Correct me if I'm wrong, but ...", ja: "間違っていたら訂正してほしいのですが…", tip: "認識確認をやわらかく切り出す型" },
  { id: "w2638-p01", en: "Let's put a pin in that for now.", ja: "それは一旦置いておきましょう。", tip: "put a pin in = 保留にする" },
  { id: "w2638-p02", en: "Just to play it back to you, ...", ja: "確認のため繰り返しますと…", tip: "play back = 復唱して確認する" },
  { id: "w2638-p03", en: "Let's not lose sight of the goal.", ja: "目標を見失わないようにしましょう。", tip: "lose sight of = 見失う" },
  { id: "w2638-p04", en: "That's outside my area of expertise.", ja: "それは私の専門外です。", tip: "area of expertise = 専門分野" },
  { id: "w2638-p05", en: "I'll keep you posted.", ja: "随時ご報告します。", tip: "keep someone posted = 随時知らせる" },
  { id: "w2638-p06", en: "Let's give it a shot.", ja: "とりあえずやってみましょう。", tip: "give it a shot = 試しにやってみる" },
  { id: "w2638-p07", en: "Let's circle back to this after lunch.", ja: "この件は昼食後にまた戻りましょう。", tip: "circle back to = 〜に後で戻る" },
  { id: "w2638-p08", en: "Let's agree to disagree on this one.", ja: "この件は見解の相違ということにしましょう。", tip: "対立を穏やかに収める型" },
  { id: "w2640-p01", en: "Let me get the ball rolling.", ja: "まず口火を切らせてください（始めましょう）。", tip: "get the ball rolling = 物事を始める" },
  { id: "w2640-p02", en: "Can we nail down the details?", ja: "細部を固めてしまえますか。", tip: "nail down = 確定させる・詰める" },
  { id: "w2640-p03", en: "I'll flag it to the team.", ja: "チームに注意喚起しておきます。", tip: "flag = 注意を促す・共有する" },
  { id: "w2640-p04", en: "Let's not get ahead of ourselves.", ja: "先走らないようにしましょう。", tip: "get ahead of oneself = 先走る" },
  { id: "w2640-p05", en: "That's the gist of it.", ja: "要点はそんなところです。", tip: "the gist = 要旨・要点" },
  { id: "w2640-p06", en: "Can you ballpark the cost?", ja: "費用をざっくり見積もってもらえますか。", tip: "ballpark = 概算する（口語）" },
  { id: "w2640-p07", en: "Let's keep each other in the loop.", ja: "お互い情報を共有し合いましょう。", tip: "in the loop = 情報を共有している状態" },
  { id: "w2640-p08", en: "I'll take that as a yes.", ja: "では了承いただいたものとします。", tip: "やんわり同意を確認する型" },
  { id: "w2642-p01", en: "Let's hit the ground running.", ja: "最初から全力で取りかかりましょう。", tip: "hit the ground running = 勢いよく始める" },
  { id: "w2642-p02", en: "That's not set in stone yet.", ja: "それはまだ確定ではありません。", tip: "set in stone = 変更不可に決まっている" },
  { id: "w2642-p03", en: "Let me play catch-up.", ja: "遅れている分を取り戻させてください。", tip: "play catch-up = 遅れを取り戻す" },
  { id: "w2642-p04", en: "I'm drawing a blank.", ja: "ど忘れして思い出せません。", tip: "draw a blank = 思い出せない・何も浮かばない" },
  { id: "w2642-p05", en: "Let's move the needle on this.", ja: "これで実際に成果を動かしましょう。", tip: "move the needle = 目に見える変化を生む" },
  { id: "w2642-p06", en: "That's a bit of a stretch for us.", ja: "それは我々には少し無理があります。", tip: "a stretch = やや無理がある・背伸び" },
  { id: "w2642-p07", en: "I'll ping you when it's ready.", ja: "準備ができたら連絡します。", tip: "ping = （軽く）連絡する（口語）" },
  { id: "w2642-p08", en: "Let's wrap up here.", ja: "ここで締めくくりましょう。", tip: "wrap up = 締めくくる・終える" },
  { id: "w2644-p01", en: "Let's take it one step at a time.", ja: "一歩ずつ進めましょう。", tip: "焦らず順を追う時の定番" },
  { id: "w2644-p02", en: "That's a load off my mind.", ja: "それで肩の荷が下りました。", tip: "a load off one's mind = 肩の荷が下りる" },
  { id: "w2644-p03", en: "Can I run something by you?", ja: "ちょっと相談してもいいですか。", tip: "run something by someone = 〜に意見を聞く・相談する" },
  { id: "w2644-p04", en: "Let's not jump to conclusions.", ja: "早まって結論を出すのはやめましょう。", tip: "jump to conclusions = 早合点する" },
  { id: "w2644-p05", en: "I'll leave it up to you.", ja: "お任せします。", tip: "leave it up to you = 判断を委ねる" },
  { id: "w2644-p06", en: "That's easier said than done.", ja: "言うは易く行うは難し、ですね。", tip: "easier said than done = 言うは易し" },
  { id: "w2644-p07", en: "Let's split the difference.", ja: "間を取りましょう（折半しましょう）。", tip: "split the difference = 差を折半する・妥協する" },
  { id: "w2644-p08", en: "Keep up the good work.", ja: "この調子で頑張ってください。", tip: "励ましの定番表現" },
  { id: "w2646-p01", en: "Let me play devil's advocate for a moment.", ja: "あえて反対の立場で考えてみます。", tip: "議論を深めるための前置き" },
  { id: "w2646-p02", en: "Correct me if I'm wrong, but...", ja: "間違っていたら訂正してほしいのですが…", tip: "確認しながら切り出す型" },
  { id: "w2646-p03", en: "Let's circle back to that later.", ja: "その件には後で戻りましょう。", tip: "circle back = 後で立ち返る" },
  { id: "w2646-p04", en: "That's a fair point.", ja: "もっともなご指摘です。", tip: "相手の意見を認める一言" },
  { id: "w2646-p05", en: "Let's touch base next week.", ja: "来週、状況を確認し合いましょう。", tip: "touch base = 連絡を取り合う" },
  { id: "w2646-p06", en: "Let's not reinvent the wheel.", ja: "一から作り直す必要はありません。", tip: "reinvent the wheel = 無駄に一からやり直す" },
  { id: "w2646-p07", en: "Let's take this offline.", ja: "この件は後で個別に話しましょう。", tip: "take offline = 別途話す" },
  { id: "w2646-p08", en: "Let's keep our options open.", ja: "選択肢は残しておきましょう。", tip: "keep options open = 可能性を残す" },
  { id: "w2648-p01", en: "Let's get the ball rolling.", ja: "では始めましょう（物事を動かしましょう）。", tip: "get the ball rolling = 着手する" },
  { id: "w2648-p02", en: "I'll keep you posted.", ja: "追って状況をお知らせします。", tip: "keep you posted = 随時報告する" },
  { id: "w2648-p03", en: "Let's touch on that briefly.", ja: "その点に少しだけ触れておきましょう。", tip: "touch on = 軽く触れる" },
  { id: "w2648-p04", en: "That's beyond my control.", ja: "それは私の力の及ぶ範囲外です。", tip: "beyond one's control = 制御できない" },
  { id: "w2648-p05", en: "Let's break it down step by step.", ja: "一歩ずつ分解して考えましょう。", tip: "break down = 細かく分ける" },
  { id: "w2648-p06", en: "I'd appreciate your feedback.", ja: "ご意見をいただけると助かります。", tip: "feedback = 意見・感想" },
  { id: "w2648-p07", en: "Let's wrap up for today.", ja: "今日はこの辺りで締めましょう。", tip: "wrap up = 締めくくる" },
  { id: "w2648-p08", en: "I'll get back to you on that.", ja: "その件は改めてご連絡します。", tip: "get back to you = 追って返答する" },
  { id: "w2650-p01", en: "Let me make sure I've got this right.", ja: "認識が正しいか確認させてください。", tip: "確認を丁寧に切り出す型" },
  { id: "w2650-p02", en: "Can we circle back to that later?", ja: "その件には後で戻ってもいいですか。", tip: "circle back = 後で改めて取り上げる" },
  { id: "w2650-p03", en: "I see where you're coming from.", ja: "おっしゃることは分かります。", tip: "相手の立場に理解を示す定番" },
  { id: "w2650-p04", en: "Let's touch base next week.", ja: "来週、状況を共有し合いましょう。", tip: "touch base = 近況を確認し合う" },
  { id: "w2650-p05", en: "That's a fair point.", ja: "それはもっともな指摘です。", tip: "相手の意見を認める一言" },
  { id: "w2650-p06", en: "Let me loop in my manager.", ja: "上司にも共有しておきます。", tip: "loop in = 関係者を話に加える" },
  { id: "w2650-p07", en: "We're on the same page, then.", ja: "では、認識は一致していますね。", tip: "on the same page = 認識が一致している" },
  { id: "w2650-p08", en: "Let's call it a day.", ja: "今日はこれで終わりにしましょう。", tip: "call it a day = 仕事を切り上げる" },
  { id: "w2652-p01", en: "Let's aim to wrap this up by Friday.", ja: "金曜までにこれを片づけることを目指しましょう。", tip: "wrap up = 終わらせる・片づける" },
  { id: "w2652-p02", en: "Correct me if I'm wrong.", ja: "間違っていたら指摘してください。", tip: "確認・訂正を促す前置き" },
  { id: "w2652-p03", en: "I'll leave that up to you.", ja: "それはあなたにお任せします。", tip: "leave ... up to you = 〜に任せる" },
  { id: "w2652-p04", en: "Let's keep this between us for now.", ja: "今のところ、これは内密にしておきましょう。", tip: "between us = ここだけの話" },
  { id: "w2652-p05", en: "That's easier said than done.", ja: "言うは易く行うは難し、ですね。", tip: "ことわざ的な定番表現" },
  { id: "w2652-p06", en: "Let me sleep on it.", ja: "一晩考えさせてください。", tip: "sleep on it = 即決せず一晩考える" },
  { id: "w2652-p07", en: "We're almost there.", ja: "もう少しで完成です。", tip: "almost there = 目標まであと少し" },
  { id: "w2652-p08", en: "Let's pick up where we left off.", ja: "前回の続きから始めましょう。", tip: "pick up where we left off = 中断した所から再開する" }
];

/* シャドーイングの追加スクリプト（shadowing.js と同スキーマ） */
KE_DATA.extraShadowing = [
  {
    id: "w2628-sh1",
    title: "上司との1on1（フィードバック面談）",
    level: "★★☆",
    description: "褒められた点と改善点を受け止め、自分から機会を求める1on1の場面。",
    lines: [
      { s: "A", en: "Thanks for making time for our one-on-one today.", ja: "今日は1on1の時間を取ってくれてありがとう。" },
      { s: "B", en: "Of course. I've been looking forward to it.", ja: "もちろんです。楽しみにしていました。" },
      { s: "A", en: "First, your analysis last week was excellent. The client loved it.", ja: "まず、先週の分析は素晴らしかった。クライアントも高く評価していたよ。" },
      { s: "B", en: "Thank you. I spent a lot of time checking the data.", ja: "ありがとうございます。データの確認に時間をかけました。" },
      { s: "A", en: "One thing to work on is speaking up earlier in meetings.", ja: "一つ改善してほしいのは、会議でもっと早く発言することだね。" },
      { s: "B", en: "I see. Sometimes I wait too long for the perfect moment.", ja: "なるほど。完璧なタイミングを待ちすぎることがあります。" },
      { s: "A", en: "Your ideas are good, so share them even if they're not perfect.", ja: "君のアイデアは良いのだから、完璧でなくても共有してほしい。" },
      { s: "B", en: "Understood. I'll aim to speak at least once in every meeting.", ja: "わかりました。毎回の会議で最低一度は発言するようにします。" },
      { s: "A", en: "Great goal. Is there anything you need from me?", ja: "いい目標だね。私に何かしてほしいことはある？" },
      { s: "B", en: "Could you give me a chance to present at the next client meeting?", ja: "次のクライアント会議で、プレゼンする機会をいただけますか？" }
    ]
  },
  {
    id: "w2629-sh1",
    title: "顧客への値上げ交渉",
    level: "★★★",
    description: "コスト上昇を理由に価格改定を切り出し、相手の懸念に応えながら合意を目指す難しい場面。",
    lines: [
      { s: "A", en: "Thank you for meeting with me today. I have something important to discuss.", ja: "本日はお時間をいただきありがとうございます。重要なご相談があります。" },
      { s: "B", en: "Of course. What's on your mind?", ja: "もちろんです。どうされましたか？" },
      { s: "A", en: "Due to rising material costs, we need to review our pricing.", ja: "材料費の高騰により、価格の見直しが必要になっています。" },
      { s: "B", en: "I see. How much of an increase are we talking about?", ja: "なるほど。どの程度の値上げでしょうか？" },
      { s: "A", en: "We're proposing a five percent increase, starting next quarter.", ja: "来四半期から5％の値上げを提案しています。" },
      { s: "B", en: "That's significant. Our budget is already tight this year.", ja: "それは大きいですね。今年は予算が既に厳しいのです。" },
      { s: "A", en: "I understand your concern. Let me explain what's behind the number.", ja: "ご懸念は理解できます。この数字の背景をご説明させてください。" },
      { s: "A", en: "To soften the impact, we can phase it in over two quarters.", ja: "影響を和らげるため、2四半期に分けて段階的に導入できます。" },
      { s: "B", en: "That helps. Could you also keep the current terms for existing orders?", ja: "それは助かります。既存の注文分は現行条件のままにできますか？" },
      { s: "A", en: "That's a fair request. Let me confirm and send you a written proposal.", ja: "妥当なご要望です。確認のうえ、書面で提案をお送りします。" }
    ]
  },
  {
    id: "w2630-sh1",
    title: "海外チームとのブレインストーミング",
    level: "★★☆",
    description: "アイデアを出し合い、相手の案に乗ったり広げたりする協働の場面。相づちと発想の広げ方を体に入れる。",
    lines: [
      { s: "A", en: "Thanks for joining. Today, let's brainstorm ideas for the new campaign.", ja: "参加ありがとう。今日は新しいキャンペーンのアイデアを出し合いましょう。" },
      { s: "B", en: "Sounds good. Should we aim for quantity first and filter later?", ja: "いいですね。まず数を出して、後で絞りますか？" },
      { s: "A", en: "Exactly. No idea is a bad idea at this stage.", ja: "その通り。この段階では悪いアイデアはありません。" },
      { s: "B", en: "Okay, how about a short video series featuring real customers?", ja: "では、実際の顧客を起用した短い動画シリーズはどうでしょう？" },
      { s: "A", en: "I like that. We could build on it with a social media challenge.", ja: "いいですね。それを発展させて、SNSのチャレンジ企画も加えられます。" },
      { s: "B", en: "Great point. That would encourage people to share their own stories.", ja: "なるほど。それなら人々が自分の体験を共有したくなりますね。" },
      { s: "A", en: "Let's park that idea and come back to it after we list a few more.", ja: "そのアイデアは一旦置いて、もう少し出してから戻りましょう。" },
      { s: "B", en: "Fair enough. Another option is partnering with a local influencer.", ja: "もっともです。もう一つの案は、地元のインフルエンサーとの提携です。" },
      { s: "A", en: "Interesting. Let's note it and evaluate all the ideas together later.", ja: "面白いですね。メモして、後で全案をまとめて評価しましょう。" },
      { s: "B", en: "Perfect. This has been a really productive session.", ja: "完璧です。とても生産的な打ち合わせでした。" }
    ]
  },
  {
    id: "w2631-sh1",
    title: "週次進捗報告と遅延の挽回",
    level: "★★☆",
    description: "週次会議で遅延を率直に報告し、挽回策を提示して合意を得る場面。悪い知らせの切り出しと前向きな提案の型を体に入れる。",
    lines: [
      { s: "A", en: "Let's start our weekly status meeting. How's the project going?", ja: "週次の進捗会議を始めましょう。プロジェクトの状況はどうですか？" },
      { s: "B", en: "Overall we're on track, but I have one issue to flag.", ja: "全体としては順調ですが、一つ共有したい問題があります。" },
      { s: "A", en: "Go ahead. What's the issue?", ja: "どうぞ。どんな問題ですか？" },
      { s: "B", en: "The design review took longer than planned, so we're two days behind.", ja: "デザインレビューが予定より長引き、2日遅れています。" },
      { s: "A", en: "I see. Will that affect the final deadline?", ja: "なるほど。それは最終締切に影響しますか？" },
      { s: "B", en: "Not if we act now. I've already prepared a recovery plan.", ja: "今動けば影響しません。すでに挽回策を用意しました。" },
      { s: "A", en: "Good. Walk me through it.", ja: "いいですね。説明してください。" },
      { s: "B", en: "We'll run testing and documentation in parallel to save time.", ja: "時間を節約するため、テストと文書化を並行して進めます。" },
      { s: "A", en: "That makes sense. Let me know if you need more people.", ja: "理にかなっていますね。人手が要るなら言ってください。" },
      { s: "B", en: "Thanks. I'll send an updated schedule by end of day.", ja: "ありがとうございます。今日中に更新版のスケジュールをお送りします。" }
    ]
  },
  {
    id: "w2632-sh1",
    title: "プロジェクトのキックオフ会議",
    level: "★★☆",
    description: "新規プロジェクトの冒頭で、目的・役割・進め方の期待値をすり合わせる場面。合意形成と確認の言い回しを体に入れる。",
    lines: [
      { s: "A", en: "Welcome, everyone. Let's kick off our new project today.", ja: "皆さん、ようこそ。今日は新プロジェクトを始めましょう。" },
      { s: "B", en: "Great. Could you start by sharing the main goal?", ja: "いいですね。まず主な目的を共有してもらえますか？" },
      { s: "A", en: "Sure. Our goal is to launch the new service by the end of the year.", ja: "もちろん。目的は、年末までに新サービスを立ち上げることです。" },
      { s: "B", en: "Understood. Who will be responsible for each part?", ja: "承知しました。各パートの担当は誰になりますか？" },
      { s: "A", en: "I'll handle planning, and I'd like you to lead the design.", ja: "私が企画を担当し、あなたにはデザインを主導してほしいです。" },
      { s: "B", en: "Happy to. When do you need the first draft?", ja: "喜んで。最初の案はいつ必要ですか？" },
      { s: "A", en: "Let's aim for two weeks from now, if that works for you.", ja: "問題なければ、今から2週間後を目指しましょう。" },
      { s: "B", en: "That works. Let's also agree on how often we'll meet.", ja: "大丈夫です。どのくらいの頻度で会うかも決めましょう。" },
      { s: "A", en: "Good idea. How about a short check-in every Monday?", ja: "いい考えですね。毎週月曜の短い進捗確認はどうですか？" },
      { s: "B", en: "Perfect. Then we're all aligned. Let's get started.", ja: "完璧です。では認識は揃いましたね。始めましょう。" }
    ]
  },
  {
    id: "w2633-sh1",
    title: "顧客クレームへの対応",
    level: "★★★",
    description: "サービスの不具合について謝罪し、事実を確認して解決策と見通しを示す場面。謝罪・傾聴・提案の言い回しを体に入れる。",
    lines: [
      { s: "A", en: "I'm calling because the system has been down since this morning.", ja: "今朝からシステムが止まっているので電話しました。" },
      { s: "B", en: "I'm very sorry for the trouble. Let me look into it right away.", ja: "ご迷惑をおかけし申し訳ありません。すぐに調べます。" },
      { s: "A", en: "This is affecting our whole team's work.", ja: "これでチーム全体の業務に影響が出ています。" },
      { s: "B", en: "I completely understand. May I confirm a few details?", ja: "よく分かります。いくつか詳細を確認してもよろしいですか？" },
      { s: "A", en: "Sure, go ahead.", ja: "ええ、どうぞ。" },
      { s: "B", en: "Thank you. It looks like the problem is on our side, and we're fixing it now.", ja: "ありがとうございます。問題は当方側のようで、今修正しています。" },
      { s: "A", en: "How long will it take?", ja: "どのくらいかかりますか？" },
      { s: "B", en: "We expect it to be back within an hour. I'll keep you updated.", ja: "一時間以内に復旧する見込みです。随時ご連絡します。" },
      { s: "A", en: "Please do. We can't afford a long delay.", ja: "お願いします。長い遅れは困ります。" },
      { s: "B", en: "Understood. Again, I apologize, and thank you for your patience.", ja: "承知しました。重ねてお詫びします。お待ちいただき感謝します。" }
    ]
  },
  {
    id: "w2634-sh1",
    title: "締切延長の相談",
    level: "★★☆",
    description: "現実的な理由を説明して締切の延長を願い出て、挽回策も示す場面。相談・交渉・前向きな提案の型を体に入れる。",
    lines: [
      { s: "A", en: "Do you have a minute? I'd like to talk about the report deadline.", ja: "少しお時間ありますか。報告書の締切について相談したいのですが。" },
      { s: "B", en: "Sure. Is something wrong?", ja: "もちろん。何か問題でも？" },
      { s: "A", en: "The data came in later than expected, so I'm behind schedule.", ja: "データの到着が予定より遅れて、進行が遅れています。" },
      { s: "B", en: "I see. How much more time do you need?", ja: "なるほど。あとどれくらい必要ですか？" },
      { s: "A", en: "Two extra days would let me finish it properly.", ja: "あと2日あれば、きちんと仕上げられます。" },
      { s: "B", en: "That's a bit tight on our side. What's your plan?", ja: "こちらとしては少し厳しいですね。どう進める予定ですか？" },
      { s: "A", en: "I'll send you a draft tomorrow, then the final version in two days.", ja: "明日に下書きをお送りし、2日後に最終版を出します。" },
      { s: "B", en: "That works. A draft first is helpful.", ja: "それなら大丈夫です。先に下書きがあると助かります。" },
      { s: "A", en: "Thank you. I'm sorry for the delay.", ja: "ありがとうございます。遅れて申し訳ありません。" },
      { s: "B", en: "It's fine. Thanks for telling me early.", ja: "大丈夫ですよ。早めに知らせてくれて助かります。" }
    ]
  },
  {
    id: "w2635-sh1",
    title: "プロジェクトのキックオフ（役割分担）",
    level: "★★☆",
    description: "新しいプロジェクトの初回会議で、目的を共有し役割とスケジュールを決める場面。依頼・合意・段取りの型を身につける。",
    lines: [
      { s: "A", en: "Let's kick off our new project. Thanks everyone for joining.", ja: "新しいプロジェクトを始めましょう。皆さん、参加ありがとう。" },
      { s: "B", en: "Happy to be here. What's our main goal?", ja: "参加できてうれしいです。主な目標は何ですか？" },
      { s: "A", en: "Our goal is to launch the new app by the end of the year.", ja: "目標は年末までに新しいアプリを公開することです。" },
      { s: "B", en: "That's ambitious. How should we divide the work?", ja: "意欲的ですね。どう分担しましょうか？" },
      { s: "A", en: "I'll handle the planning, and I'd like you to lead the design.", ja: "私は企画を担当します。あなたにはデザインを主導してほしいです。" },
      { s: "B", en: "Sounds good. When do you need the first draft?", ja: "いいですね。最初の案はいつまでに必要ですか？" },
      { s: "A", en: "Could you share a rough design by next Friday?", ja: "来週の金曜までにラフ案を共有してもらえますか？" },
      { s: "B", en: "Sure. I'll also list the tools we'll need.", ja: "了解です。必要なツールも一覧にしておきます。" },
      { s: "A", en: "Great. Let's meet every Monday to check progress.", ja: "助かります。進捗確認は毎週月曜にしましょう。" },
      { s: "B", en: "Works for me. I'm looking forward to it.", ja: "私は大丈夫です。楽しみにしています。" }
    ]
  },
  {
    id: "w2636-sh1",
    title: "顧客からのクレーム対応",
    level: "★★★",
    description: "商品の不具合について顧客の苦情を受け止め、謝罪し、原因を確認して解決策を示し、信頼を取り戻す場面。共感・謝罪・提案の型を身につける。",
    lines: [
      { s: "A", en: "I'm calling because the product I received last week isn't working properly.", ja: "先週届いた商品がきちんと動かないので電話しました。" },
      { s: "B", en: "I'm very sorry to hear that. Thank you for letting us know.", ja: "それは申し訳ありません。お知らせいただきありがとうございます。" },
      { s: "A", en: "It stops suddenly after a few minutes. It's really frustrating.", ja: "数分で突然止まるんです。本当に困っています。" },
      { s: "B", en: "I completely understand. Let me check what might be causing this.", ja: "お気持ちよく分かります。原因を確認させてください。" },
      { s: "A", en: "I hope so. I need it for work every day.", ja: "そう願います。毎日仕事で使うので。" },
      { s: "B", en: "May I ask when you first noticed the problem?", ja: "問題に最初に気づいたのはいつでしょうか？" },
      { s: "A", en: "The very first day I used it.", ja: "使い始めた初日からです。" },
      { s: "B", en: "Thank you. It sounds like a defective unit, so we'll send a replacement today.", ja: "ありがとうございます。初期不良のようですので、本日交換品をお送りします。" },
      { s: "A", en: "That would be great. How long will it take?", ja: "助かります。どれくらいかかりますか？" },
      { s: "B", en: "You'll have it within two days, and we'll cover the shipping. Again, I'm sorry for the trouble.", ja: "2日以内にお届けし、送料は当社が負担します。ご迷惑をおかけし重ねてお詫びします。" }
    ]
  },
  {
    id: "w2637-sh1",
    title: "英語での就職面接（応募者として）",
    level: "★★☆",
    description: "海外企業の面接で、自己紹介・強み・具体例・志望動機・逆質問に落ち着いて答える場面。自己PRと質問の型を身につける。",
    lines: [
      { s: "A", en: "Thank you for coming in today. Could you start by telling me about yourself?", ja: "本日はお越しいただきありがとうございます。まず自己紹介をお願いできますか？" },
      { s: "B", en: "Of course. I have five years of experience in marketing, mainly in the food industry.", ja: "もちろんです。マーケティングで5年の経験があり、主に食品業界です。" },
      { s: "A", en: "Great. What would you say is your greatest strength?", ja: "いいですね。あなたの最大の強みは何だと思いますか？" },
      { s: "B", en: "I'm good at working with different teams and finding common ground.", ja: "異なるチームと協働し、共通点を見つけるのが得意です。" },
      { s: "A", en: "Can you give me an example?", ja: "例を挙げてもらえますか？" },
      { s: "B", en: "In my last project, I helped sales and design agree on a new package design.", ja: "前のプロジェクトで、営業とデザインが新しいパッケージデザインで合意するのを手伝いました。" },
      { s: "A", en: "Why are you interested in our company?", ja: "なぜ当社に興味を持ったのですか？" },
      { s: "B", en: "I admire your focus on healthy products, and I'd like to grow with a company like yours.", ja: "御社の健康的な製品への注力を尊敬しており、御社のような企業と共に成長したいです。" },
      { s: "A", en: "Do you have any questions for us?", ja: "何か質問はありますか？" },
      { s: "B", en: "Yes. Could you tell me what a typical first year looks like in this role?", ja: "はい。この職種で最初の1年は典型的にどのようなものか教えていただけますか？" }
    ]
  },
  {
    id: "w2638-sh1",
    title: "休暇前の業務引き継ぎ",
    level: "★★☆",
    description: "休暇に入る前に、同僚へ進行中の仕事を引き継ぎ、要点や締切、ファイルの場所を共有する場面。依頼・説明・確認の型を身につける。",
    lines: [
      { s: "A", en: "Hi, do you have a moment? I'd like to hand over a few things before my vacation.", ja: "こんにちは、少しいいですか。休暇前にいくつか引き継ぎたいのですが。" },
      { s: "B", en: "Sure. When are you off?", ja: "もちろん。いつからお休みですか？" },
      { s: "A", en: "From this Friday for one week. The main thing is the Tanaka project.", ja: "今週金曜から1週間です。主なものは田中プロジェクトです。" },
      { s: "B", en: "Okay. What do I need to do?", ja: "了解です。私は何をすればいいですか？" },
      { s: "A", en: "Mostly just reply to the client's emails within a day.", ja: "主にクライアントのメールに1日以内に返信するだけです。" },
      { s: "B", en: "Got it. Is there anything urgent coming up?", ja: "わかりました。何か急ぎの用件はありますか？" },
      { s: "A", en: "The draft is due next Wednesday. I've almost finished it.", ja: "下書きが来週水曜締切です。ほぼ仕上がっています。" },
      { s: "B", en: "Great. Where can I find the files?", ja: "いいですね。ファイルはどこにありますか？" },
      { s: "A", en: "They're in the shared folder, under 'Tanaka'. I'll send you the link.", ja: "共有フォルダの「田中」の中です。リンクを送ります。" },
      { s: "B", en: "Perfect. Enjoy your holiday. I've got this.", ja: "完璧です。休暇を楽しんで。あとは任せてください。" }
    ]
  },
  {
    id: "w2639-sh1",
    title: "上司への新しいアイデアの提案",
    level: "★★☆",
    description: "上司に業務改善の新しいアイデアを切り出し、利点とリスク、次の一歩を伝えて賛同を得る場面。提案・説明・合意の型を身につける。",
    lines: [
      { s: "A", en: "Do you have a few minutes? I have an idea I'd like to share.", ja: "少しお時間ありますか。共有したいアイデアがあります。" },
      { s: "B", en: "Sure, go ahead.", ja: "もちろん、どうぞ。" },
      { s: "A", en: "I think we could save time by sharing our reports in one online document.", ja: "報告を一つのオンライン文書で共有すれば、時間を節約できると思います。" },
      { s: "B", en: "Interesting. How would that help exactly?", ja: "面白いね。具体的にどう役立つのかな？" },
      { s: "A", en: "Right now we email many versions, and it gets confusing. One shared file would be clearer.", ja: "今は多くの版をメールでやり取りして混乱します。共有ファイル一つなら明確になります。" },
      { s: "B", en: "That makes sense. Are there any risks?", ja: "なるほど。何かリスクは？" },
      { s: "A", en: "We'd need to be careful with access, but the tools have good security settings.", ja: "アクセス管理に注意が要りますが、ツールには良いセキュリティ設定があります。" },
      { s: "B", en: "Okay. What would be the first step?", ja: "わかった。最初の一歩は？" },
      { s: "A", en: "I could set up a small test with our team next week.", ja: "来週、チームで小さなテストを始められます。" },
      { s: "B", en: "Good. Let's try it and see the results.", ja: "いいね。試して結果を見よう。" }
    ]
  },
  {
    id: "w2640-sh1",
    title: "予算会議でのコスト削減の相談",
    level: "★★☆",
    description: "予算が厳しい中で、品質を落とさずに現実的なコスト削減案を話し合う場面。提案・懸念・合意の型を身につける。",
    lines: [
      { s: "A", en: "Thanks for coming. We need to find ways to cut costs this quarter.", ja: "集まってくれてありがとう。今四半期はコスト削減の方法を見つける必要があります。" },
      { s: "B", en: "I understand. How much do we need to save?", ja: "承知しました。どのくらい削減が必要ですか？" },
      { s: "A", en: "Around ten percent, but without hurting quality.", ja: "約10％です。ただし品質は落とさずに。" },
      { s: "B", en: "In that case, we could reduce travel and use online meetings more.", ja: "それなら、出張を減らしてオンライン会議を増やせます。" },
      { s: "A", en: "Good idea. What about our software subscriptions?", ja: "いい案ですね。ソフトの契約についてはどうでしょう？" },
      { s: "B", en: "We pay for several tools we rarely use. We could cancel those.", ja: "ほとんど使っていないツールにいくつか支払っています。それらは解約できます。" },
      { s: "A", en: "Let's do that. I'd like to avoid cutting training, though.", ja: "そうしましょう。ただ、研修の削減は避けたいです。" },
      { s: "B", en: "I agree. Training keeps the team strong in the long run.", ja: "同感です。研修は長期的にチームを強く保ちます。" },
      { s: "A", en: "Exactly. Could you prepare a list of possible savings by Friday?", ja: "その通り。金曜までに削減候補のリストを作ってもらえますか？" },
      { s: "B", en: "Sure. I'll send it to you with the expected amounts.", ja: "もちろんです。見込み額を添えてお送りします。" }
    ]
  },
  {
    id: "w2641-sh1",
    title: "電話での問い合わせ対応（納期の確認）",
    level: "★★☆",
    description: "顧客からの電話で注文の状況を確認し、遅れをわびて見通しと代替案を伝える場面。電話応対の基本の型を身につける。",
    lines: [
      { s: "A", en: "Good morning, this is Sakura Trading. How can I help you?", ja: "おはようございます、さくら商事です。どのようなご用件でしょうか？" },
      { s: "B", en: "Hello, I'm calling about my order. It hasn't arrived yet.", ja: "もしもし、注文の件でお電話しました。まだ届いていないのですが。" },
      { s: "A", en: "I'm sorry to hear that. May I have your order number?", ja: "申し訳ございません。注文番号を教えていただけますか？" },
      { s: "B", en: "Yes, it's four-five-two-one.", ja: "はい、4521です。" },
      { s: "A", en: "Thank you. Let me check the status for you.", ja: "ありがとうございます。状況を確認いたします。" },
      { s: "A", en: "I'm afraid your order has been delayed by two days.", ja: "申し訳ありませんが、ご注文は2日遅れております。" },
      { s: "B", en: "Two days? I need it for an event on Friday.", ja: "2日ですか？金曜のイベントで必要なのです。" },
      { s: "A", en: "I understand. I can send it by express delivery at no extra cost.", ja: "承知しました。追加料金なしで速達でお送りできます。" },
      { s: "B", en: "That would be great. When will it arrive?", ja: "それは助かります。いつ届きますか？" },
      { s: "A", en: "It should reach you by Thursday morning. I'm very sorry for the trouble.", ja: "木曜の朝までには届くはずです。ご迷惑をおかけして申し訳ありません。" }
    ]
  },
  {
    id: "w2642-sh1",
    title: "新しい同僚を迎える（初日の会話）",
    level: "★★☆",
    description: "入社初日の新しい同僚を迎え、自己紹介し、必要な手助けを申し出る場面。歓迎と気遣いの表現を身につける。",
    lines: [
      { s: "A", en: "Good morning! You must be the new team member. Welcome aboard!", ja: "おはようございます！新しいチームの方ですね。ようこそ！" },
      { s: "B", en: "Thank you. I'm a little nervous, to be honest.", ja: "ありがとうございます。正直、少し緊張しています。" },
      { s: "A", en: "That's completely normal. Everyone feels that way on the first day.", ja: "全く普通のことですよ。初日は誰でもそう感じます。" },
      { s: "B", en: "That's good to hear. Where should I sit?", ja: "そう聞いて安心しました。どこに座ればいいですか？" },
      { s: "A", en: "Your desk is right next to mine, so you can ask me anything.", ja: "あなたの席は私の隣なので、何でも聞いてください。" },
      { s: "B", en: "Thank you. What should I do first?", ja: "ありがとうございます。まず何をすればいいですか？" },
      { s: "A", en: "First, let's set up your computer and email. Then I'll introduce you to the team.", ja: "まずパソコンとメールを設定しましょう。それからチームに紹介します。" },
      { s: "B", en: "Sounds good. Is there anything I should read to catch up?", ja: "いいですね。追いつくために読んでおくべきものはありますか？" },
      { s: "A", en: "I'll share a few documents with you. Take your time to go through them.", ja: "いくつか資料を共有します。ゆっくり目を通してください。" },
      { s: "B", en: "Thank you for your help. I'm looking forward to working with everyone.", ja: "お世話になります。皆さんと働くのを楽しみにしています。" }
    ]
  },
  {
    id: "w2643-sh1",
    title: "取引先との会食でのスモールトーク",
    level: "★★☆",
    description: "取引先との食事の席で、仕事以外の話題から会話を温め、関係を築く場面。スモールトークの型を身につける。",
    lines: [
      { s: "A", en: "Thank you for joining me for lunch. I hope you like Japanese food.", ja: "昼食にお付き合いいただきありがとうございます。和食はお好きだといいのですが。" },
      { s: "B", en: "I love it. Thank you for the invitation.", ja: "大好きです。お誘いありがとうございます。" },
      { s: "A", en: "Is this your first time in Tokyo?", ja: "東京は初めてですか？" },
      { s: "B", en: "Yes, it is. The city is bigger than I imagined.", ja: "はい、初めてです。想像より大きな街ですね。" },
      { s: "A", en: "Have you had a chance to see anything so far?", ja: "これまでに何か見る機会はありましたか？" },
      { s: "B", en: "I visited a temple yesterday. It was beautiful.", ja: "昨日お寺を訪れました。美しかったです。" },
      { s: "A", en: "I'm glad to hear that. How was your flight?", ja: "それは良かったです。フライトはいかがでしたか？" },
      { s: "B", en: "A little long, but comfortable. I managed to sleep.", ja: "少し長かったですが快適でした。眠ることもできました。" },
      { s: "A", en: "Good. Well, please help yourself. We can talk about business after lunch.", ja: "よかった。さあ、どうぞ召し上がってください。仕事の話は食後にしましょう。" },
      { s: "B", en: "Sounds perfect. Let's enjoy the meal first.", ja: "いいですね。まずは食事を楽しみましょう。" }
    ]
  },
  {
    id: "w2644-sh1",
    title: "締め切り延長のお願い",
    level: "★★☆",
    description: "予想外の事情で締め切りに間に合いそうにないとき、上司に正直に状況を伝え、延長と代替案を相談する場面。",
    lines: [
      { s: "A", en: "Excuse me, do you have a moment to talk about the report?", ja: "すみません、報告書について少しお話しできますか？" },
      { s: "B", en: "Sure. Is everything going well?", ja: "もちろん。順調ですか？" },
      { s: "A", en: "Mostly, but I've run into a problem I didn't expect.", ja: "おおむねは。ただ、予想外の問題にぶつかりまして。" },
      { s: "B", en: "What kind of problem?", ja: "どんな問題ですか？" },
      { s: "A", en: "The data from the client arrived late, so I'm behind schedule.", ja: "クライアントのデータが遅れて届き、予定より遅れています。" },
      { s: "B", en: "I see. How much more time do you think you need?", ja: "なるほど。あとどのくらい時間が必要そうですか？" },
      { s: "A", en: "Two more days would let me finish it properly.", ja: "あと2日あれば、きちんと仕上げられます。" },
      { s: "B", en: "That should be fine. I'd rather have it done well than rushed.", ja: "それで大丈夫でしょう。急いで雑にするより、しっかり仕上げてほしいので。" },
      { s: "A", en: "Thank you. I'll send a short update tomorrow so you can see the progress.", ja: "ありがとうございます。進捗が分かるよう、明日簡単な報告をお送りします。" },
      { s: "B", en: "Great. Thanks for letting me know early.", ja: "いいですね。早めに知らせてくれて助かります。" }
    ]
  },
  {
    id: "w2645-sh1",
    title: "打ち合わせの日程変更（電話）",
    level: "★★☆",
    description: "こちらの急な事情で打ち合わせの日程を変更し、代わりの候補日を電話で調整する場面。",
    lines: [
      { s: "A", en: "Hello, this is Sato from Kearney. Do you have a moment?", ja: "もしもし、カーニーの佐藤です。少しお時間よろしいですか？" },
      { s: "B", en: "Yes, of course. How can I help?", ja: "はい、もちろんです。どうされましたか？" },
      { s: "A", en: "I'm calling about our meeting scheduled for Thursday.", ja: "木曜に予定している打ち合わせの件でお電話しました。" },
      { s: "B", en: "Right, at two o'clock. Is there a problem?", ja: "ええ、2時からですね。何か問題でも？" },
      { s: "A", en: "I'm afraid something urgent has come up on our side.", ja: "申し訳ないのですが、こちらで急な用件が入ってしまいまして。" },
      { s: "B", en: "No problem at all. Would you like to reschedule?", ja: "まったく問題ありません。日程を変更しますか？" },
      { s: "A", en: "Yes, if possible. Would Friday morning work for you?", ja: "はい、可能でしたら。金曜の午前中はご都合いかがでしょう？" },
      { s: "B", en: "Friday morning is fine. Shall we say ten o'clock?", ja: "金曜の午前で大丈夫です。10時でいかがでしょう？" },
      { s: "A", en: "Ten o'clock is perfect. Thank you for being flexible.", ja: "10時で問題ありません。ご配慮ありがとうございます。" },
      { s: "B", en: "Not at all. I'll send a new invitation right away.", ja: "とんでもないです。すぐに新しい招待をお送りします。" }
    ]
  },
  {
    id: "w2646-sh1",
    title: "新規の取引先へのアポイント電話",
    level: "★★☆",
    description: "初めての取引先候補に電話し、自社を簡単に紹介して打ち合わせの約束を取りつける場面。",
    lines: [
      { s: "A", en: "Good morning. My name is Tanaka from Kearney. Am I speaking with Mr. Lee?", ja: "おはようございます。カーニーの田中と申します。リーさんでいらっしゃいますか？" },
      { s: "B", en: "Yes, this is Lee. How can I help you?", ja: "はい、リーです。どういったご用件でしょう？" },
      { s: "A", en: "Thank you for taking my call. We help companies improve their customer service.", ja: "お電話ありがとうございます。弊社は企業の顧客対応の改善をお手伝いしています。" },
      { s: "B", en: "I see. We have actually been thinking about that recently.", ja: "なるほど。実は最近、その点を考えていたところです。" },
      { s: "A", en: "That's great to hear. Would you be open to a short meeting to discuss it?", ja: "それは何よりです。一度短くお打ち合わせをさせていただけませんか？" },
      { s: "B", en: "Possibly. What would it involve?", ja: "そうですね…。どういった内容になりますか？" },
      { s: "A", en: "Just thirty minutes, to understand your needs and share a few ideas.", ja: "30分ほどで、御社のご要望を伺い、いくつかご提案する形です。" },
      { s: "B", en: "All right. Could we do it sometime next week?", ja: "わかりました。来週のどこかでお願いできますか？" },
      { s: "A", en: "Of course. Would Tuesday afternoon suit you?", ja: "もちろんです。火曜の午後はご都合いかがでしょう？" },
      { s: "B", en: "Tuesday afternoon works. I'll look forward to it.", ja: "火曜の午後で大丈夫です。楽しみにしています。" }
    ]
  },
  {
    id: "w2647-sh1",
    title: "注文の遅れに関する問い合わせ対応（電話）",
    level: "★★☆",
    description: "届くはずの商品がまだ来ないという顧客からの電話に、状況を確認し丁寧に対応する場面。",
    lines: [
      { s: "A", en: "Hello, I'm calling about an order that hasn't arrived yet.", ja: "もしもし、まだ届かない注文の件でお電話しました。" },
      { s: "B", en: "I'm sorry to hear that. May I have your order number?", ja: "申し訳ございません。ご注文番号を伺えますか？" },
      { s: "A", en: "Yes, it's 4-5-8-2.", ja: "はい、4582です。" },
      { s: "B", en: "Thank you. Let me check that for you right away.", ja: "ありがとうございます。すぐにお調べいたします。" },
      { s: "A", en: "It was supposed to arrive three days ago.", ja: "3日前に届くはずだったのですが。" },
      { s: "B", en: "I see the problem. It seems the delivery was delayed at our warehouse.", ja: "問題が分かりました。弊社の倉庫で配送が遅れたようです。" },
      { s: "A", en: "So when will it actually arrive?", ja: "では実際いつ届きますか？" },
      { s: "B", en: "It will be sent today and should reach you by tomorrow.", ja: "本日発送し、明日までにはお届けできる見込みです。" },
      { s: "A", en: "All right. Thank you for checking.", ja: "わかりました。確認してくださってありがとうございます。" },
      { s: "B", en: "I'm very sorry for the inconvenience. Please let us know if there's anything else.", ja: "ご不便をおかけして大変申し訳ございません。他に何かございましたらお知らせください。" }
    ]
  },
  {
    id: "w2648-sh1",
    title: "会議後の次のステップ確認",
    level: "★★☆",
    description: "打ち合わせの終わりに、決まったことと各自の担当、次回の予定を確認し合う場面。",
    lines: [
      { s: "A", en: "Before we finish, let's quickly go over what we decided.", ja: "終わる前に、決まったことを手早く確認しましょう。" },
      { s: "B", en: "Good idea. So, I'll prepare the first draft of the report.", ja: "いいですね。では、私が報告書の初稿を用意します。" },
      { s: "A", en: "Right. And I'll contact the client to confirm the budget.", ja: "はい。私はクライアントに連絡して予算を確認します。" },
      { s: "B", en: "When do you need the draft by?", ja: "初稿はいつまでに必要ですか？" },
      { s: "A", en: "Could you send it to me by Thursday?", ja: "木曜までに送ってもらえますか？" },
      { s: "B", en: "Thursday should be fine. I'll do my best.", ja: "木曜で大丈夫そうです。最善を尽くします。" },
      { s: "A", en: "Thanks. Let's also set a date for our next meeting.", ja: "ありがとう。次回の会議の日取りも決めましょう。" },
      { s: "B", en: "How about the same time next week?", ja: "来週の同じ時間はいかがですか？" },
      { s: "A", en: "That works for me. I'll send an invitation.", ja: "それで大丈夫です。招待を送ります。" },
      { s: "B", en: "Great. Thank you, everyone, for a productive meeting.", ja: "いいですね。皆さん、実りある会議をありがとうございました。" }
    ]
  },
  {
    id: "w2649-sh1",
    title: "年末の挨拶と来年の計画の相談",
    level: "★★☆",
    description: "年末に取引先と電話で一年の感謝を伝え、来年の打ち合わせの予定を軽く相談する場面。",
    lines: [
      { s: "A", en: "Hello, this is Tanaka from Sakura Trading. Do you have a moment?", ja: "もしもし、さくら貿易の田中です。少しお時間よろしいですか？" },
      { s: "B", en: "Of course. It's good to hear from you.", ja: "もちろんです。お電話いただけてうれしいです。" },
      { s: "A", en: "I just wanted to thank you for all your support this year.", ja: "今年一年のご支援に、お礼を申し上げたくてお電話しました。" },
      { s: "B", en: "Thank you. We really enjoyed working with your team.", ja: "ありがとうございます。御社のチームと働けて本当に良かったです。" },
      { s: "A", en: "I hope we can do even more together next year.", ja: "来年はさらに一緒に多くのことができればと思います。" },
      { s: "B", en: "So do I. Shall we set up a meeting in early January?", ja: "私もです。1月の初めに打ち合わせを設定しましょうか？" },
      { s: "A", en: "That would be great. How about the second week?", ja: "ぜひお願いします。第2週はいかがですか？" },
      { s: "B", en: "The second week works for me. I'll check the exact day and email you.", ja: "第2週で大丈夫です。正確な日を確認してメールします。" },
      { s: "A", en: "Perfect. Thank you again, and have a wonderful New Year.", ja: "完璧です。改めてありがとうございます。良いお年をお迎えください。" },
      { s: "B", en: "You too. I look forward to talking in the new year.", ja: "そちらも。新年にお話しできるのを楽しみにしています。" }
    ]
  },
  {
    id: "w2650-sh1",
    title: "新しい取引先との初顔合わせ",
    level: "★★☆",
    description: "初めて会う取引先と名刺を交換し、軽い挨拶から打ち合わせの本題へ入る場面。",
    lines: [
      { s: "A", en: "Good morning. You must be Mr. Sato. I'm Emma Clark.", ja: "おはようございます。佐藤さんですね。エマ・クラークです。" },
      { s: "B", en: "Nice to meet you, Ms. Clark. Thank you for coming all this way.", ja: "はじめまして、クラークさん。わざわざお越しいただきありがとうございます。" },
      { s: "A", en: "It's my pleasure. Here is my business card.", ja: "こちらこそ。こちらが私の名刺です。" },
      { s: "B", en: "Thank you. And here is mine.", ja: "ありがとうございます。そしてこちらが私のです。" },
      { s: "A", en: "Not at all. Your office was very easy to find.", ja: "いえいえ。御社のオフィスはとても分かりやすかったです。" },
      { s: "B", en: "I'm glad to hear it. Shall we get started?", ja: "それは良かったです。では始めましょうか？" },
      { s: "A", en: "Yes, let's. Thank you again for your time today.", ja: "はい、ぜひ。本日はお時間をありがとうございます。" },
      { s: "B", en: "First, I'd like to hear a little about your company.", ja: "まず、御社について少しお聞かせいただけますか。" },
      { s: "A", en: "Of course. We specialize in software for small businesses.", ja: "もちろんです。弊社は小規模企業向けのソフトウェアを専門にしています。" },
      { s: "B", en: "That sounds very interesting. Please tell me more.", ja: "とても興味深いですね。もっと詳しく教えてください。" }
    ]
  },
  {
    id: "w2651-sh1",
    title: "数量割引の電話交渉",
    level: "★★☆",
    description: "まとまった数量を注文する代わりに割引をお願いできないか、仕入先に電話で相談する場面。",
    lines: [
      { s: "A", en: "Hello, this is Kenji from Aoki Foods. I'd like to ask about a larger order.", ja: "もしもし、青木フーズの健二です。より大きな注文についてお尋ねしたいのですが。" },
      { s: "B", en: "Of course. How many units are you thinking of?", ja: "もちろんです。何個をお考えですか？" },
      { s: "A", en: "About five hundred, if we can agree on the price.", ja: "価格で折り合えれば、500個ほどです。" },
      { s: "B", en: "That's a good quantity. What price did you have in mind?", ja: "良い数量ですね。どのくらいの価格をお考えでしたか？" },
      { s: "A", en: "For such a large order, could you offer a discount?", ja: "これほど大きな注文なので、割引していただけますか？" },
      { s: "B", en: "Let me see. I could take ten percent off for five hundred units.", ja: "ええと。500個なら10パーセント引きにできます。" },
      { s: "A", en: "Would you consider fifteen percent? We hope to order again soon.", ja: "15パーセントはご検討いただけますか？近いうちにまた注文したいと思っています。" },
      { s: "B", en: "I understand. Let's meet in the middle at twelve percent.", ja: "承知しました。間を取って12パーセントでいかがでしょう。" },
      { s: "A", en: "That sounds fair. Thank you very much.", ja: "それなら納得です。ありがとうございます。" },
      { s: "B", en: "Great. I'll email you the details to confirm.", ja: "いいですね。確認のため詳細をメールします。" }
    ]
  },
  {
    id: "w2652-sh1",
    title: "仕事納めの日の挨拶",
    level: "★★☆",
    description: "年内最後の勤務日に、同僚同士で一年の労をねぎらい、新年の挨拶を交わす場面。",
    lines: [
      { s: "A", en: "Well, that's the last task done. We made it to the end of the year!", ja: "さて、最後の仕事も終わりました。無事に年末までたどり着きましたね！" },
      { s: "B", en: "We did. Thank you so much for all your help this year.", ja: "そうですね。今年は本当にいろいろ助けていただきありがとうございました。" },
      { s: "A", en: "Not at all. I couldn't have managed without you.", ja: "とんでもない。あなたなしではやりきれませんでした。" },
      { s: "B", en: "Do you have any plans for the holidays?", ja: "休暇中の予定はありますか？" },
      { s: "A", en: "I'm going back to my hometown to see my family. How about you?", ja: "実家に帰って家族に会います。あなたは？" },
      { s: "B", en: "I'm just going to relax at home and catch up on some rest.", ja: "家でゆっくりして、休息を取り戻すつもりです。" },
      { s: "A", en: "That sounds wonderful. You've earned it.", ja: "それは素敵ですね。その資格がありますよ。" },
      { s: "B", en: "Thanks. Let's both come back refreshed next year.", ja: "ありがとう。来年はお互い元気になって戻りましょう。" },
      { s: "A", en: "Agreed. Please take care and have a happy new year.", ja: "そうしましょう。どうぞお気をつけて、良いお年を。" },
      { s: "B", en: "You too. See you next year!", ja: "そちらも。また来年！" }
    ]
  }
];

/* PREP の追加お題（prep.js の prepTopics と同スキーマ） */
KE_DATA.extraPrep = [
  {
    id: "w2628-t01", ja: "無人タクシー（ロボタクシー）は日本でも導入すべきだと思いますか？", en: "Should driverless taxis be introduced in Japan?",
    sample: { point: "Yes, I think Japan should introduce driverless taxis, starting with limited areas.", reason: "The main reason is the serious shortage of drivers in our aging society.", example: "For example, some rural areas have already lost their bus and taxi services, while robotaxis are already carrying passengers safely in several American cities.", point2: "So a careful, step-by-step introduction would solve real problems." }
  },
  {
    id: "w2628-t02", ja: "企業は一つの大口顧客への依存を減らすべきだと思いますか？", en: "Should companies reduce their dependence on a single big customer?",
    sample: { point: "Yes, reducing dependence on one big customer should be a priority.", reason: "Because losing that customer could destroy the whole business overnight.", example: "For example, many Asian manufacturers are now developing regional customers because orders from one large market have become unpredictable.", point2: "That's why diversification is not a cost — it's insurance." }
  },
  {
    id: "w2628-t03", ja: "政府は基礎研究への投資を増やすべきだと思いますか？", en: "Should the government invest more in basic research?",
    sample: { point: "I strongly believe the government should invest more in basic research.", reason: "This is because basic research is the seed of future industries, even when it looks unprofitable today.", example: "For example, the technologies behind smartphones, vaccines, and AI all grew out of decades of fundamental research.", point2: "Therefore, cutting basic research to save money is like eating your seed corn." }
  },
  {
    id: "w2629-t01", ja: "日本企業はもっと積極的に海外へ進出すべきだと思いますか？", en: "Should Japanese companies expand overseas more aggressively?",
    sample: { point: "Yes, I think Japanese companies should expand overseas more aggressively.", reason: "The main reason is that the domestic market is shrinking as the population declines.", example: "For example, a major Japanese retailer is reportedly investing heavily in a European convenience store chain to find new growth.", point2: "So overseas expansion is not just an option — it's a necessity for long-term growth." }
  },
  {
    id: "w2629-t02", ja: "AIは工場やものづくりの仕事を良くすると思いますか？", en: "Will AI make factory and manufacturing jobs better?",
    sample: { point: "On balance, I believe AI will make manufacturing jobs better, not worse.", reason: "This is because AI takes over dangerous and repetitive tasks, letting people focus on skilled work.", example: "For example, many Japanese manufacturers now use AI to inspect products and predict machine failures, so workers spend less time on dull checks.", point2: "So with the right training, AI can make factory work safer and more rewarding." }
  },
  {
    id: "w2629-t03", ja: "株価が急落したとき、個人はどう行動すべきだと思いますか？", en: "How should individuals act when stock prices crash?",
    sample: { point: "In my view, individuals should stay calm and avoid panic-selling when prices crash.", reason: "Because a falling price does not mean a good company has become worthless overnight.", example: "For example, chip stocks recently halved in value, yet the companies kept making products and earning money.", point2: "So the smart move is usually to focus on long-term value rather than react to sudden market moods." }
  },
  {
    id: "w2630-t01", ja: "宇宙開発は民間企業に任せるべきだと思いますか？", en: "Should space development be left to private companies?",
    sample: { point: "I think space development should be a partnership between governments and private companies, not left entirely to either.", reason: "This is because competition among private firms lowers costs, while governments provide long-term goals and safety rules.", example: "For example, NASA now pays private companies to deliver cargo to the Moon, which has made missions far cheaper and more frequent.", point2: "So the best approach combines private efficiency with public direction." }
  },
  {
    id: "w2630-t02", ja: "各国はAIを核兵器のように国際ルールで管理すべきだと思いますか？", en: "Should nations manage AI with international rules, like nuclear weapons?",
    sample: { point: "Yes, I believe powerful AI needs international rules, similar to those for nuclear technology.", reason: "The main reason is that advanced AI can affect global security through cyberattacks, disinformation, and military use.", example: "For example, major powers have started to hold talks about AI safety, treating it as a matter of diplomacy, not just business.", point2: "So while rules will be hard to write, trying to manage AI cooperatively is wiser than an uncontrolled race." }
  },
  {
    id: "w2630-t03", ja: "個人の環境への取り組み（リサイクル等）は意味があると思いますか？", en: "Do individual environmental efforts, like recycling, really matter?",
    sample: { point: "Yes, I think individual green efforts matter, both directly and indirectly.", reason: "This is because taking action on a value tends to strengthen it, making people support bigger reforms too.", example: "For example, a recent study found that people who recycle or eat less meat are actually more likely to support major environmental policies.", point2: "So personal action and large-scale change are not rivals — they reinforce each other." }
  },
  {
    id: "w2631-t01", ja: "AIのデータセンターが必要とする電力を、政府は支援して整備すべきだと思いますか？", en: "Should governments help build the electricity supply that AI data centers need?",
    sample: { point: "I think governments should help build the power supply for AI, but with clear conditions.", reason: "The main reason is that reliable electricity has become basic infrastructure, like roads or ports, that markets alone may not build fast enough.", example: "For example, investors are now funding nuclear plants and new power lines just to run data centers, and governments are being asked to approve and support these projects.", point2: "So public support makes sense, as long as it also protects households from higher energy prices." }
  },
  {
    id: "w2631-t02", ja: "最も強力なAIには、政府が「緊急停止」の仕組みや厳しいルールを義務づけるべきだと思いますか？", en: "Should governments require a 'kill switch' or strict rules for the most powerful AI systems?",
    sample: { point: "Yes, I believe the most powerful AI systems should come with strict rules and a way to shut them down.", reason: "This is because advanced AI could cause serious harm through cyberattacks or mistakes if no one can stop it quickly.", example: "For example, lawmakers have started to discuss 'kill switch' laws after reports that some AI models behaved in unexpected ways during testing.", point2: "So sensible safety rules are not anti-technology — they are what let us use powerful AI with confidence." }
  },
  {
    id: "w2631-t03", ja: "AI企業は、報道機関や作家の作品を使うとき対価を払うべきだと思いますか？", en: "Should AI companies pay news publishers and writers when they use their work?",
    sample: { point: "Yes, I think AI companies should pay publishers and writers for the work they rely on.", reason: "The main reason is that AI systems are trained on human-made articles and books, and creators need income to keep producing them.", example: "For example, if readers get all their answers from AI and news sites lose visitors, the reporting that AI depends on could slowly disappear.", point2: "So paying original sources is not only fair — it protects the very information that makes AI useful." }
  },
  {
    id: "w2632-t01", ja: "企業は週4日勤務を導入すべきだと思いますか？", en: "Should companies adopt a four-day work week?",
    sample: { point: "I think a four-day work week is worth trying, at least in the right industries.", reason: "The main reason is that well-rested workers are often more focused and productive, so output may not fall as much as people fear.", example: "For example, trials in countries such as Iceland found that many workers kept the same output while reporting less stress and better health.", point2: "So a shorter week is not only about free time — it could be a smarter way to work." }
  },
  {
    id: "w2632-t02", ja: "政府は食品などの生活必需品の税を下げて家計を助けるべきだと思いますか？", en: "Should governments cut taxes on essentials like food to help households?",
    sample: { point: "Yes, I believe cutting taxes on essentials like food is a fair way to help struggling households.", reason: "This is because everyone must buy food, so a tax on it hits low-income families the hardest.", example: "For example, some governments have recently lowered the tax on food and drinks to ease the pressure of rising prices.", point2: "So targeting relief at essentials is a sensible way to support people who need it most." }
  },
  {
    id: "w2632-t03", ja: "AIは、人間ではないことを常に相手に明かすべきだと思いますか？", en: "Should an AI always be required to tell people it is not human?",
    sample: { point: "Yes, I strongly believe an AI should always make clear that it is not a human.", reason: "The main reason is that people deserve to know who, or what, they are really dealing with, especially when making decisions.", example: "For example, new rules in Europe now require AI systems to identify themselves, so users are not tricked into thinking a machine is a person.", point2: "So honesty about being an AI is a basic form of respect for the people who use it." }
  },
  {
    id: "w2633-t01", ja: "AIが多くの仕事で人間より優れた成果を出すようになったら、私たちはどう対応すべきだと思いますか？", en: "As AI starts to outperform humans at many tasks, how should we respond?",
    sample: { point: "I think we should focus on learning to work with AI rather than trying to compete against it.", reason: "The main reason is that AI is now better at many routine tasks, but people still bring judgment, creativity, and responsibility that machines lack.", example: "For example, in fields like medicine and law, AI can draft documents or spot patterns quickly, while humans make the final decisions and handle the human side.", point2: "So the smartest response is to build new skills and use AI as a tool, not to fear it as a rival." }
  },
  {
    id: "w2633-t02", ja: "データセンターの建設に地域住民が反対することがあります。企業や政府はどう対応すべきだと思いますか？", en: "Local communities sometimes oppose new data centers. How should companies and governments respond?",
    sample: { point: "I believe companies and governments should listen to local communities and share the benefits with them.", reason: "This is because data centers use a lot of land, electricity, and water, and nearby residents carry the costs while the profits often go elsewhere.", example: "For example, some projects have faced strong opposition until the companies agreed to fund local services, use cleaner energy, or create local jobs.", point2: "So involving communities early, and giving them a real stake, is the fairest way to build the infrastructure the digital economy needs." }
  },
  {
    id: "w2633-t03", ja: "新しい技術について、私たちは「宣伝」より「評価」に力を入れるべきだと思いますか？", en: "Should we focus more on carefully evaluating new technology than on promoting it?",
    sample: { point: "Yes, I think it is time to focus more on evaluating new technology than simply praising it.", reason: "The main reason is that excitement alone can hide real risks, while careful testing shows what a technology can and cannot safely do.", example: "For example, with AI, experts are now moving from broad promises toward measuring how well systems actually perform and where they fail.", point2: "So honest evaluation is not the enemy of progress — it is what makes progress trustworthy." }
  },
  {
    id: "w2634-t01", ja: "AIによって一部の仕事が自動化される中、社会はどう備えるべきだと思いますか？", en: "As AI automates some jobs, how should society prepare?",
    sample: { point: "I believe society should prepare for AI mainly by helping people learn new skills.", reason: "The main reason is that while AI may replace some tasks, it also creates new kinds of work, and people need support to move into them.", example: "For example, past technologies like computers removed some jobs but created many others, and workers who received training adapted best.", point2: "So investing in education and retraining is the wisest way to prepare for an AI-driven economy." }
  },
  {
    id: "w2634-t02", ja: "二酸化炭素を回収する技術（カーボンキャプチャー）に頼るのは良い考えだと思いますか？", en: "Is it a good idea to rely on carbon-capture technology?",
    sample: { point: "I think carbon capture can help, but it should not replace cutting emissions.", reason: "This is because the safest path is to release less carbon in the first place, and capture technology is still expensive and unproven at large scale.", example: "For example, experts say limiting warming will likely require both reducing emissions and removing some carbon, not choosing only one.", point2: "So carbon capture is best seen as a useful tool alongside cleaner energy, not an excuse to keep polluting." }
  },
  {
    id: "w2634-t03", ja: "SNS（ソーシャルメディア）は社会にとって良い影響と悪い影響のどちらが大きいと思いますか？", en: "Does social media do more good or more harm to society?",
    sample: { point: "In my view, social media does both, but its effect depends on how we use it and how it is managed.", reason: "This is because it connects people and spreads useful information, yet it can also spread false news and deepen division.", example: "For example, the same platform can help friends stay in touch and also allow rumors to travel around the world in minutes.", point2: "So rather than calling it simply good or bad, we should focus on using it wisely and demanding better rules against misinformation." }
  },
  {
    id: "w2635-t01", ja: "政府はAI企業に対して、より強い安全ルールを設けるべきだと思いますか？", en: "Should governments set stronger safety rules for AI companies?",
    sample: { point: "Yes, I think governments should set clearer safety rules for AI companies.", reason: "The main reason is that AI is now powerful enough to affect jobs, privacy, and even public safety, so companies should not decide the limits on their own.", example: "For example, some leading experts have recently warned that the industry is moving faster than the safety checks it promised to follow.", point2: "So sensible rules would protect the public without stopping useful innovation." }
  },
  {
    id: "w2635-t02", ja: "動画や音楽などのサブスク（定額サービス）は高くなりすぎていると思いますか？", en: "Are digital subscription services becoming too expensive?",
    sample: { point: "In my view, many subscription services are indeed becoming too expensive.", reason: "This is because prices keep rising while people now pay for several services at once, and the total adds up quickly.", example: "For example, some streaming platforms raised their monthly fees again recently, so a household paying for several of them can spend more than on their phone bill.", point2: "So I think users should review their subscriptions regularly and keep only the ones they truly use." }
  },
  {
    id: "w2635-t03", ja: "企業は今から量子コンピューターへの備えを始めるべきだと思いますか？", en: "Should companies start preparing for quantum computing now?",
    sample: { point: "Yes, I believe companies should start preparing for quantum computing now, even though it is still early.", reason: "The main reason is that this technology could eventually break today's encryption and change how we protect data.", example: "For example, investors are already putting large sums into quantum startups, and some firms are testing 'quantum-safe' security ahead of time.", point2: "So learning and preparing early is wiser than being caught off guard later." }
  },
  {
    id: "w2636-t01", ja: "国は自国の半導体（チップ）工場を持つべきだと思いますか？", en: "Should countries build their own semiconductor (chip) factories?",
    sample: { point: "Yes, I think it is wise for countries to build at least some of their own chip factories.", reason: "The main reason is that almost every modern device needs chips, so depending entirely on other countries is risky if supply is ever cut off.", example: "For example, when chip supplies became tight a few years ago, factories making cars and electronics around the world had to slow down or even stop.", point2: "So having some domestic production is a sensible form of insurance, even if it is expensive." }
  },
  {
    id: "w2636-t02", ja: "リモートワークは企業にとっても働く人にとっても良いと思いますか？", en: "Is remote work good for both companies and workers?",
    sample: { point: "In my view, remote work can be good for both sides if it is managed well.", reason: "This is because workers save commuting time and gain flexibility, while companies can hire talent from anywhere and reduce office costs.", example: "For example, many companies now use a hybrid style, with some days at home and some in the office, to keep both focus and teamwork.", point2: "So rather than all or nothing, a balanced approach usually brings the most benefits." }
  },
  {
    id: "w2636-t03", ja: "キャリアのためには、大企業と新興企業（スタートアップ）のどちらに入る方が良いと思いますか？", en: "For your career, is it better to join a big company or a startup?",
    sample: { point: "I think the better choice depends on what you want at that stage of your career.", reason: "This is because a big company offers stability, training, and a strong brand, while a startup offers speed, variety, and a chance to take on big responsibility early.", example: "For example, a new graduate might learn solid basics at a large firm, while someone who wants to grow fast and try many roles might do better at a startup.", point2: "So instead of asking which is better in general, it is wiser to ask which one fits your own goals right now." }
  },
  {
    id: "w2637-t01", ja: "社会は現金を使わないキャッシュレス化へ進むべきだと思いますか？", en: "Should societies move toward a cashless economy?",
    sample: { point: "I think moving toward a cashless economy is largely positive, but cash should not disappear completely.", reason: "The main reason is that digital payments are fast, convenient, and easy to track, yet some people — such as the elderly — still rely on cash.", example: "For example, in some countries almost everyone now pays by phone, but shops that refuse cash can shut out those who are not comfortable with the technology.", point2: "So the wise path is to expand digital payments while still protecting the right to use cash." }
  },
  {
    id: "w2637-t02", ja: "キャリアでは、専門家(スペシャリスト)と何でも屋(ゼネラリスト)のどちらを目指すべきだと思いますか？", en: "In your career, is it better to become a specialist or a generalist?",
    sample: { point: "I believe the best choice depends on the person and the field, and a mix of both is often ideal.", reason: "This is because a specialist has deep, valuable skills in one area, while a generalist can connect ideas and adapt to change more easily.", example: "For example, a company needs experts to solve difficult technical problems, but it also needs people who can see the whole picture and lead across teams.", point2: "So rather than choosing only one path, it can be wise to build deep skill in one area while staying curious about many." }
  },
  {
    id: "w2637-t03", ja: "企業は週休3日制（週4日勤務）を取り入れるべきだと思いますか？", en: "Should companies adopt a four-day work week?",
    sample: { point: "I think companies should at least seriously try a four-day work week where it is possible.", reason: "The main reason is that well-rested workers are often more focused and productive, and extra free time improves health and happiness.", example: "For example, some companies that tested a four-day week reported similar output with happier staff, though it does not fit every kind of job.", point2: "So a careful trial, measuring both results and well-being, would show whether it truly works for a given company." }
  },
  {
    id: "w2638-t01", ja: "都市や国が大きな国際スポーツ大会を開催することには価値があると思いますか？", en: "Is it worth it for a city or country to host a big international sports event?",
    sample: { point: "I think hosting a big sports event can be worth it, but only with careful planning.", reason: "The main reason is that it can bring pride, tourism, and new facilities, yet it can also cost enormous amounts of public money.", example: "For example, some host cities gain lasting stadiums and global attention, while others are left with huge debts and buildings no one uses.", point2: "So a country should host such events only when it has a realistic plan to use the benefits long after the games end." }
  },
  {
    id: "w2638-t02", ja: "国同士の自由貿易協定は良いことだと思いますか？", en: "Are free trade agreements between countries a good thing?",
    sample: { point: "On balance, I believe free trade agreements are more helpful than harmful.", reason: "This is because they lower prices, widen choice, and let each country focus on what it does best, though some local industries may suffer.", example: "For example, shoppers can enjoy cheaper goods from a partner country, but local factories making the same goods may struggle to compete.", point2: "So free trade is valuable when governments also help the workers and industries that are hurt by the change." }
  },
  {
    id: "w2638-t03", ja: "企業は自社の環境への影響を報告することを義務づけられるべきだと思いますか？", en: "Should companies be required to report their environmental impact?",
    sample: { point: "Yes, I think large companies should be required to report their environmental impact.", reason: "The main reason is that what gets measured gets managed, and clear reports let customers and investors make informed choices.", example: "For example, when a company must reveal how much energy or water it uses, it often finds ways to cut waste and save money at the same time.", point2: "So sensible reporting rules can push companies to act more responsibly without harming their business." }
  },
  {
    id: "w2639-t01", ja: "数分で商品が届く「クイックコマース（超速配達）」は社会にとって良いことだと思いますか？", en: "Is very fast delivery (getting goods in minutes) good for society?",
    sample: { point: "I think very fast delivery is convenient, but its wider effects are mixed.", reason: "The main reason is that it saves people time and helps in emergencies, yet it can create traffic, waste, and pressure on delivery workers.", example: "For example, getting medicine delivered in minutes can be a real help, but a flood of scooters rushing tiny orders can crowd streets and tire workers.", point2: "So fast delivery is valuable when it is used sensibly and treats its workers fairly, not simply for every small want." }
  },
  {
    id: "w2639-t02", ja: "忙しいキャリアの中で、良い「ワークライフバランス」を保つことは可能だと思いますか？", en: "Is it possible to keep a good work-life balance in a busy career?",
    sample: { point: "Yes, I believe a good work-life balance is possible, though it takes effort and clear limits.", reason: "This is because working endlessly does not always mean working well, and rest often makes people more focused and creative.", example: "For example, someone who sets a firm time to stop work and protects their weekends can return each day with more energy than someone who never switches off.", point2: "So balance is not laziness; it is a smart way to stay healthy and productive over a long career." }
  },
  {
    id: "w2639-t03", ja: "政府は人々にもっと貯蓄するよう促すべきだと思いますか？", en: "Should governments encourage people to save more money?",
    sample: { point: "Yes, I think governments should gently encourage people to save more.", reason: "The main reason is that savings protect families from emergencies and give people more freedom and security in the future.", example: "For example, simple programs that automatically put a little of each paycheck into savings have helped many people build a safety net without pain.", point2: "So while people must be free to choose, wise encouragement to save can make a whole society more stable." }
  },
  {
    id: "w2640-t01", ja: "金利が高いとき、人々は新たな借り入れを控えるべきだと思いますか？", en: "When interest rates are high, should people avoid taking on new loans?",
    sample: { point: "In general, I think people should be more careful about new loans when interest rates are high.", reason: "The main reason is that higher rates mean larger monthly payments, which can strain a household budget for years.", example: "For example, with borrowing costs recently reaching their highest levels in over two decades, a home or car loan taken now can cost far more than the same loan a few years ago.", point2: "So unless the purchase is truly necessary, waiting or saving first is often the wiser choice." }
  },
  {
    id: "w2640-t02", ja: "企業は急成長よりも、着実で長期的な成長を目指すべきだと思いますか？", en: "Should companies aim for steady, long-term growth rather than rapid expansion?",
    sample: { point: "I believe most companies are better off aiming for steady, long-term growth.", reason: "This is because rapid expansion often hides weak foundations, and a sudden downturn can then threaten the whole business.", example: "For example, in an uncertain economy with volatile markets, firms that grew carefully and kept some cash in reserve are far better able to survive a shock.", point2: "So while fast growth looks impressive, steady growth is usually safer and lasts longer." }
  },
  {
    id: "w2640-t03", ja: "今日の労働市場では、生涯にわたって学び続けることは必要だと思いますか？", en: "Is lifelong learning necessary in today's job market?",
    sample: { point: "Yes, I strongly believe that lifelong learning is now necessary, not optional.", reason: "The main reason is that technology and job requirements change so quickly that skills can become outdated within a few years.", example: "For example, workers who keep learning new tools and digital skills are far more likely to stay employed when their industry changes or automates certain tasks.", point2: "So treating learning as a lifelong habit is one of the best ways to protect your career." }
  },
  {
    id: "w2641-t01", ja: "企業は出張を減らしてオンライン会議に切り替えるべきだと思いますか？", en: "Should companies replace business trips with online meetings?",
    sample: { point: "I think companies should replace many business trips with online meetings, but not all of them.", reason: "The main reason is that online meetings save a lot of time and money and cut travel costs, which matters even more when fuel prices are high.", example: "For example, a routine update that once required a day of flying can now be done in a one-hour video call, letting staff spend the rest of the day on real work.", point2: "So online meetings should be the default, while important first meetings and relationship-building still deserve a trip in person." }
  },
  {
    id: "w2641-t02", ja: "若い世代にとって、家を買うより借りる方が良い選択だと思いますか？", en: "For young people, is renting a better choice than buying a home?",
    sample: { point: "In my view, renting is often the wiser choice for young people today, at least for now.", reason: "The main reason is that buying requires a huge amount of money, and with borrowing costs so high, monthly payments can be a heavy burden for years.", example: "For example, with mortgage rates at their highest in a long time, a young worker who rents keeps the freedom to move for a better job instead of being tied to one place by a loan.", point2: "So while owning a home is a fine goal, renting first can give young people flexibility and financial safety." }
  },
  {
    id: "w2641-t03", ja: "店は商品の種類を絞った方が良いと思いますか？", en: "Should shops offer fewer product choices?",
    sample: { point: "I think many shops would actually benefit from offering fewer, well-chosen products.", reason: "The main reason is that too many choices can confuse customers and raise costs, while a smaller, careful selection builds trust and is easier to manage.", example: "For example, some retailers have recently cut the number of items they sell and found that customers decide faster and are happier with a clear, quality range.", point2: "So fewer choices, if chosen wisely, can be better for both the customer and the shop." }
  },
  {
    id: "w2642-t01", ja: "上司が長時間働くことは、部下にとって良い手本になると思いますか？", en: "Does a manager who works long hours set a good example for the team?",
    sample: { point: "I don't think working long hours makes a manager a good example; in fact, it can do harm.", reason: "The main reason is that when a leader stays late every day, team members may feel pressured to do the same, even when they are tired and less productive.", example: "For example, a company leader recently said that bosses who overwork quietly teach staff that long hours matter more than good results.", point2: "So a better example is a manager who works efficiently and respects everyone's time, including their own." }
  },
  {
    id: "w2642-t02", ja: "企業は従業員の健康にもっと投資すべきだと思いますか？", en: "Should companies invest more in their employees' health?",
    sample: { point: "Yes, I believe companies should invest more in the health of their employees.", reason: "The main reason is that healthy workers are happier, take fewer sick days, and tend to do better work over the long term.", example: "For example, some large companies now help pay for medicine, health check-ups, or gym memberships, and they often find that staff stay longer and perform better.", point2: "So spending on employee health is not just kind; it is also a wise business decision." }
  },
  {
    id: "w2642-t03", ja: "仕事を選ぶとき、給料と安定性のどちらをより重視すべきだと思いますか？", en: "When choosing a job, should you value salary or stability more?",
    sample: { point: "In my view, stability usually matters more than a high salary, especially early in a career.", reason: "The main reason is that a steady job lets you build skills, gain experience, and plan your life without the fear of sudden loss.", example: "For example, during times when many companies announce layoffs, a worker in a stable job can keep learning and saving, while a higher-paid but risky job may disappear overnight.", point2: "So while pay is important, a stable foundation often brings greater security and growth in the long run." }
  },
  {
    id: "w2643-t01", ja: "物価が上がっているとき、人々はお金の使い方をどう変えるべきだと思いますか？", en: "When prices are rising, how should people change the way they spend money?",
    sample: { point: "When prices rise, I think people should spend more carefully and focus on what they truly need.", reason: "The main reason is that when money buys less, careless spending can quickly lead to debt or stress.", example: "For example, with prices climbing at their fastest pace in years, a family that plans its shopping and cooks at home can protect its budget far better than one that buys on impulse.", point2: "So in times of rising prices, a simple habit of planning and saving becomes more valuable than ever." }
  },
  {
    id: "w2643-t02", ja: "新しい技術に多額のお金を投資するのは賢明だと思いますか？", en: "Is it wise to invest a lot of money in new technology?",
    sample: { point: "I think investing in new technology can be wise, but only with caution and balance.", reason: "The main reason is that new technology can bring huge rewards, yet it is also risky, and its value can rise and fall quickly.", example: "For example, when excitement about a new technology grows too fast, prices can climb far above real value, and investors who put in everything may suffer heavy losses.", point2: "So it is wise to invest some money in promising technology, but never more than one can afford to lose." }
  },
  {
    id: "w2643-t03", ja: "家庭はエネルギーの節約にもっと取り組むべきだと思いますか？", en: "Should households do more to save energy?",
    sample: { point: "Yes, I believe households should make more effort to save energy.", reason: "The main reason is that saving energy lowers bills, which matters a lot when energy costs are high, and it also helps the environment.", example: "For example, simple steps like turning off unused lights, using efficient appliances, and heating only the rooms in use can cut a family's energy bill noticeably over a year.", point2: "So saving energy is a rare choice that is good for the wallet and the planet at the same time." }
  },
  {
    id: "w2644-t01", ja: "企業は採用の選考にAIを使うべきだと思いますか？", en: "Should companies use AI to help choose new employees?",
    sample: { point: "I think companies can use AI in hiring, but only as a helper, not as the final decision-maker.", reason: "The main reason is that AI can quickly sort through many applications and reduce simple human bias, yet it can also repeat hidden unfair patterns and miss a person's real character.", example: "For example, AI might fairly shortlist candidates by skills, but a warm, motivated person who does not fit the usual pattern could be wrongly rejected by a machine.", point2: "So AI should support human judgment in hiring, with a real person always making the final choice." }
  },
  {
    id: "w2644-t02", ja: "変化の速い時代には、一つの分野を深く極めるべきだと思いますか、それとも幅広い技能を身につけるべきだと思いますか？", en: "In a fast-changing world, should people specialize deeply in one field or build a wide range of skills?",
    sample: { point: "In a fast-changing world, I believe a mix is best, with one strong skill and several supporting ones.", reason: "The main reason is that deep skill in one area makes you valuable, while a range of skills helps you adapt when jobs and tools change.", example: "For example, a designer who also understands a little about business and technology can move between roles far more easily if their industry suddenly shifts.", point2: "So rather than choosing only one path, it is wiser to go deep in one skill while staying curious about many." }
  },
  {
    id: "w2644-t03", ja: "若者は在学中にアルバイトの経験を積むべきだと思いますか？", en: "Should young people gain part-time work experience while they are still studying?",
    sample: { point: "Yes, I think part-time work while studying is valuable for most young people, within limits.", reason: "The main reason is that a job teaches skills that school cannot, such as handling money, working with others, and being responsible to an employer.", example: "For example, a student who works a few hours in a shop often learns punctuality and communication that later help them in any career.", point2: "So as long as it does not harm their studies or health, part-time work can be a useful part of growing up." }
  },
  {
    id: "w2645-t01", ja: "企業はリモートワークを続けるべきだと思いますか、それともオフィス勤務に戻すべきだと思いますか？", en: "Should companies keep remote work, or bring employees back to the office?",
    sample: { point: "I believe a hybrid approach, mixing remote and office work, is the best choice for most companies.", reason: "The main reason is that remote work saves commuting time and suits focused tasks, while the office is better for teamwork, training, and building trust.", example: "For example, an engineer may write code more easily at home, but a new employee often learns much faster by sitting near experienced colleagues.", point2: "So rather than choosing only one, companies should let the type of work decide where it is done." }
  },
  {
    id: "w2645-t02", ja: "社会人は、働きながら定期的に新しい技能を学び直すべきだと思いますか？", en: "Should working adults regularly learn new skills throughout their careers?",
    sample: { point: "Yes, I strongly believe that working adults should keep learning new skills throughout their lives.", reason: "The main reason is that technology and jobs change quickly, so skills that are valuable today may be out of date in ten years.", example: "For example, many office workers have had to learn new software and data skills that simply did not exist when they first started working.", point2: "So continuous learning is no longer optional; it is the best way to stay useful and confident in a changing world." }
  },
  {
    id: "w2645-t03", ja: "社会は現金を減らし、キャッシュレス化を進めるべきだと思いますか？", en: "Should society move toward becoming a cashless society?",
    sample: { point: "I think moving toward a cashless society is positive, but cash should not disappear completely.", reason: "The main reason is that digital payments are fast and convenient, yet some people, especially the elderly, still depend on cash and could be left behind.", example: "For example, paying by phone makes shopping quick and records easy to track, but a person without a smartphone or bank card would struggle if shops stopped taking cash.", point2: "So society should encourage cashless payment while still protecting the right to use cash." }
  },
  {
    id: "w2646-t01", ja: "企業は週休3日制（週4日勤務）を導入すべきだと思いますか？", en: "Should companies introduce a four-day workweek?",
    sample: { point: "I think a four-day workweek is worth trying, though it may not suit every job.", reason: "The main reason is that well-rested workers are often more focused and productive, and extra free time improves health and family life.", example: "For example, some companies that tested a four-day week found that employees finished the same amount of work while feeling far less tired.", point2: "So where the work allows it, giving people an extra day off could benefit both staff and companies." }
  },
  {
    id: "w2646-t02", ja: "企業は社内の公用語を英語にすべきだと思いますか？", en: "Should companies make English their official in-house language?",
    sample: { point: "I think using English inside a company can help, but it should be introduced carefully, not forced suddenly.", reason: "The main reason is that English makes it easier to work with overseas partners and hire talented people from abroad, yet rushing it can confuse staff and slow down daily work.", example: "For example, a company that switched to English overnight might find that skilled workers struggle to express ideas they could share easily in their own language.", point2: "So English can be a useful common language, as long as the change is gradual and well supported." }
  },
  {
    id: "w2646-t03", ja: "企業は従業員が副業を持つことを認めるべきだと思いますか？", en: "Should companies allow their employees to have side jobs?",
    sample: { point: "Yes, I believe companies should generally allow side jobs, within sensible limits.", reason: "The main reason is that a side job can help workers earn more, learn new skills, and feel more satisfied, which can even benefit their main job.", example: "For example, an employee who writes or designs on the side may bring fresh ideas and energy back to their regular work.", point2: "So as long as the side job does not harm their performance or compete with the company, allowing it is wise." }
  },
  {
    id: "w2647-t01", ja: "企業は環境への配慮を事業の最優先事項の一つにすべきだと思いますか？", en: "Should companies make protecting the environment one of their top priorities?",
    sample: { point: "Yes, I believe companies should treat protecting the environment as one of their top priorities.", reason: "The main reason is that businesses use a lot of energy and resources, so their choices have a big effect on the planet, and customers increasingly prefer responsible companies.", example: "For example, a factory that reduces waste and uses cleaner energy not only helps the environment but can also save money and attract loyal customers.", point2: "So caring for the environment is not just a duty, but can also be good for business in the long run." }
  },
  {
    id: "w2647-t02", ja: "都会で暮らすのと田舎で暮らすのとでは、どちらが良いと思いますか？", en: "Is it better to live in a big city or in the countryside?",
    sample: { point: "I think it depends on the person, but for me a quieter life in or near the countryside is more appealing.", reason: "The main reason is that the countryside offers clean air, more space, and a slower pace, while cities offer more jobs, shops, and things to do.", example: "For example, a young person building a career may need the many opportunities of a city, while a family with children might prefer the safety and nature of a smaller town.", point2: "So the best choice really depends on what stage of life you are in and what you value most." }
  },
  {
    id: "w2647-t03", ja: "親は子どもに早いうちからスマートフォンを持たせるべきだと思いますか？", en: "Should parents give children a smartphone at an early age?",
    sample: { point: "I think children can have a smartphone, but not too early, and always with clear rules.", reason: "The main reason is that a phone can help children stay safe and learn, yet too much screen time can harm their sleep, study, and real friendships.", example: "For example, a simple phone may help a child contact their parents on the way home, but giving a very young child full internet access can expose them to things they are not ready for.", point2: "So rather than a fixed age, what matters most is choosing the right time and setting sensible limits." }
  },
  {
    id: "w2648-t01", ja: "オフィスは完全なペーパーレス化を目指すべきだと思いますか？", en: "Should offices try to become completely paperless?",
    sample: { point: "I think offices should reduce paper greatly, but completely paperless may be going too far.", reason: "The main reason is that digital documents save space, money, and trees, and are easy to search, yet some tasks are still faster or clearer on paper.", example: "For example, sharing a report as a file is quick and green, but during a long meeting, many people still find it easier to read and mark up a printed page.", point2: "So aiming for mostly paperless is wise, while keeping paper for the few cases where it truly helps." }
  },
  {
    id: "w2648-t02", ja: "オンライン会議は対面の会議に取って代わるべきだと思いますか？", en: "Should online meetings replace face-to-face meetings?",
    sample: { point: "I think online meetings are excellent for many purposes, but they should not completely replace meeting in person.", reason: "The main reason is that online meetings save travel time and money and connect people far apart, yet meeting in person builds trust and makes it easier to read how others really feel.", example: "For example, a quick weekly update works perfectly online, but an important first meeting with a new client is often far more successful face to face.", point2: "So the best approach is to use online meetings for everyday work and save in-person meetings for when the human connection really matters." }
  },
  {
    id: "w2648-t03", ja: "子どもは早いうちから外国語を学び始めるべきだと思いますか？", en: "Should children start learning a foreign language at an early age?",
    sample: { point: "Yes, I believe starting a foreign language early is usually a great advantage for children.", reason: "The main reason is that young children pick up new sounds and languages very naturally, often more easily than adults, and early exposure builds confidence.", example: "For example, a child who hears and plays in another language from a young age often speaks it with a natural accent that is much harder to gain later in life.", point2: "So as long as the learning is fun and does not add too much pressure, an early start can give children a valuable lifelong skill." }
  },
  {
    id: "w2649-t01", ja: "企業は従業員が完全に在宅で働くことを認めるべきだと思いますか？", en: "Should companies allow employees to work from home full-time?",
    sample: { point: "I think companies should offer full-time home working as an option, but it should not be forced on everyone.", reason: "The main reason is that working from home saves commuting time and lets people focus, yet some tasks and new team members still benefit from being together in person.", example: "For example, an experienced worker doing focused tasks may do their best work at home, while a new employee often learns faster by sitting near helpful colleagues.", point2: "So allowing full-time home work as a choice, rather than a rule, usually suits both the company and its staff." }
  },
  {
    id: "w2649-t02", ja: "企業は採用の判断にAI（人工知能）を使うべきだと思いますか？", en: "Should companies use AI to help make hiring decisions?",
    sample: { point: "I think AI can help with hiring, but it should support human decisions, not replace them.", reason: "The main reason is that AI can quickly handle large numbers of applications and reduce some human bias, yet it can also repeat unfair patterns and miss a person's true potential.", example: "For example, AI might sort hundreds of CVs in minutes, but a warm, motivated candidate could be rejected simply because their words did not match the program's expectations.", point2: "So AI is useful as a helpful first step, as long as a real person makes the final choice." }
  },
  {
    id: "w2649-t03", ja: "仕事では、一つの分野の専門家になるのと、幅広い技能を持つ人になるのとでは、どちらが良いと思いますか？", en: "In your career, is it better to be a specialist in one field or a generalist with many skills?",
    sample: { point: "I think both have value, but for most people a mix, with one strong area, works best.", reason: "The main reason is that deep expertise makes you valuable for difficult tasks, while a range of skills helps you adapt when jobs and technology change.", example: "For example, an engineer who also understands design and communication can lead projects far more easily than someone who knows only one narrow task.", point2: "So building real depth in one field, while staying curious about others, is usually the wisest path." }
  },
  {
    id: "w2650-t01", ja: "学校では、お金の管理など実生活に役立つ技能をもっと教えるべきだと思いますか？", en: "Should schools teach more practical life skills, such as managing money?",
    sample: { point: "Yes, I think schools should teach more practical life skills, alongside traditional subjects.", reason: "The main reason is that skills like managing money, cooking, and basic health are useful to everyone in daily life, yet many young people leave school without them.", example: "For example, a student may know advanced mathematics but still not understand how to make a simple budget or avoid debt when they start working.", point2: "So adding practical lessons would help prepare students for real life, as long as it does not crowd out other important subjects." }
  },
  {
    id: "w2650-t02", ja: "物は新品を買うより、修理して長く使い続ける方が良いと思いますか？", en: "Is it better to repair and reuse things than to buy new ones?",
    sample: { point: "I think repairing and reusing is usually better, though buying new is sometimes the wiser choice.", reason: "The main reason is that repairing saves money and reduces waste, which is good for both our wallets and the environment, but some old items are unsafe or too costly to fix.", example: "For example, mending a torn coat or fixing a wobbly chair is cheap and green, while repairing a very old, broken appliance again and again may cost more than a new one.", point2: "So we should try to repair and reuse whenever it is practical, and buy new only when it truly makes sense." }
  },
  {
    id: "w2650-t03", ja: "人は生涯にわたって新しいことを学び続けるべきだと思いますか？", en: "Should people keep learning new things throughout their lives?",
    sample: { point: "Yes, I strongly believe that people should keep learning throughout their whole lives.", reason: "The main reason is that the world changes quickly, so new skills keep us useful and confident, and learning also keeps the mind active and life interesting.", example: "For example, an older person who learns to use a smartphone or takes up a new hobby often feels more connected, capable, and happy.", point2: "So lifelong learning is valuable at any age, both for practical reasons and for the simple joy of discovering something new." }
  },
  {
    id: "w2651-t01", ja: "人々はソーシャルメディアを使う時間を減らすべきだと思いますか？", en: "Should people reduce how much time they spend on social media?",
    sample: { point: "I think many people would benefit from reducing their social media use, though it also has real value.", reason: "The main reason is that too much time on social media can harm sleep, focus, and mood, yet it also helps us stay in touch and find useful information.", example: "For example, someone who checks their phone constantly may feel anxious and distracted, while using it for just a short time each day can keep the benefits without the stress.", point2: "So rather than giving it up completely, using social media in a limited, mindful way is usually the healthiest choice." }
  },
  {
    id: "w2651-t02", ja: "他の国の文化について学ぶことは大切だと思いますか？", en: "Is it important to learn about the cultures of other countries?",
    sample: { point: "Yes, I believe learning about other cultures is very important in today's connected world.", reason: "The main reason is that understanding other cultures helps us communicate, avoid misunderstandings, and respect people who are different from us.", example: "For example, someone who learns about another country's customs before visiting can avoid giving offence by accident and will often be welcomed much more warmly.", point2: "So learning about other cultures is not just interesting, but a key skill for living and working in a global world." }
  },
  {
    id: "w2651-t03", ja: "都市にはもっと公園や緑地を作るべきだと思いますか？", en: "Should cities create more parks and green spaces?",
    sample: { point: "Yes, I strongly believe that cities should create more parks and green spaces.", reason: "The main reason is that green spaces improve people's health and happiness, clean the air, and give city residents a place to relax and exercise.", example: "For example, a crowded neighbourhood with a new park gives families somewhere to play and older people somewhere to walk, making the whole area more pleasant.", point2: "So although land in cities is limited and expensive, investing in parks brings great benefits to everyone who lives there." }
  },
  {
    id: "w2652-t01", ja: "新年の目標（抱負）を立てることには意味があると思いますか？", en: "Do you think it is worth making New Year's resolutions?",
    sample: { point: "Yes, I think making New Year's resolutions is worthwhile, as long as we keep them realistic.", reason: "The main reason is that a resolution gives us a clear goal and a fresh start, which can motivate us to change a habit or try something new.", example: "For example, someone who resolves to exercise twice a week is more likely to begin than someone with no plan at all, especially if they start small.", point2: "So even if we do not keep every promise, setting resolutions helps us think about the kind of person we want to become." }
  },
  {
    id: "w2652-t02", ja: "多くの情報がインターネットにある今でも、本を読むことは大切だと思いますか？", en: "Is reading books still important now that so much information is online?",
    sample: { point: "Yes, I believe reading books is still important even though so much information is available online.", reason: "The main reason is that books usually offer deeper, more carefully checked content, and reading them helps us concentrate for a long time.", example: "For example, a full book on history can explain causes and background that a short web article simply leaves out, giving us a much clearer picture.", point2: "So while the internet is useful for quick facts, books remain valuable for serious learning and deep thinking." }
  },
  {
    id: "w2652-t03", ja: "人々は地域社会を助けるためにボランティアをすべきだと思いますか？", en: "Should people do volunteer work to help their community?",
    sample: { point: "Yes, I think people should do volunteer work to help their community when they can.", reason: "The main reason is that volunteering supports people in need and also builds stronger, friendlier connections among neighbours.", example: "For example, someone who helps at a local food bank or cleans a park not only improves the area but also meets others who care about the same things.", point2: "So although our time is limited, giving even a little to the community benefits both others and ourselves." }
  }
];

/* ロールプレイの追加シナリオ（scenarios.js と同スキーマ） */
KE_DATA.extraScenarios = [
  {
    id: "w2636-rp1",
    title: "クライアントとのスコープ変更の交渉",
    level: "★★★",
    userRole: "プロジェクトリーダー（あなた）",
    partnerRole: "クライアントの責任者（Michael）",
    description: "当初の想定より作業範囲が広がったため、追加のスコープと期間・体制の見直しをクライアントに提案し、合意を目指す場面。",
    turns: [
      { speaker: "partner", en: "Thanks for setting up this meeting. You mentioned there's something about the project scope?", ja: "会議を設定してくれてありがとう。プロジェクトの範囲について何かあるとのことでしたね？" },
      { speaker: "user", task: "会議の目的を伝える（スコープの見直しを相談したい）", model: "Yes. Thank you for your time. I'd like to discuss a change in the project scope with you.", ja: "はい。お時間ありがとうございます。プロジェクトの範囲の変更についてご相談したいのです。", hints: ["I'd like to discuss ...", "a change in the project scope"] },
      { speaker: "partner", en: "Okay. What kind of change are we talking about?", ja: "わかりました。どのような変更でしょうか？" },
      { speaker: "user", task: "状況を説明する（データが想定より複雑で作業が増えた）", model: "As we started the analysis, we found the data is more complex than expected, so it requires more work than planned.", ja: "分析を始めたところ、データが想定より複雑で、計画より多くの作業が必要だと分かりました。", hints: ["more complex than expected", "requires more work than planned"] },
      { speaker: "partner", en: "I see. So what do you suggest?", ja: "なるほど。それで、どうすればよいと？" },
      { speaker: "user", task: "提案する（2週間の延長とアナリスト1名の追加）", model: "I'd suggest extending the timeline by two weeks and adding one more analyst to the team.", ja: "スケジュールを2週間延長し、チームにアナリストを1名追加することを提案します。", hints: ["extend the timeline by ...", "add one more analyst"] },
      { speaker: "partner", en: "That will affect the budget, won't it?", ja: "それは予算に影響しますよね？" },
      { speaker: "user", task: "コストへの影響を正直に伝えつつ価値を示す", model: "Yes, it will increase the cost by about ten percent, but it will make the final results much more reliable.", ja: "はい、費用は約10％増えますが、最終成果の信頼性が大きく高まります。", hints: ["increase the cost by ...", "much more reliable"] },
      { speaker: "partner", en: "Let me think about it. Can you send me a short written proposal?", ja: "少し考えさせてください。簡単な提案書を送ってもらえますか？" },
      { speaker: "user", task: "承諾し、期限を約束して締める", model: "Of course. I'll send you a one-page proposal by tomorrow afternoon. Thank you for considering it.", ja: "もちろんです。明日の午後までに1枚の提案書をお送りします。ご検討ありがとうございます。", hints: ["I'll send you ... by ...", "Thank you for considering it"] }
    ]
  },
  {
    id: "w2640-rp1",
    title: "英語面接（自己紹介と志望動機）",
    level: "★★☆",
    userRole: "応募者（あなた）",
    partnerRole: "面接官（Ms. Carter）",
    description: "英語での面接で、自己紹介・強み・志望動機・逆質問を通じて自分を伝える場面。落ち着いて簡潔に答える型を身につける。",
    turns: [
      { speaker: "partner", en: "Thank you for coming in today. Could you start by telling me a little about yourself?", ja: "本日はお越しいただきありがとうございます。まず簡単に自己紹介をお願いできますか？" },
      { speaker: "user", task: "簡潔に自己紹介する（現職と経験年数）", model: "Of course. I currently work as a marketing coordinator, and I've been in the field for about five years.", ja: "もちろんです。現在はマーケティング担当として働いており、この分野での経験は約5年です。", hints: ["I currently work as ...", "I've been in the field for ..."] },
      { speaker: "partner", en: "Great. What would you say is your biggest strength?", ja: "いいですね。あなたの最大の強みは何だと思いますか？" },
      { speaker: "user", task: "強みを一つ、具体例とともに述べる", model: "I'd say my biggest strength is staying organized under pressure. Even with tight deadlines, I keep projects on track.", ja: "私の最大の強みは、プレッシャーの中でも整理して物事を進められることです。厳しい締切でもプロジェクトを順調に保ちます。", hints: ["my biggest strength is ...", "under pressure"] },
      { speaker: "partner", en: "Why are you interested in working with our company?", ja: "なぜ当社で働きたいと思うのですか？" },
      { speaker: "user", task: "志望動機を伝える（会社の価値観・成長に共感）", model: "I admire how your company values creativity, and I'd love to grow while helping your team reach new customers.", ja: "御社が創造性を重視している点に魅力を感じており、チームが新しい顧客を獲得する手伝いをしながら成長したいです。", hints: ["I admire how ...", "I'd love to grow"] },
      { speaker: "partner", en: "Do you have any questions for me?", ja: "何か質問はありますか？" },
      { speaker: "user", task: "逆質問をする（入社後最初の数か月で期待される成果）", model: "Yes, thank you. What would success look like in this role during the first few months?", ja: "はい、ありがとうございます。この職務では、最初の数か月でどのような成果が成功とされますか？", hints: ["What would success look like ...", "in the first few months"] },
      { speaker: "partner", en: "That's a thoughtful question. We'll be in touch soon with the next steps.", ja: "良い質問ですね。次の段階について近いうちにご連絡します。" }
    ]
  },
  {
    id: "w2644-rp1",
    title: "顧客からのクレーム対応",
    level: "★★★",
    userRole: "店舗スタッフ（あなた）",
    partnerRole: "不満を持つ顧客（Ms. Brown）",
    description: "届いた商品に問題があったと訴える顧客に、丁寧に謝罪し、状況を確認して解決策を示し、信頼を回復する場面。",
    turns: [
      { speaker: "partner", en: "I'm really unhappy. The lamp I ordered arrived broken.", ja: "本当にがっかりしています。注文したランプが壊れて届いたんです。" },
      { speaker: "user", task: "まず丁寧に謝罪する", model: "I'm very sorry to hear that. I apologize for the trouble this has caused you.", ja: "それを伺い大変申し訳ありません。ご迷惑をおかけしお詫びします。", hints: ["I'm very sorry to hear that", "I apologize for ..."] },
      { speaker: "partner", en: "I need it for a gift this weekend. What can you do?", ja: "今週末の贈り物に必要なんです。どうしてくれますか？" },
      { speaker: "user", task: "解決策を示す（無料で交換品を速達）", model: "I understand. I'll send you a replacement by express delivery at no extra cost, so it arrives before the weekend.", ja: "承知しました。追加料金なしで速達にて交換品をお送りし、週末前に届くようにします。", hints: ["send you a replacement", "at no extra cost"] },
      { speaker: "partner", en: "And what about the broken one?", ja: "壊れた方はどうすれば？" },
      { speaker: "user", task: "返品の手間を減らす案を伝える", model: "Please don't worry about returning it. We'll arrange a free pickup, so you don't have to do anything.", ja: "ご返送のご心配は要りません。無料の集荷を手配しますので、何もしていただく必要はありません。", hints: ["don't worry about ...", "arrange a free pickup"] },
      { speaker: "partner", en: "All right, that sounds fair. Thank you.", ja: "分かりました、それなら納得です。ありがとう。" },
      { speaker: "user", task: "感謝と再発防止の一言で締める", model: "Thank you for your patience. We'll also check our packaging to make sure this doesn't happen again.", ja: "ご辛抱いただきありがとうございます。再発しないよう梱包も見直します。", hints: ["Thank you for your patience", "make sure this doesn't happen again"] }
    ]
  },
  {
    id: "w2649-rp1",
    title: "上司への業務改善提案",
    level: "★★☆",
    userRole: "チームメンバー（あなた）",
    partnerRole: "上司（Ms. Lee）",
    description: "日々の報告作業に時間がかかりすぎているため、作業を自動化・簡素化する改善案を上司に提案し、試験導入の承諾を得る場面。",
    turns: [
      { speaker: "partner", en: "You wanted to see me? What's on your mind?", ja: "話したいことがあるそうだね。どうしたの？" },
      { speaker: "user", task: "相談の目的を切り出す（日々の報告作業について提案がある）", model: "Yes, thank you for your time. I have an idea about our daily reporting that I'd like to suggest.", ja: "はい、お時間ありがとうございます。日々の報告作業について、提案したいアイデアがあります。", hints: ["I have an idea about ...", "I'd like to suggest"] },
      { speaker: "partner", en: "Go ahead. What's the problem?", ja: "どうぞ。何が問題なのかな？" },
      { speaker: "user", task: "現状の問題を具体的に説明する（毎日1時間ほどかかっている）", model: "Right now, we spend about an hour every day putting the report together by hand, which takes time away from our main work.", ja: "今は毎日1時間ほどかけて手作業で報告書をまとめており、本来の業務の時間が削られています。", hints: ["we spend about an hour every day", "by hand"] },
      { speaker: "partner", en: "I see. So what do you suggest we do?", ja: "なるほど。それで、どうすればいいと思う？" },
      { speaker: "user", task: "改善案を提案する（表計算のテンプレートで自動集計）", model: "I'd suggest using a spreadsheet template that adds up the numbers automatically, so the report almost makes itself.", ja: "数字を自動で集計する表計算のテンプレートを使うことを提案します。そうすれば報告書がほぼ自動で仕上がります。", hints: ["I'd suggest using ...", "automatically"] },
      { speaker: "partner", en: "That sounds interesting, but will it be reliable?", ja: "面白そうだね。でも、信頼できるのかな？" },
      { speaker: "user", task: "懸念に答える（まず小規模に試す）", model: "That's a fair concern. I suggest we test it on one team for two weeks first and check the results carefully.", ja: "もっともなご懸念です。まず1チームで2週間試し、結果を慎重に確認することを提案します。", hints: ["test it ... first", "check the results"] },
      { speaker: "partner", en: "All right. Let's try it and see how it goes.", ja: "わかった。試して様子を見よう。" },
      { speaker: "user", task: "承諾に感謝し、次の行動を約束して締める", model: "Thank you. I'll set up the template and share a short guide with the team by Friday.", ja: "ありがとうございます。テンプレートを用意し、金曜までにチームへ簡単な手引きを共有します。", hints: ["I'll set up ...", "share a short guide"] }
    ]
  }
];
