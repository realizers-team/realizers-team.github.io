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
    { src: "images/screenshots/frost-field.jpg", alt: {
      en: "The climber casts a frost field in a hall hung with red banners",
      "zh-Hans": "攀登者在悬挂红色旗帜的大厅中展开冰霜领域",
      "zh-Hant": "攀登者在懸掛紅色旗幟的大廳中展開冰霜領域",
      ja: "赤い旗が並ぶ広間でアイスフィールドを放つ登塔者" } },
    { src: "images/screenshots/town.jpg", alt: {
      en: "Thatched houses in the town at the foot of the climb",
      "zh-Hans": "攀登起点小镇上的茅草屋",
      "zh-Hant": "攀登起點小鎮上的茅草屋",
      ja: "塔の麓の町に並ぶ茅葺きの家々" } },
    { src: "images/screenshots/fire-in-the-maze.jpg", alt: {
      en: "A fire tornado tears through skeletons in the underground maze",
      "zh-Hans": "火焰风暴在地下迷宫中席卷骷髅",
      "zh-Hant": "火焰風暴在地下迷宮中席捲骷髏",
      ja: "地下迷宮でスケルトンを巻き込むファイアストーム" } },
    { src: "images/screenshots/city-fire.jpg", alt: {
      en: "A fire tornado in the middle of a city square at dusk",
      "zh-Hans": "黄昏时分，城市广场中央的火焰风暴",
      "zh-Hant": "黃昏時分，城市廣場中央的火焰風暴",
      ja: "夕暮れの都市の広場に立ちのぼるファイアストーム" } },
    { src: "images/screenshots/stone-guardian.jpg", alt: {
      en: "The climber raises a sword against a stone guardian",
      "zh-Hans": "攀登者举剑面对石之守护者",
      "zh-Hant": "攀登者舉劍面對石之守護者",
      ja: "石の守護者に剣を構える登塔者" } },
    { src: "images/screenshots/lava-fields.jpg", alt: {
      en: "Fighting beside a lake of lava",
      "zh-Hans": "在熔岩湖畔战斗",
      "zh-Hant": "在熔岩湖畔戰鬥",
      ja: "溶岩の湖のほとりでの戦い" } },
    { src: "images/screenshots/frozen-plains.jpg", alt: {
      en: "Monsters frozen in ice among giant horns on the plains",
      "zh-Hans": "平原的巨角之间，被冰封的怪物",
      "zh-Hant": "平原的巨角之間，被冰封的怪物",
      ja: "巨大な角が並ぶ平原で凍りついたモンスターたち" } },
    { src: "images/screenshots/beach.jpg", alt: {
      en: "The climber stands on a quiet beach under a palm tree",
      "zh-Hans": "攀登者站在宁静海滩的棕榈树下",
      "zh-Hant": "攀登者站在寧靜海灘的棕櫚樹下",
      ja: "静かな浜辺のヤシの木の下に立つ登塔者" } },
    { src: "images/screenshots/keeper-fight.jpg", alt: {
      en: "The climber swings a greatsword at the horned keeper of the tenth floor",
      "zh-Hans": "攀登者向第10层的长角守关者挥下大剑",
      "zh-Hant": "攀登者向第 10 層的長角守門人揮下大劍",
      ja: "10階の角を持つ番人に大剣を振るう登塔者" } },
    { src: "images/screenshots/mountain-hammer.jpg", alt: {
      en: "The climber raises a war hammer over monsters in the misty mountains",
      "zh-Hans": "雾气笼罩的山中，攀登者向怪物举起战锤",
      "zh-Hant": "霧氣籠罩的山中，攀登者向怪物舉起戰錘",
      ja: "霧深い山でモンスターに戦槌を振り上げる登塔者" } },
    { src: "images/screenshots/volcano-greatsword.jpg", alt: {
      en: "A greatsword strike beside a river of lava",
      "zh-Hans": "在熔岩河畔挥出的大剑一击",
      "zh-Hant": "在熔岩河畔揮出的大劍一擊",
      ja: "溶岩の川のそばで放つ大剣の一撃" } },
    { src: "images/screenshots/frost-by-the-lava.jpg", alt: {
      en: "A frost field freezes a monster on the edge of a lava lake",
      "zh-Hans": "冰霜领域在熔岩湖边冻住怪物",
      "zh-Hant": "冰霜領域在熔岩湖邊凍住怪物",
      ja: "溶岩の湖のふちでモンスターを凍らせるアイスフィールド" } },
    { src: "images/screenshots/wasteland-longsword.jpg", alt: {
      en: "A longsword strike against armored soldiers inside the wasteland walls",
      "zh-Hans": "在荒芜之地的城墙内，向重甲士兵挥出长剑",
      "zh-Hant": "在荒蕪之地的城牆內，向重甲士兵揮出長劍",
      ja: "荒廃した地の城壁の中で、鎧の兵士たちに放つ長剣の一撃" } },
    { src: "images/screenshots/storm-orbs.jpg", alt: {
      en: "Storm orbs circle the climber on the volcano",
      "zh-Hans": "火山上，雷球环绕着攀登者",
      "zh-Hant": "火山上，雷球環繞著攀登者",
      ja: "火山で登塔者の周りを巡る雷球" } },
    { src: "images/screenshots/forest-sword.jpg", alt: {
      en: "A sword strike among ferns and pale sand in the forest",
      "zh-Hans": "在森林的蕨类与浅色沙地间挥出的一剑",
      "zh-Hant": "在森林的蕨類與淺色沙地間揮出的一劍",
      ja: "森のシダと白い砂の中で放つ剣の一撃" } }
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
