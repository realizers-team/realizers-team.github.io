// ─────────────────────────────────────────────────────────────
// 사이트에서 자주 바꾸는 내용은 전부 이 파일에 있습니다.
// 이미지·영상을 추가할 때는 파일을 폴더에 넣고 아래 목록에 한 줄만 더하면 됩니다.
// 자세한 방법은 README.md 참고.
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
    { src: "images/screenshots/frost-field.jpg", alt: "The climber casts a frost field in a hall hung with red banners" },
    { src: "images/screenshots/town.jpg", alt: "Thatched houses in the town at the foot of the climb" },
    { src: "images/screenshots/fire-in-the-maze.jpg", alt: "A fire tornado tears through skeletons in the underground maze" },
    { src: "images/screenshots/city-fire.jpg", alt: "A fire tornado in the middle of a city square at dusk" },
    { src: "images/screenshots/stone-guardian.jpg", alt: "The climber raises a sword against a stone guardian" },
    { src: "images/screenshots/lava-fields.jpg", alt: "Fighting beside a lake of lava" },
    { src: "images/screenshots/frozen-plains.jpg", alt: "Monsters frozen in ice among giant horns on the plains" },
    { src: "images/screenshots/beach.jpg", alt: "The climber stands on a quiet beach under a palm tree" },
    { src: "images/screenshots/keeper-fight.jpg", alt: "The climber swings a greatsword at the horned keeper of the tenth floor" },
    { src: "images/screenshots/mountain-hammer.jpg", alt: "The climber raises a war hammer over monsters in the misty mountains" },
    { src: "images/screenshots/volcano-greatsword.jpg", alt: "A greatsword strike beside a river of lava" },
    { src: "images/screenshots/frost-by-the-lava.jpg", alt: "A frost field freezes a monster on the edge of a lava lake" },
    { src: "images/screenshots/wasteland-longsword.jpg", alt: "A longsword strike against armored soldiers inside the wasteland walls" },
    { src: "images/screenshots/storm-orbs.jpg", alt: "Storm orbs circle the climber on the volcano" },
    { src: "images/screenshots/forest-sword.jpg", alt: "A sword strike among ferns and pale sand in the forest" }
  ],

  // 층 소개
  floors: [
    { n: 1, name: "Fields", goal: "Find the portal.", src: "images/floors/01-fields.jpg" },
    { n: 2, name: "Forest", goal: "Gather the relic shards before the way opens.", src: "images/floors/02-forest.jpg" },
    { n: 3, name: "Wasteland", goal: "Clear the defenders, man the siege engine, bring down the gate and raise your flag.", src: "images/floors/03-wasteland.jpg" },
    { n: 4, name: "Plains", goal: "Survive wave after wave.", src: "images/floors/04-plains.jpg" },
    { n: 5, name: "City", goal: "Reach one target without harming anyone else.", src: "images/floors/05-city.jpg" },
    { n: 6, name: "Underground", goal: "Escape a maze built from every trick you have learned.", src: "images/floors/06-underground.jpg" },
    { n: 7, name: "Seaside", goal: "No enemies. Rest, explore, and move on when you are ready.", src: "images/floors/07-seaside.jpg" },
    { n: 8, name: "Mountain", goal: "Get past the falling rock and find the way up.", src: "images/floors/08-mountain.jpg" },
    { n: 9, name: "Volcano", goal: "Collect what you need between the fire vents and the lava.", src: "images/floors/09-volcano.jpg" },
    { n: 10, name: "The keeper", goal: "Find the keeper of the tenth floor, and win.", src: "images/floors/10-keeper.jpg" }
  ]
};
