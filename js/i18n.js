// ─────────────────────────────────────────────────────────────
// 고정 문구의 번역. 영어 원문은 index.html·404.html 안에 있고, 여기에는 나머지 세 언어만 적습니다.
// index.html의 data-i18n="이름"과 아래 이름이 짝입니다. 번역이 없으면 영어가 나옵니다.
// 층 이름·스크린샷 설명 번역은 js/content.js에 있습니다.
// 게임 용어(수문장, 대장간, 훈련소 등)는 게임 안 번역과 같은 말을 씁니다.
// ─────────────────────────────────────────────────────────────
const TRANSLATIONS = {
  "zh-Hans": {
    pageTitle: "Realizers Team | 《Trialhold》开发团队",
    pageDescription: "Realizers Team 是一家独立游戏工作室，正在制作第三人称动作 RPG《Trialhold》：攀登一座每层都有不同试炼的高塔。",
    skip: "跳到正文", menu: "菜单", chooseLanguage: "选择语言",
    navVideos: "视频", navScreenshots: "截图", navNews: "新闻", navAbout: "关于我们", navCommunity: "社区", navSupport: "支持",
    heroAlt: "戴兜帽的攀登者站在木栈桥上，眺望平静的海面",
    tagline: "每一层，都是不同的试炼。",
    heroText: "一款逐层攀登高塔的第三人称动作 RPG。PC 版正在开发中。",
    wishlist: "在 Steam 上加入愿望单", discord: "加入 Discord", seeFloors: "看看各个楼层",
    floorsTitle: "十个楼层，十种取胜之道", floorsLead: "原野、城市、迷宫、火山。选择一层，看看它会给你怎样的考验。", floorsLabel: "楼层", floorAlt: "第{n}层，{name}",
    combatAlt: "攀登者直面第十层的巨大守门者，火焰龙卷环绕四周",
    hiddenTitle: "隐藏的力量", hiddenText: "密室、带有印记的墙壁和可选的试炼中，藏着二段跳等永久能力。在一层找到的东西，会为你打开下一层的路。",
    buildTitle: "打造你的攀登之路", buildText: "选择武器和防具，在铁匠铺制作与强化装备，在训练场学习技能，并在楼层之间光顾商店。",
    returnTitle: "倒下，归来，再次攀登", returnText: "每通过一层，进度都会保存。倒下后，将从上次通过的楼层重新开始。",
    videosTitle: "视频", shotsTitle: "截图", shotsLead: "画面取自开发中的版本，正式推出前可能会有变动。", newsTitle: "新闻",
    aboutTitle: "关于我们", aboutText1: "Realizers Team 是一家独立游戏工作室。名字就是我们的信念：我们是让梦想成真的人。", aboutText2: "我们正在制作 PC 平台的动作 RPG《Trialhold》，塔中的每一层都会改变规则。",
    logoAlt: "Realizers Team 标志：手写的工作室名称上方有两朵蓝色的云",
    communityTitle: "与我们一起攀登", communityText: "想了解开发进展、提问或告诉我们你的想法，欢迎来我们的 Discord。",
    supportTitle: "支持", supportText: "如有疑问、遇到问题或媒体垂询，请发送邮件至以下地址。", copy: "复制地址", copied: "已复制", copyFailed: "无法复制，请手动选择上方的地址。",
    bugTitle: "反馈《Trialhold》的问题", bugStep1: "打开暂停菜单，选择“反馈问题”。", bugStep2: "描述发生的情况，然后保存报告。报告只保存在你的电脑上，不会自动发送任何内容。", bugStep3: "选择“打开文件夹”，将该文件夹中的所有文件作为附件，通过邮件发送给我们。",
    email: "邮件", privacy: "隐私政策", backToTop: "回到顶部", viewer: "截图查看器", previous: "上一张", next: "下一张", close: "关闭", play: "播放",
    notFoundPage: "找不到页面 | Realizers Team", notFoundTitle: "这里没有楼层", notFoundText: "你要找的页面不存在。", notFoundBack: "回到起点"
  },
  "zh-Hant": {
    pageTitle: "Realizers Team | 《Trialhold》開發團隊",
    pageDescription: "Realizers Team 是一家獨立遊戲工作室，正在製作第三人稱動作 RPG《Trialhold》：攀登一座每層都有不同試煉的高塔。",
    skip: "跳到主要內容", menu: "選單", chooseLanguage: "選擇語言",
    navVideos: "影片", navScreenshots: "螢幕截圖", navNews: "最新消息", navAbout: "關於我們", navCommunity: "社群", navSupport: "支援",
    heroAlt: "戴著兜帽的攀登者站在木棧橋上，眺望平靜的海面",
    tagline: "每一層，都是不同的試煉。",
    heroText: "一款逐層攀登高塔的第三人稱動作 RPG。PC 版正在開發中。",
    wishlist: "在 Steam 上加入願望清單", discord: "加入 Discord", seeFloors: "看看各個樓層",
    floorsTitle: "十個樓層，十種取勝之道", floorsLead: "原野、城市、迷宮、火山。選擇一層，看看它會給你什麼樣的考驗。", floorsLabel: "樓層", floorAlt: "第 {n} 層，{name}",
    combatAlt: "攀登者直面第十層的巨大守門者，火焰龍捲環繞四周",
    hiddenTitle: "隱藏的力量", hiddenText: "密室、帶有印記的牆壁和可選的試煉中，藏著二段跳等永久能力。在一層找到的東西，會為你打開下一層的路。",
    buildTitle: "打造你的攀登之路", buildText: "選擇武器和防具，在鐵匠鋪製作與強化裝備，在訓練所學習技能，並在樓層之間光顧商店。",
    returnTitle: "倒下，歸來，再次攀登", returnText: "每通過一層，進度都會儲存。倒下後，將從上次通過的樓層重新開始。",
    videosTitle: "影片", shotsTitle: "螢幕截圖", shotsLead: "畫面取自開發中的版本，正式推出前可能會有變動。", newsTitle: "最新消息",
    aboutTitle: "關於我們", aboutText1: "Realizers Team 是一家獨立遊戲工作室。名字就是我們的信念：我們是讓夢想成真的人。", aboutText2: "我們正在製作 PC 平台的動作 RPG《Trialhold》，塔中的每一層都會改變規則。",
    logoAlt: "Realizers Team 標誌：手寫的工作室名稱上方有兩朵藍色的雲",
    communityTitle: "與我們一起攀登", communityText: "想了解開發進度、提問或告訴我們你的想法，歡迎來我們的 Discord。",
    supportTitle: "支援", supportText: "如有疑問、遇到問題或媒體洽詢，請寄電子郵件至以下地址。", copy: "複製地址", copied: "已複製", copyFailed: "無法複製，請手動選取上方的地址。",
    bugTitle: "回報《Trialhold》的錯誤", bugStep1: "開啟暫停選單，選擇「回報錯誤」。", bugStep2: "描述發生的情況，然後儲存報告。報告只會存在你的電腦上，不會自動傳送任何內容。", bugStep3: "選擇「開啟資料夾」，將該資料夾中的所有檔案附加到電子郵件寄給我們。",
    email: "電子郵件", privacy: "隱私權政策", backToTop: "回到頂端", viewer: "螢幕截圖檢視器", previous: "上一張", next: "下一張", close: "關閉", play: "播放",
    notFoundPage: "找不到頁面 | Realizers Team", notFoundTitle: "這裡沒有樓層", notFoundText: "你要找的頁面不存在。", notFoundBack: "回到起點"
  },
  "ja": {
    pageTitle: "Realizers Team | 『Trialhold』開発チーム",
    pageDescription: "Realizers Team は、階ごとに異なる試練が待つ塔を登る三人称視点のアクションRPG『Trialhold』を開発しているインディーゲームスタジオです。",
    skip: "本文へ移動", menu: "メニュー", chooseLanguage: "言語を選択",
    navVideos: "動画", navScreenshots: "スクリーンショット", navNews: "ニュース", navAbout: "私たちについて", navCommunity: "コミュニティ", navSupport: "サポート",
    heroAlt: "木の桟橋に立ち、穏やかな海を見渡すフード姿の登塔者",
    tagline: "階ごとに、異なる試練。",
    heroText: "塔を一階ずつ登っていく、三人称視点のアクションRPG。PC向けに開発中です。",
    wishlist: "Steamでウィッシュリストに追加", discord: "Discordに参加", seeFloors: "各階を見る",
    floorsTitle: "十の階、それぞれの勝ち方", floorsLead: "野原、都市、迷宮、火山。階を選ぶと、そこで待つ試練がわかります。", floorsLabel: "階", floorAlt: "{n}階、{name}",
    combatAlt: "十階の巨大な門番に立ち向かう登塔者。周囲を炎の竜巻が包む",
    hiddenTitle: "隠された力", hiddenText: "隠し部屋、印の刻まれた壁、任意の試練には、二段ジャンプなどの永続する力が眠っています。ある階で見つけたものが、次の階の道を開きます。",
    buildTitle: "自分だけの登り方", buildText: "武器と防具を選び、鍛冶場で製作と強化を行い、訓練所でスキルを習得。階と階の合間には店にも立ち寄れます。",
    returnTitle: "倒れても、戻って、また登る", returnText: "階をクリアするたびに進行状況が保存されます。倒れたら、最後にクリアした階からやり直しです。",
    videosTitle: "動画", shotsTitle: "スクリーンショット", shotsLead: "開発中のゲーム画面です。リリースまでに変更される場合があります。", newsTitle: "ニュース",
    aboutTitle: "私たちについて", aboutText1: "Realizers Team はインディーゲームスタジオです。名前のとおり、私たちは夢を現実にする人の集まりです。", aboutText2: "塔の階ごとにルールが変わるPC向けアクションRPG『Trialhold』を開発しています。",
    logoAlt: "Realizers Team のロゴ：手書きのスタジオ名の上に浮かぶ二つの青い雲",
    communityTitle: "一緒に登ろう", communityText: "開発状況の確認、質問、感想は、ぜひ私たちのDiscordへ。",
    supportTitle: "サポート", supportText: "ご質問、不具合、取材のご依頼は、下記のアドレスまでメールでお寄せください。", copy: "アドレスをコピー", copied: "コピーしました", copyFailed: "コピーできませんでした。上のアドレスを選択してください。",
    bugTitle: "『Trialhold』のバグ報告", bugStep1: "一時停止メニューを開き、「バグ報告」を選びます。", bugStep2: "起きたことを書いて、報告を保存します。報告はお使いのPCに保存されるだけで、自動で送信されることはありません。", bugStep3: "「フォルダーを開く」を選び、フォルダー内のすべてのファイルをメールに添付してお送りください。",
    email: "メール", privacy: "プライバシーポリシー", backToTop: "ページの先頭へ", viewer: "スクリーンショットビューアー", previous: "前へ", next: "次へ", close: "閉じる", play: "再生",
    notFoundPage: "ページが見つかりません | Realizers Team", notFoundTitle: "ここに階はありません", notFoundText: "お探しのページは存在しません。", notFoundBack: "最初に戻る"
  }
};

