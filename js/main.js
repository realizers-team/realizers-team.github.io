"use strict";
{
  const { text, pick } = I18N;
  const byId = id => document.getElementById(id);
  const make = (tag, props = {}, ...children) => {
    const element = Object.assign(document.createElement(tag), props);
    element.append(...children);
    return element;
  };

  // ── 내용이 있을 때만 보이는 구역
  for (const element of document.querySelectorAll("[data-needs]")) {
    element.hidden = SITE[element.dataset.needs].length === 0;
  }
  if (SITE.steamUrl) {
    for (const link of document.querySelectorAll(".steam-link")) {
      link.href = SITE.steamUrl;
      link.hidden = false;
    }
  }

  // ── 모바일 메뉴
  const menuButton = byId("menu-button");
  const nav = byId("nav");
  const setMenu = open => {
    nav.classList.toggle("open", open);
    menuButton.setAttribute("aria-expanded", String(open));
  };
  menuButton.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
  nav.addEventListener("click", event => { if (event.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && nav.classList.contains("open")) { setMenu(false); menuButton.focus(); }
  });

  // ── 층 고르기
  const floorTabs = SITE.floors.map((floor, index) => {
    const tab = make("button", { type: "button", id: `floor-tab-${floor.n}` },
      make("b", { textContent: floor.n }), make("span"));
    tab.setAttribute("role", "tab");
    tab.setAttribute("aria-controls", "floor-view");
    tab.addEventListener("click", () => showFloor(index));
    return tab;
  });
  let currentFloor = 0;
  const showFloor = index => {
    currentFloor = index;
    const floor = SITE.floors[index];
    floorTabs.forEach((tab, i) => {
      tab.setAttribute("aria-selected", String(i === index));
      tab.tabIndex = i === index ? 0 : -1;
    });
    byId("floor-image").src = floor.src;
    byId("floor-image").alt = text("floorAlt", { n: floor.n, name: pick(floor.name) });
    byId("floor-name").textContent = pick(floor.name);
    byId("floor-goal").textContent = pick(floor.goal);
    byId("floor-view").setAttribute("aria-labelledby", floorTabs[index].id);
  };
  byId("floor-list").append(...floorTabs);
  byId("floor-list").addEventListener("keydown", event => {
    // 넓은 화면에서는 1층이 맨 아래에 있으므로 위쪽 키 = 위층
    const step = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const count = floorTabs.length;
    const next = (floorTabs.indexOf(document.activeElement) + step + count) % count;
    showFloor(next);
    floorTabs[next].focus();
  });

  // ── 스크린샷 갤러리
  const viewer = byId("viewer");
  let current = 0;
  const showShot = index => {
    const count = SITE.screenshots.length;
    current = (index + count) % count;
    byId("viewer-image").src = SITE.screenshots[current].src;
    byId("viewer-image").alt = pick(SITE.screenshots[current].alt);
    byId("viewer-count").textContent = `${current + 1} / ${count}`;
  };
  byId("shot-grid").append(...SITE.screenshots.map((shot, index) => {
    const button = make("button", { type: "button" },
      make("img", { loading: "lazy", width: 1600, height: 900, src: shot.src }));
    button.addEventListener("click", () => { showShot(index); viewer.showModal(); });
    return button;
  }));
  byId("viewer-prev").addEventListener("click", () => showShot(current - 1));
  byId("viewer-next").addEventListener("click", () => showShot(current + 1));
  byId("viewer-close").addEventListener("click", () => viewer.close());
  viewer.addEventListener("click", event => { if (event.target === viewer) viewer.close(); });
  viewer.addEventListener("keydown", event => {
    if (event.key === "ArrowLeft") showShot(current - 1);
    if (event.key === "ArrowRight") showShot(current + 1);
  });

  // ── 영상 (유튜브는 누르기 전까지 아무것도 재생·추적하지 않음)
  const showVideos = () => byId("video-grid").replaceChildren(...SITE.videos.map(video => {
    const title = pick(video.title);
    let frame;
    if (video.youtube) {
      frame = make("button", { type: "button", className: "video-frame" },
        make("img", { loading: "lazy", alt: "", src: video.poster || `https://i.ytimg.com/vi/${video.youtube}/hqdefault.jpg` }),
        make("span", { className: "play", textContent: text("play") }));
      frame.setAttribute("aria-label", `${text("play")}: ${title}`);
      frame.addEventListener("click", () => {
        const player = make("iframe", {
          src: `https://www.youtube-nocookie.com/embed/${video.youtube}?autoplay=1`,
          title, allow: "autoplay; encrypted-media; picture-in-picture; fullscreen",
          referrerPolicy: "strict-origin-when-cross-origin"
        });
        frame.replaceWith(make("div", { className: "video-frame" }, player));
      });
    } else {
      frame = make("div", { className: "video-frame" },
        make("video", { controls: true, preload: "none", playsInline: true, src: video.file, poster: video.poster || "" }));
    }
    return make("figure", {}, frame, make("figcaption", { textContent: title }));
  }));

  // ── 소식
  const showNews = () => byId("news-grid").replaceChildren(...SITE.news.map(item => {
    const article = make("article");
    if (item.image) article.append(make("img", { loading: "lazy", alt: "", src: item.image }));
    article.append(make("time", { dateTime: item.date, textContent:
      new Date(`${item.date}T00:00:00`).toLocaleDateString(I18N.language === "en" ? "en-US" : I18N.language, { year: "numeric", month: "long", day: "numeric" }) }));
    article.append(make("h3", {}, item.url ? make("a", { href: item.url, textContent: pick(item.title) }) : pick(item.title)));
    article.append(make("p", { textContent: pick(item.text) }));
    return article;
  }));

  // ── 메일 주소 복사
  byId("copy-mail").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText("realizersteam.cs@gmail.com");
      byId("copy-status").textContent = text("copied");
    } catch {
      byId("copy-status").textContent = text("copyFailed");
    }
  });

  // ── 언어 (고정 문구는 js/i18n.js가 바꾸고, 여기서는 content.js로 만든 부분을 다시 그림)
  const languageButton = byId("language-button");
  const languageOptions = byId("language-panel").querySelectorAll("[data-language]");
  const shotImages = byId("shot-grid").querySelectorAll("img");
  const showLanguage = () => {
    floorTabs.forEach((tab, index) => { tab.querySelector("span").textContent = pick(SITE.floors[index].name); });
    showFloor(currentFloor);
    shotImages.forEach((image, index) => { image.alt = pick(SITE.screenshots[index].alt); });
    showVideos();
    showNews();
    byId("copy-status").textContent = "";
    for (const option of languageOptions) {
      const isCurrent = option.dataset.language === I18N.language;
      if (isCurrent) { option.setAttribute("aria-current", "true"); byId("language-name").textContent = option.textContent; }
      else option.removeAttribute("aria-current");
    }
    languageButton.setAttribute("aria-label", `${text("chooseLanguage")}: ${byId("language-name").textContent}`);
  };
  const setLanguagePanel = open => {
    byId("language-panel").hidden = !open;
    languageButton.setAttribute("aria-expanded", String(open));
    if (open) setMenu(false);
  };
  languageButton.addEventListener("click", () => setLanguagePanel(byId("language-panel").hidden));
  menuButton.addEventListener("click", () => setLanguagePanel(false));
  for (const option of languageOptions) {
    option.addEventListener("click", () => {
      I18N.choose(option.dataset.language);
      showLanguage();
      setLanguagePanel(false);
      languageButton.focus();
    });
  }
  document.addEventListener("click", event => { if (!byId("language").contains(event.target)) setLanguagePanel(false); });
  byId("language").addEventListener("focusout", event => { if (event.relatedTarget && !byId("language").contains(event.relatedTarget)) setLanguagePanel(false); });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !byId("language-panel").hidden) { setLanguagePanel(false); languageButton.focus(); }
  });
  showLanguage();
}
