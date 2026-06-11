// えいごクエスト 素材データ：10ワールド × 11クエスト = 110
const WORLDS = [
{
  id:"w1", name:"あいさつのもり", emoji:"🌳", color:"#3EC9A7", dark:"#2BA98A",
  desc:"えいごの あいさつを おぼえよう！", tiles:true,
  eps:[
    {en:"Hello!", ja:"こんにちは！"},
    {en:"Good morning!", ja:"おはよう！"},
    {en:"How are you?", ja:"げんき？"},
    {en:"I'm fine, thank you.", ja:"げんきだよ、ありがとう。"},
    {en:"Nice to meet you.", ja:"はじめまして。"},
    {en:"My name is Ken.", ja:"ぼくの なまえは ケンです。"},
    {en:"Goodbye! See you!", ja:"さようなら！ またね！"},
    {en:"Good night.", ja:"おやすみなさい。"},
    {en:"Thank you very much.", ja:"どうも ありがとう。"},
    {en:"You're welcome.", ja:"どういたしまして。"},
    {en:"Have a nice day!", ja:"よい いちにちを！"}
  ]
},
{
  id:"w2", name:"どうぶつアイランド", emoji:"🦁", color:"#FFC93C", dark:"#E8AD1B",
  desc:"どうぶつたちと えいごで あそぼう！", tiles:true,
  eps:[
    {en:"I have a dog.", ja:"いぬを かっているよ。"},
    {en:"This is my cat.", ja:"これは わたしの ねこ。"},
    {en:"The rabbit is cute.", ja:"うさぎは かわいいね。"},
    {en:"Lions are strong.", ja:"ライオンは つよいよ。"},
    {en:"I like pandas.", ja:"パンダが すき。"},
    {en:"Birds can fly.", ja:"とりは とべるよ。"},
    {en:"Fish swim in the sea.", ja:"さかなは うみで およぐよ。"},
    {en:"The elephant is very big.", ja:"ぞうは とても おおきいね。"},
    {en:"Monkeys like bananas.", ja:"さるは バナナが すき。"},
    {en:"Do you like animals?", ja:"どうぶつは すき？"},
    {en:"The penguin walks on the ice.", ja:"ペンギンは こおりの うえを あるくよ。"}
  ]
},
{
  id:"w3", name:"たべものタウン", emoji:"🍰", color:"#FF6B6B", dark:"#E14F4F",
  desc:"おいしい えいごが いっぱい！", tiles:true,
  eps:[
    {en:"I like apples.", ja:"りんごが すき。"},
    {en:"This cake is sweet.", ja:"このケーキは あまいね。"},
    {en:"I eat rice every day.", ja:"まいにち ごはんを たべるよ。"},
    {en:"Do you like pizza?", ja:"ピザは すき？"},
    {en:"The soup is hot.", ja:"スープは あついよ。"},
    {en:"I want some ice cream.", ja:"アイスクリームが ほしいな。"},
    {en:"Let's eat lunch together.", ja:"いっしょに おひるごはんを たべよう。"},
    {en:"My mother makes good curry.", ja:"おかあさんの カレーは おいしいよ。"},
    {en:"I drink milk in the morning.", ja:"あさに ぎゅうにゅうを のむよ。"},
    {en:"This orange is very juicy.", ja:"このオレンジは とても ジューシー。"},
    {en:"What is your favorite food?", ja:"すきな たべものは なに？"}
  ]
},
{
  id:"w4", name:"がっこうワールド", emoji:"🏫", color:"#4DA8F2", dark:"#2F89D6",
  desc:"がっこうの えいごに チャレンジ！", tiles:true,
  eps:[
    {en:"I go to school.", ja:"がっこうへ いくよ。"},
    {en:"I like English class.", ja:"えいごの じゅぎょうが すき。"},
    {en:"My teacher is kind.", ja:"せんせいは やさしいよ。"},
    {en:"Let's play after school.", ja:"ほうかごに あそぼう。"},
    {en:"I study math every day.", ja:"まいにち さんすうを べんきょうするよ。"},
    {en:"Where is the library?", ja:"としょかんは どこ？"},
    {en:"I have many friends.", ja:"ともだちが たくさん いるよ。"},
    {en:"We sing songs in music class.", ja:"おんがくの じかんに うたを うたうよ。"},
    {en:"The school bell is ringing.", ja:"がっこうの チャイムが なっているよ。"},
    {en:"I forgot my homework today.", ja:"きょう しゅくだいを わすれちゃった。"},
    {en:"Our classroom is on the second floor.", ja:"きょうしつは 2かいに あるよ。"}
  ]
},
{
  id:"w5", name:"かぞくのいえ", emoji:"🏠", color:"#FF9F68", dark:"#E8854B",
  desc:"かぞくの ことを えいごで いってみよう！", tiles:true,
  eps:[
    {en:"This is my family.", ja:"これが わたしの かぞく。"},
    {en:"I have a big brother.", ja:"おにいちゃんが いるよ。"},
    {en:"My father is tall.", ja:"おとうさんは せが たかいよ。"},
    {en:"My mother likes flowers.", ja:"おかあさんは おはなが すき。"},
    {en:"I help my family.", ja:"かぞくの おてつだいを するよ。"},
    {en:"My sister plays the piano.", ja:"いもうとは ピアノを ひくよ。"},
    {en:"We watch TV together.", ja:"いっしょに テレビを みるよ。"},
    {en:"Grandma makes cookies for us.", ja:"おばあちゃんが クッキーを つくってくれるよ。"},
    {en:"My grandpa lives in Osaka.", ja:"おじいちゃんは おおさかに すんでいるよ。"},
    {en:"We clean the house on Sunday.", ja:"にちようびに いえの そうじを するよ。"},
    {en:"I love my family very much.", ja:"かぞくが だいすき。"}
  ]
},
{
  id:"w6", name:"いろとかずのくに", emoji:"🌈", color:"#9B7CF5", dark:"#7E5DE0",
  desc:"いろと かずの えいごマスターに なろう！", tiles:true,
  eps:[
    {en:"I like blue.", ja:"あおが すき。"},
    {en:"The sky is blue.", ja:"そらは あおいね。"},
    {en:"I have three pencils.", ja:"えんぴつを 3ぼん もっているよ。"},
    {en:"The apple is red.", ja:"りんごは あかいよ。"},
    {en:"Ten birds are in the tree.", ja:"きに とりが 10わ いるよ。"},
    {en:"My bag is yellow and green.", ja:"わたしの かばんは きいろと みどり。"},
    {en:"How many books do you have?", ja:"ほんを なんさつ もっている？"},
    {en:"I can count to one hundred.", ja:"100まで かぞえられるよ。"},
    {en:"The rainbow has seven colors.", ja:"にじは なないろだよ。"},
    {en:"What color do you like?", ja:"なにいろが すき？"},
    {en:"Two black cats sleep on the sofa.", ja:"くろねこが 2ひき ソファで ねているよ。"}
  ]
},
{
  id:"w7", name:"スポーツスタジアム", emoji:"⚽", color:"#3EC9A7", dark:"#2BA98A",
  desc:"スポーツの えいごで もりあがろう！", tiles:false,
  eps:[
    {en:"I play soccer on Saturday.", ja:"どようびに サッカーを するよ。"},
    {en:"Can you swim fast?", ja:"はやく およげる？"},
    {en:"Baseball is fun.", ja:"やきゅうは たのしいよ。"},
    {en:"I practice tennis with my friend.", ja:"ともだちと テニスの れんしゅうを するよ。"},
    {en:"He can jump very high.", ja:"かれは とても たかく ジャンプできるよ。"},
    {en:"We won the game yesterday.", ja:"きのう しあいに かったよ。"},
    {en:"I ride my bike in the park.", ja:"こうえんで じてんしゃに のるよ。"},
    {en:"Running makes me happy.", ja:"はしると うれしい きもちに なるよ。"},
    {en:"My favorite sport is basketball.", ja:"すきな スポーツは バスケットボール。"},
    {en:"Let's play dodgeball at recess.", ja:"やすみじかんに ドッジボールを しよう。"},
    {en:"She is the fastest runner in our class.", ja:"かのじょは クラスで いちばん はしるのが はやいよ。"}
  ]
},
{
  id:"w8", name:"しぜんのやま", emoji:"⛰️", color:"#6BBF59", dark:"#519B41",
  desc:"そらや きせつの えいごを みつけよう！", tiles:false,
  eps:[
    {en:"It is sunny today.", ja:"きょうは はれだね。"},
    {en:"Look at the beautiful moon.", ja:"きれいな つきを みて。"},
    {en:"It rains a lot in June.", ja:"6がつは あめが おおいよ。"},
    {en:"The flowers bloom in spring.", ja:"はるに はなが さくよ。"},
    {en:"We can see many stars at night.", ja:"よるには たくさんの ほしが みえるよ。"},
    {en:"The wind is strong today.", ja:"きょうは かぜが つよいね。"},
    {en:"Leaves turn red in autumn.", ja:"あきに はっぱが あかくなるよ。"},
    {en:"Let's make a snowman in winter.", ja:"ふゆに ゆきだるまを つくろう。"},
    {en:"The river runs through the forest.", ja:"かわが もりの なかを ながれているよ。"},
    {en:"I found a big rainbow after the rain.", ja:"あめの あとに おおきな にじを みつけたよ。"},
    {en:"The sun rises in the east every morning.", ja:"たいようは まいあさ ひがしから のぼるよ。"}
  ]
},
{
  id:"w9", name:"まちへおでかけ", emoji:"🚌", color:"#4DA8F2", dark:"#2F89D6",
  desc:"まちで つかえる えいごに ちょうせん！", tiles:false,
  eps:[
    {en:"Where is the station?", ja:"えきは どこ？"},
    {en:"Turn right at the corner.", ja:"かどを みぎに まがって。"},
    {en:"I want to buy a new book.", ja:"あたらしい ほんを かいたいな。"},
    {en:"How much is this toy?", ja:"このおもちゃは いくら？"},
    {en:"The bus stops near my house.", ja:"バスは いえの ちかくに とまるよ。"},
    {en:"Let's go to the zoo tomorrow.", ja:"あした どうぶつえんに いこう。"},
    {en:"The park is next to the school.", ja:"こうえんは がっこうの となりに あるよ。"},
    {en:"My town has a big festival in summer.", ja:"わたしの まちでは なつに おおきな おまつりが あるよ。"},
    {en:"I take the train with my mother.", ja:"おかあさんと でんしゃに のるよ。"},
    {en:"Excuse me, can you help me?", ja:"すみません、たすけてもらえますか？"},
    {en:"The ice cream shop opens at ten o'clock.", ja:"アイスクリームやさんは 10じに あくよ。"}
  ]
},
{
  id:"w10", name:"ぼうけんのしろ", emoji:"🏰", color:"#9B7CF5", dark:"#7E5DE0",
  desc:"さいごの ぼうけん！ ながい ぶんに チャレンジ！", tiles:false,
  eps:[
    {en:"I want to be a hero.", ja:"ヒーローに なりたいな。"},
    {en:"The dragon sleeps in the castle.", ja:"ドラゴンは おしろで ねむっているよ。"},
    {en:"We found a secret door.", ja:"ひみつの ドアを みつけたよ。"},
    {en:"The treasure box is under the tree.", ja:"たからばこは きの したに あるよ。"},
    {en:"A wizard gave me a magic map.", ja:"まほうつかいが まほうの ちずを くれたよ。"},
    {en:"Let's cross the old bridge together.", ja:"いっしょに ふるい はしを わたろう。"},
    {en:"The brave knight rides a white horse.", ja:"ゆうかんな きしは しろい うまに のるよ。"},
    {en:"We sailed across the deep blue sea.", ja:"ふかい あおい うみを ふねで わたったよ。"},
    {en:"The princess lives at the top of the tower.", ja:"おひめさまは とうの てっぺんに すんでいるよ。"},
    {en:"If you are kind, the magic will help you.", ja:"やさしい こころが あれば、まほうが たすけてくれるよ。"},
    {en:"Our adventure starts when the morning sun comes up.", ja:"あさひが のぼったら、ぼくたちの ぼうけんの はじまりだ。"}
  ]
}
];