const I18N = (() => {
  const languages = ["en", "zh-Hans", "zh-Hant", "ja"];
  const storageKey = "language";
  // 스크립트에서만 쓰는 영어 문구. 나머지 영어는 HTML에서 읽는다.
  const english = { floorAlt: "Floor {n}, {name}", copied: "Copied", copyFailed: "Could not copy. Please select the address above.", play: "Play" };

  const match = tag => {
    const value = String(tag || "").toLowerCase();
    if (/^zh\b/.test(value)) return /hant|-(tw|hk|mo)\b/.test(value) ? "zh-Hant" : "zh-Hans";
    return languages.find(language => value.split("-")[0] === language) || null;
  };
  const saved = () => { try { return localStorage.getItem(storageKey); } catch { return null; } };
  // 주소의 ?lang= → 지난번에 고른 언어 → 브라우저 언어 → 영어
  const detect = () => match(new URLSearchParams(location.search).get("lang")) || match(saved())
    || (navigator.languages || [navigator.language]).map(match).find(Boolean) || "en";

  // data-i18n = 글자, data-i18n-alt / -label / -content = 속성
  const targets = [["i18n", null], ["i18nAlt", "alt"], ["i18nLabel", "aria-label"], ["i18nContent", "content"]].flatMap(([data, attribute]) => {
    const selector = "[data-" + data.replace(/[A-Z]/g, letter => "-" + letter.toLowerCase()) + "]";
    return [...document.querySelectorAll(selector)].map(element => {
      const key = element.dataset[data];
      const original = attribute ? element.getAttribute(attribute) : element.textContent;
      english[key] = original;
      return { element, attribute, key };
    });
  });

  let current = "en";
  const text = (key, values = {}) => ((TRANSLATIONS[current] || {})[key] || english[key] || "").replace(/\{(\w+)\}/g, (_, name) => values[name]);
  // content.js의 값: 글자 하나면 모든 언어 공통, { en: ..., ja: ... }면 언어별 (없으면 영어)
  const pick = value => value && typeof value === "object" ? value[current] || value.en : value;
  const apply = language => {
    current = language;
    document.documentElement.lang = language;
    for (const { element, attribute, key } of targets) {
      if (attribute) element.setAttribute(attribute, text(key));
      else element.textContent = text(key);
    }
  };
  const choose = language => {
    try { localStorage.setItem(storageKey, language); } catch { /* 저장이 막혀 있으면 이번 방문에만 적용 */ }
    const url = new URL(location.href);
    if (url.searchParams.has("lang")) { url.searchParams.delete("lang"); history.replaceState(null, "", url); }
    apply(language);
  };
  apply(detect());
  return { text, pick, choose, get language() { return current; } };
})();
