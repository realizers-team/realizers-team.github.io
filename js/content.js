// ─────────────────────────────────────────────────────────────
// 사이트에서 자주 바꾸는 내용은 전부 이 파일에 있습니다.
// 이미지·영상을 추가할 때는 파일을 폴더에 넣고 아래 목록에 한 줄만 더하면 됩니다.
// 자세한 방법은 README.md 참고.
//
// 언어: 제목·설명은 "글자" 하나만 적으면 모든 언어에 그대로 나오고,
//       { en: "...", "zh-Hans": "...", "zh-Hant": "...", ja: "..." }로 적으면 언어별로 나옵니다. 빠진 언어는 영어로 나옵니다.
// ─────────────────────────────────────────────────────────────
const SITE = {
  // Steam 스토어 페이지가 공개되면 주소를 넣으세요. 넣는 순간 "Wishlist on Steam" 버튼이 나타납니다.
  // 예: "https://store.steampowered.com/app/4925660/"
  steamUrl: "",

  // 영상. 비어 있으면 Videos 구역과 메뉴가 숨겨집니다.
  // 유튜브: { youtube: "영상ID", title: "Announcement trailer" }
  // 직접 올린 파일: { file: "videos/trailer.mp4", poster: "images/hero.jpg", title: "Announcement trailer" }
  videos: [],

  // 새 소식 (최신이 위). 비어 있으면 News 구역과 메뉴가 숨겨집니다.
  // { date: "2027-01-15", title: "...", text: "...", image: "images/...jpg", url: "https://..." }
  news: [],

  // 스크린샷 갤러리. 순서대로 표시됩니다.
  screenshots: [
    { src: "images/screenshots/keeper-flames.jpg", alt: {
      en: "A fire tornado engulfs the tenth-floor keeper mid-strike",
      "zh-Hans": "火焰龙卷在第10层守关者出招的瞬间将其吞没",
      "zh-Hant": "火焰龍捲在第 10 層守門人出招的瞬間將其吞沒",
      ja: "一撃を放つ10階の番人をファイアトルネードが包み込む" } },
    { src: "images/screenshots/keeper-frost.jpg", alt: {
      en: "Frost crystals burst under the keeper as it slams the ground",
      "zh-Hans": "守关者砸向地面时，冰霜结晶在它脚下迸发",
      "zh-Hant": "守門人砸向地面時，冰霜結晶在它腳下迸發",
      ja: "地面を叩きつける番人の足元で氷の結晶が弾ける" } },
    { src: "images/screenshots/dignitary-spirits.jpg", alt: {
      en: "Summoned spirits circle the climber as the city dignitary and his guards close in",
      "zh-Hans": "城市权贵与护卫逼近时，召唤出的精灵环绕着攀登者",
      "zh-Hant": "城市權貴與護衛逼近時，召喚出的精靈環繞著攀登者",
      ja: "街の高官と護衛が迫る中、召喚した精霊が登塔者の周りを巡る" } },
    { src: "images/screenshots/town.jpg", alt: {
      en: "Thatched houses in the town at the foot of the climb",
      "zh-Hans": "攀登起点小镇上的茅草屋",
      "zh-Hant": "攀登起點小鎮上的茅草屋",
      ja: "塔の麓の町に並ぶ茅葺きの家々" } },
    { src: "images/screenshots/fields-fire-tornado.jpg", alt: {
      en: "A fire tornado rises among the trees of the fields",
      "zh-Hans": "火焰龙卷在原野的树林间升起",
      "zh-Hant": "火焰龍捲在原野的樹林間升起",
      ja: "野原の木立の中に立ち上るファイアトルネード" } },
    { src: "images/screenshots/forest-fire-tornado.jpg", alt: {
      en: "A fire tornado lights up the forest floor",
      "zh-Hans": "火焰龙卷照亮了森林的地面",
      "zh-Hant": "火焰龍捲照亮了森林的地面",
      ja: "森の地面を照らすファイアトルネード" } },
    { src: "images/screenshots/fields-frost.jpg", alt: {
      en: "Frost crystals burst from the ground around the climber",
      "zh-Hans": "冰霜结晶在攀登者周围破土而出",
      "zh-Hant": "冰霜結晶在攀登者周圍破土而出",
      ja: "登塔者の周りの地面から氷の結晶が突き出す" } },
    { src: "images/screenshots/city-fire-tornado.jpg", alt: {
      en: "A fire tornado burns through a guard in the city square",
      "zh-Hans": "火焰龙卷在城市广场上烧向守卫",
      "zh-Hant": "火焰龍捲在城市廣場上燒向守衛",
      ja: "街の広場で衛兵を焼くファイアトルネード" } },
    { src: "images/screenshots/mountain-fire-tornado.jpg", alt: {
      en: "A fire tornado catches a giant spider on the mountain path",
      "zh-Hans": "火焰龙卷在山路上卷住了巨型蜘蛛",
      "zh-Hant": "火焰龍捲在山路上捲住了巨型蜘蛛",
      ja: "山道で巨大な蜘蛛を捉えるファイアトルネード" } },
    { src: "images/screenshots/mountain-spider-charge.jpg", alt: {
      en: "A charge crashes into giant spiders on the mountain",
      "zh-Hans": "在山上冲锋撞向巨型蜘蛛",
      "zh-Hant": "在山上衝鋒撞向巨型蜘蛛",
      ja: "山で巨大な蜘蛛の群れに突進を叩き込む" } },
    { src: "images/screenshots/volcano-frost.jpg", alt: {
      en: "Frost crystals spread across the rock above the lava",
      "zh-Hans": "冰霜结晶在熔岩之上的岩石上蔓延",
      "zh-Hant": "冰霜結晶在熔岩之上的岩石上蔓延",
      ja: "溶岩の上の岩場に広がる氷の結晶" } },
    { src: "images/screenshots/volcano-fire-tornadoes.jpg", alt: {
      en: "Fire tornadoes spin beside a river of lava",
      "zh-Hans": "火焰龙卷在熔岩河边旋转",
      "zh-Hant": "火焰龍捲在熔岩河邊旋轉",
      ja: "溶岩の川のそばで渦巻くファイアトルネード" } },
    { src: "images/screenshots/keeper-arena-fire.jpg", alt: {
      en: "Fire and sparks fill the keeper's arena on the tenth floor",
      "zh-Hans": "火焰与火花充满了第10层守关者的竞技场",
      "zh-Hant": "火焰與火花充滿了第 10 層守門人的競技場",
      ja: "10階の番人の闘技場を炎と火花が満たす" } },
    { src: "images/screenshots/forest-blade-dance.jpg", alt: {
      en: "A flurry of blades among forest beasts on pale sand",
      "zh-Hans": "在浅色沙地上，对森林野兽施展连续斩击",
      "zh-Hant": "在淺色沙地上，對森林野獸施展連續斬擊",
      ja: "白い砂の上で森の獣たちに連続斬りを浴びせる" } }
  ],

  // 층 소개
  floors: [
    { n: 1, src: "images/floors/01-fields.jpg",
      name: { en: "Fields", "zh-Hans": "原野", "zh-Hant": "原野", ja: "野原" },
      goal: {
        en: "Find the portal.",
        "zh-Hans": "找到传送门。",
        "zh-Hant": "找到傳送門。",
        ja: "ポータルを見つけよう。" } },
    { n: 2, src: "images/floors/02-forest.jpg",
      name: { en: "Forest", "zh-Hans": "森林", "zh-Hant": "森林", ja: "森" },
      goal: {
        en: "Gather the relic shards before the way opens.",
        "zh-Hans": "收集遗物碎片，打开前路。",
        "zh-Hant": "收集遺物碎片，打開前路。",
        ja: "遺物の破片を集めて、道を開こう。" } },
    { n: 3, src: "images/floors/03-wasteland.jpg",
      name: { en: "Wasteland", "zh-Hans": "荒芜之地", "zh-Hant": "荒蕪之地", ja: "荒廃した地" },
      goal: {
        en: "Clear the defenders, man the siege engine, bring down the gate and raise your flag.",
        "zh-Hans": "清除守军，操纵攻城器械，攻破城门，升起你的旗帜。",
        "zh-Hant": "清除守軍，操縱攻城器械，攻破城門，升起你的旗幟。",
        ja: "守備隊を倒し、攻城兵器を動かして城門を破り、旗を掲げよう。" } },
    { n: 4, src: "images/floors/04-plains.jpg",
      name: { en: "Plains", "zh-Hans": "平原", "zh-Hant": "平原", ja: "平原" },
      goal: {
        en: "Survive wave after wave.",
        "zh-Hans": "在一波又一波的进攻中活下来。",
        "zh-Hant": "在一波又一波的進攻中活下來。",
        ja: "次々と押し寄せる敵の波を生き延びよう。" } },
    { n: 5, src: "images/floors/05-city.jpg",
      name: { en: "City", "zh-Hans": "城市", "zh-Hant": "城市", ja: "都市" },
      goal: {
        en: "Reach one target without harming anyone else.",
        "zh-Hans": "不伤及他人，接近唯一的目标。",
        "zh-Hant": "不傷及他人，接近唯一的目標。",
        ja: "ほかの誰も傷つけずに、ただ一人の標的へたどり着こう。" } },
    { n: 6, src: "images/floors/06-underground.jpg",
      name: { en: "Underground", "zh-Hans": "地下", "zh-Hant": "地下", ja: "地下" },
      goal: {
        en: "Escape a maze built from every trick you have learned.",
        "zh-Hans": "运用学到的一切，逃出机关重重的迷宫。",
        "zh-Hant": "運用學到的一切，逃出機關重重的迷宮。",
        ja: "これまで学んだすべての仕掛けが待つ迷宮から脱出しよう。" } },
    { n: 7, src: "images/floors/07-seaside.jpg",
      name: { en: "Seaside", "zh-Hans": "海边", "zh-Hant": "海邊", ja: "海辺" },
      goal: {
        en: "No enemies. Rest, explore, and move on when you are ready.",
        "zh-Hans": "没有敌人。休息、探索，准备好了再出发。",
        "zh-Hant": "沒有敵人。休息、探索，準備好了再出發。",
        ja: "敵はいません。休んで、探索して、準備ができたら先へ進もう。" } },
    { n: 8, src: "images/floors/08-mountain.jpg",
      name: { en: "Mountain", "zh-Hans": "山地", "zh-Hant": "山地", ja: "山" },
      goal: {
        en: "Get past the falling rock and find the way up.",
        "zh-Hans": "避开落石，找到上山的路。",
        "zh-Hant": "避開落石，找到上山的路。",
        ja: "落石をかわし、上への道を見つけよう。" } },
    { n: 9, src: "images/floors/09-volcano.jpg",
      name: { en: "Volcano", "zh-Hans": "火山", "zh-Hant": "火山", ja: "火山" },
      goal: {
        en: "Collect what you need between the fire vents and the lava.",
        "zh-Hans": "在喷火口与熔岩之间，收集所需之物。",
        "zh-Hant": "在噴火口與熔岩之間，收集所需之物。",
        ja: "火の噴き出す穴と溶岩の間で、必要なものを集めよう。" } },
    { n: 10, src: "images/floors/10-keeper.jpg",
      name: { en: "The keeper", "zh-Hans": "守关者", "zh-Hant": "守門人", ja: "番人" },
      goal: {
        en: "Find the keeper of the tenth floor, and win.",
        "zh-Hans": "找到第10层的守关者，并战胜它。",
        "zh-Hant": "找到第 10 層的守門人，並戰勝它。",
        ja: "10階の番人を見つけ出し、打ち勝とう。" } }
  ]
};