// バッジ定義
const BADGES = [
  {id:"first",   emoji:"👟", name:"はじめのいっぽ",     desc:"はじめての クエストを クリア"},
  {id:"q10",     emoji:"🎒", name:"たびのなかま",       desc:"クエストを 10こ クリア"},
  {id:"q30",     emoji:"🗡️", name:"けんし",             desc:"クエストを 30こ クリア"},
  {id:"q60",     emoji:"🛡️", name:"ナイト",             desc:"クエストを 60こ クリア"},
  {id:"q110",    emoji:"👑", name:"でんせつのゆうしゃ", desc:"110この クエストを ぜんぶ クリア"},
  {id:"s10",     emoji:"⭐", name:"スターあつめ",       desc:"スターを 10こ あつめた"},
  {id:"s50",     emoji:"🌟", name:"スターハンター",     desc:"スターを 50こ あつめた"},
  {id:"s150",    emoji:"💫", name:"スターマスター",     desc:"スターを 150こ あつめた"},
  {id:"perfect", emoji:"💯", name:"パーフェクト",       desc:"かきとり 100てんを とった"},
  {id:"wmaster", emoji:"🏆", name:"ワールドマスター",   desc:"1つの ワールドを ぜんぶ ⭐3に した"},
  {id:"streak3", emoji:"🔥", name:"3にち れんぞく",     desc:"3にち つづけて がんばった"},
  {id:"streak7", emoji:"🚀", name:"1しゅうかん れんぞく", desc:"7にち つづけて がんばった"},
  {id:"lv5",     emoji:"🦊", name:"きつねランク",       desc:"レベル 5に なった"},
  {id:"lv10",    emoji:"🐺", name:"おおかみランク",     desc:"レベル 10に なった"},
  {id:"lv20",    emoji:"🐉", name:"ドラゴンランク",     desc:"レベル 20に なった"}
];

// レベル称号
const RANKS = [
  [1,"たまご","🥚"],[2,"ひよこ","🐣"],[3,"ことり","🐤"],[5,"きつね","🦊"],
  [7,"こねこ","🐱"],[10,"おおかみ","🐺"],[13,"ライオン","🦁"],[16,"ユニコーン","🦄"],
  [20,"ドラゴン","🐉"],[25,"でんせつのゆうしゃ","👑"]
];
