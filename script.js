(() => {
  "use strict";

  // ---------- Data ----------

  const GENRES = [
    { id: "gaming", name: "ゲーム", emoji: "🎮",
      topics: ["人気新作ゲーム", "レトロゲーム", "対戦ゲーム", "謎解きゲーム", "ホラーゲーム", "スマホゲーム", "ゲーム実況テクニック"] },
    { id: "cooking", name: "料理・グルメ", emoji: "🍳",
      topics: ["時短レシピ", "コンビニ食材アレンジ", "激辛料理", "お弁当作り", "スイーツ作り", "地方の名物料理", "節約献立"] },
    { id: "tech", name: "ガジェット・テック", emoji: "📱",
      topics: ["最新スマホ", "ワイヤレスイヤホン", "AIツール", "格安ガジェット", "デスク周りの神アイテム", "プログラミング学習", "スマートホーム機器"] },
    { id: "vlog", name: "Vlog・日常", emoji: "🎥",
      topics: ["一人暮らしの日常", "朝のルーティン", "週末の過ごし方", "引っ越し準備", "ミニマリスト生活", "在宅ワークの一日", "貯金生活"] },
    { id: "education", name: "教育・学び", emoji: "📚",
      topics: ["英語学習法", "資格試験対策", "読書術", "歴史雑学", "科学実験", "記憶術", "独学のコツ"] },
    { id: "fitness", name: "筋トレ・フィットネス", emoji: "💪",
      topics: ["自宅トレーニング", "ダイエット法", "ストレッチ", "ランニング", "プロテインの選び方", "筋トレ初心者メニュー", "姿勢改善"] },
    { id: "travel", name: "旅行", emoji: "✈️",
      topics: ["国内の穴場スポット", "格安海外旅行", "一人旅", "絶景ドライブ", "ローカルグルメ巡り", "キャンプ地", "弾丸旅行"] },
    { id: "comedy", name: "コメディ・エンタメ", emoji: "🎭",
      topics: ["あるあるネタ", "モノマネ", "ドッキリ企画", "大喜利", "コント", "都市伝説", "友達との対決企画"] },
    { id: "diy", name: "DIY・ハンドメイド", emoji: "🔨",
      topics: ["100均リメイク", "家具作り", "収納アイデア", "廃材アート", "部屋の模様替え", "手作りアクセサリー", "壊れた物の修理"] },
    { id: "beauty", name: "美容・コスメ", emoji: "💄",
      topics: ["プチプラコスメ", "スキンケア習慣", "簡単ヘアアレンジ", "メイク時短術", "季節ごとのメイク", "美容家電", "香水の選び方"] },
    { id: "finance", name: "お金・副業", emoji: "💰",
      topics: ["家計管理", "副業アイデア", "投資の基礎", "節約術", "フリマアプリ活用", "ポイ活", "在宅で稼ぐ方法"] },
    { id: "music", name: "音楽", emoji: "🎵",
      topics: ["弾き語りカバー", "作曲テクニック", "楽器の練習法", "プレイリスト紹介", "路上ライブ", "DTM入門", "懐かしの名曲"] },
    { id: "pets", name: "ペット・動物", emoji: "🐾",
      topics: ["愛犬のしつけ", "猫のお世話グッズ", "ペットとの遊び方", "珍しい生き物紹介", "ペット飯レシピ", "動物の豆知識", "保護動物の話"] },
    { id: "asmr", name: "ASMR", emoji: "🎧",
      topics: ["咀嚼音", "タッピング音", "自然音", "囁き声トーク", "スライム音", "紙の音", "水の音"] },
    { id: "experiment", name: "検証・実験", emoji: "🧪",
      topics: ["都市伝説の検証", "商品の耐久テスト", "科学実験", "裏技の検証", "格安 vs 高級 比較", "限界チャレンジ", "ネットの噂検証"] },
    { id: "anime", name: "漫画・アニメ解説", emoji: "📺",
      topics: ["人気アニメの考察", "伏線回収まとめ", "名シーン集", "キャラクター解説", "原作との違い", "隠れた名作紹介", "最新話の予想"] },
  ];

  const TEMPLATES = [
    "{topic}を{time}続けてみた結果",
    "初心者が{topic}に挑戦してみた",
    "{topic}のプロが教える、意外と知らない裏技{number}選",
    "{number}円だけで{topic}をやってみたら想像以上だった",
    "{topic} vs {topic2}、本気で徹底比較してみた",
    "やりがちな{topic}の失敗{number}選と対策",
    "{topic}を極めたら人生が変わった話",
    "誰も教えてくれない{topic}の裏側",
    "{topic}初心者が絶対に知っておくべきこと{number}選",
    "プロ目線で{topic}を本気でランキング付けしてみた",
    "{topic}を24時間やり続けたらどうなるか検証",
    "知らないと損する{topic}の真実{number}選",
    "{topic}が苦手な人あるある",
    "{topic}を全く知らない人に本気で教えてみた",
    "もし{topic}が◯◯だったら?というifストーリー",
    "{topic}にありがちな勘違い{number}選",
    "{topic}を{time}本気でやってみたリアルな結果",
    "コスパ最強の{topic}を調べ尽くしてみた",
    "{topic}のガチ初心者と経験者を比較してみた",
    "今だから話せる{topic}の裏話",
    "{topic}をやめてみたら起きた変化",
    "{topic}を科学的っぽく検証してみた",
    "海外の{topic}事情がすごすぎた件",
    "{topic}を{time}我慢したらどうなるか",
    "{topic}のよくある質問に本気で答えてみた",
    "{number}人に{topic}について聞いてみた",
    "{topic}あるあるを全力で再現してみた",
    "{topic2}しか使わずに{topic}をやってみた",
  ];

  const NUMBERS = [3, 5, 7, 10];
  const TIMES = ["1週間", "3日間", "30日間", "3ヶ月", "1年"];

  const TIPS = [
    "冒頭15秒で結果や結論を見せて離脱を防ごう",
    "サムネイルはビフォーアフターを対比させると効果的",
    "コメント欄で視聴者に予想を聞いてみよう",
    "シリーズ化しやすい企画なので次回予告を入れよう",
    "実体験ベースで語ると信頼感が増す",
    "数字を入れたタイトルはクリック率が上がりやすい",
    "冒頭で『結局どうなるか』を軽くネタバレすると視聴維持率が上がる",
    "検証系はビフォーの数値を最初に見せると説得力が出る",
    "台本より箇条書きメモで話すと自然なトーンになる",
    "サムネに驚きの表情や色のコントラストを使うとCTRが上がる",
    "最後に関連動画への導線を入れて回遊させよう",
    "視聴者参加型にするとコメントが増えやすい",
    "字幕やテロップを付けると無音視聴でも伝わる",
    "エピソード形式にすると次回への期待感が生まれる",
  ];

  // ---------- Seeded RNG ----------

  function hashString(str) {
    let h = 1779033703 ^ str.length;
    for (let i = 0; i < str.length; i++) {
      h = Math.imul(h ^ str.charCodeAt(i), 3432918353);
      h = (h << 13) | (h >>> 19);
    }
    return () => {
      h = Math.imul(h ^ (h >>> 16), 2246822507);
      h = Math.imul(h ^ (h >>> 13), 3266489909);
      h ^= h >>> 16;
      return h >>> 0;
    };
  }

  function mulberry32(seed) {
    let a = seed;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function rngFromString(str) {
    const seedFn = hashString(str);
    return mulberry32(seedFn());
  }

  function pick(rng, arr) {
    return arr[Math.floor(rng() * arr.length)];
  }

  function pickTwoDistinct(rng, arr) {
    if (arr.length < 2) return [arr[0], arr[0]];
    const a = pick(rng, arr);
    let b = pick(rng, arr);
    let guard = 0;
    while (b === a && guard++ < 20) b = pick(rng, arr);
    return [a, b];
  }

  // ---------- Idea generation ----------

  function genreById(id) {
    return GENRES.find((g) => g.id === id);
  }

  function generateIdea(rng, genreFilter) {
    const genre = genreFilter && genreFilter !== "all"
      ? genreById(genreFilter)
      : pick(rng, GENRES);

    const [topic, topic2] = pickTwoDistinct(rng, genre.topics);
    const template = pick(rng, TEMPLATES);
    const number = pick(rng, NUMBERS);
    const time = pick(rng, TIMES);

    const title = template
      .replaceAll("{topic2}", topic2)
      .replaceAll("{topic}", topic)
      .replaceAll("{number}", String(number))
      .replaceAll("{time}", time);

    const angle = pick(rng, TIPS);
    const hashtags = `#${genre.name} #${topic.replace(/[・\s]/g, "")} #YouTube企画`;

    return {
      id: `${Date.now()}-${Math.floor(rng() * 1e9)}`,
      genreId: genre.id,
      genreName: genre.name,
      genreEmoji: genre.emoji,
      title,
      angle,
      hashtags,
    };
  }

  // ---------- Storage ----------

  const HISTORY_KEY = "ytIdeaApp_history";
  const FAVORITES_KEY = "ytIdeaApp_favorites";

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }
  function saveJSON(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }

  function todayStr() {
    const d = new Date();
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    const dd = String(d.getDate()).padStart(2, "0");
    return `${yyyy}-${mm}-${dd}`;
  }

  // History is keyed by "date::genreFilter" so switching the genre filter
  // shows a deterministic (but different) daily idea, while still being
  // stable if the user switches back and forth on the same day.
  function dayKey() {
    return `${todayStr()}::${currentGenreFilter}`;
  }

  // ---------- App state ----------

  let history = loadJSON(HISTORY_KEY, {});
  let favorites = loadJSON(FAVORITES_KEY, []);
  let currentGenreFilter = "all";

  // ---------- Rendering ----------

  const todayCardEl = document.getElementById("today-card");
  const extraCardsEl = document.getElementById("extra-cards");
  const todayDateEl = document.getElementById("today-date");
  const genreSelect = document.getElementById("genre-select");
  const toastEl = document.getElementById("toast");

  function isFavorite(idea) {
    return favorites.some((f) => f.title === idea.title);
  }

  function toggleFavorite(idea) {
    if (isFavorite(idea)) {
      favorites = favorites.filter((f) => f.title !== idea.title);
      showToast("お気に入りから削除しました");
    } else {
      favorites.push({ ...idea, savedAt: todayStr() });
      showToast("お気に入りに追加しました");
    }
    saveJSON(FAVORITES_KEY, favorites);
    renderAll();
  }

  function copyIdea(idea) {
    const text = `${idea.title}\n${idea.hashtags}`;
    navigator.clipboard?.writeText(text).then(
      () => showToast("コピーしました"),
      () => showToast("コピーに失敗しました")
    );
  }

  function cardHTML(idea) {
    const fav = isFavorite(idea);
    return `
      <div class="card" data-id="${idea.id}">
        <span class="card-tag">${idea.genreEmoji} ${idea.genreName}</span>
        <p class="card-title">${escapeHTML(idea.title)}</p>
        <p class="card-angle">💡 ${escapeHTML(idea.angle)}</p>
        <p class="card-hashtags">${escapeHTML(idea.hashtags)}</p>
        <div class="card-actions">
          <button class="icon-btn fav-btn ${fav ? "active" : ""}" data-title="${encodeURIComponent(idea.title)}">${fav ? "★ 保存済み" : "☆ お気に入り"}</button>
          <button class="icon-btn copy-btn" data-title="${encodeURIComponent(idea.title)}">📋 コピー</button>
        </div>
      </div>`;
  }

  function escapeHTML(str) {
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  }

  function ensureToday() {
    const key = dayKey();
    if (!history[key] || !history[key].daily) {
      const rng = rngFromString(key);
      history[key] = history[key] || { daily: null, extra: [] };
      history[key].daily = generateIdea(rng, currentGenreFilter);
      saveJSON(HISTORY_KEY, history);
    }
  }

  function renderToday() {
    todayDateEl.textContent = `(${todayStr()})`;
    const idea = history[dayKey()]?.daily;
    todayCardEl.innerHTML = idea ? cardHTML(idea) : "";
  }

  function renderExtra() {
    const extras = history[dayKey()]?.extra || [];
    extraCardsEl.innerHTML = extras.length
      ? extras.slice().reverse().map(cardHTML).join("")
      : `<p class="empty-note">「別のネタを見る」を押すと、ここに追加のアイデアが並びます。</p>`;
  }

  function attachCardHandlers(container) {
    container.querySelectorAll(".fav-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const title = decodeURIComponent(btn.dataset.title);
        const idea = findIdeaByTitle(title);
        if (idea) toggleFavorite(idea);
      });
    });
    container.querySelectorAll(".copy-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const title = decodeURIComponent(btn.dataset.title);
        const idea = findIdeaByTitle(title);
        if (idea) copyIdea(idea);
      });
    });
  }

  function findIdeaByTitle(title) {
    const day = history[dayKey()];
    if (!day) return null;
    if (day.daily?.title === title) return day.daily;
    return day.extra?.find((e) => e.title === title) || null;
  }

  function renderAll() {
    renderToday();
    renderExtra();
    attachCardHandlers(todayCardEl);
    attachCardHandlers(extraCardsEl);
    renderHistoryPanel();
  }

  function renderHistoryPanel() {
    const favList = document.getElementById("favorites-list");
    favList.innerHTML = favorites.length
      ? favorites.slice().reverse().map((f) => `
          <div class="history-item">
            <div class="h-date">${f.genreEmoji} ${f.genreName} ・ ${f.savedAt}</div>
            <div class="h-title">${escapeHTML(f.title)}</div>
          </div>`).join("")
      : `<p class="empty-note">まだお気に入りがありません。</p>`;

    const daysList = document.getElementById("days-list");
    const byDate = {};
    for (const [key, day] of Object.entries(history)) {
      const date = key.split("::")[0];
      byDate[date] = byDate[date] || [];
      byDate[date].push(...[day.daily, ...(day.extra || [])].filter(Boolean));
    }
    const dates = Object.keys(byDate).sort((a, b) => b.localeCompare(a));
    daysList.innerHTML = dates.length
      ? dates.map((d) => `
            <div class="history-item">
              <div class="h-date">${d}</div>
              ${byDate[d].map((i) => `<div class="h-title">${i.genreEmoji} ${escapeHTML(i.title)}</div>`).join("")}
            </div>`).join("")
      : `<p class="empty-note">履歴はまだありません。</p>`;
  }

  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.add("hidden"), 1800);
  }

  // ---------- Event wiring ----------

  function populateGenreSelect() {
    for (const g of GENRES) {
      const opt = document.createElement("option");
      opt.value = g.id;
      opt.textContent = `${g.emoji} ${g.name}`;
      genreSelect.appendChild(opt);
    }
  }

  genreSelect.addEventListener("change", () => {
    currentGenreFilter = genreSelect.value;
    ensureToday();
    renderAll();
  });

  document.getElementById("shuffle-btn").addEventListener("click", () => {
    const key = dayKey();
    const rng = mulberry32((Math.random() * 4294967296) | 0);
    const idea = generateIdea(rng, currentGenreFilter);
    history[key] = history[key] || { daily: null, extra: [] };
    history[key].extra = history[key].extra || [];
    history[key].extra.push(idea);
    saveJSON(HISTORY_KEY, history);
    renderAll();
  });

  const historyPanel = document.getElementById("history-panel");
  document.getElementById("history-toggle").addEventListener("click", () => {
    historyPanel.classList.remove("hidden");
  });
  document.getElementById("history-close").addEventListener("click", () => {
    historyPanel.classList.add("hidden");
  });

  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const tab = btn.dataset.tab;
      document.getElementById("favorites-list").classList.toggle("hidden", tab !== "favorites");
      document.getElementById("days-list").classList.toggle("hidden", tab !== "days");
    });
  });

  document.getElementById("clear-data").addEventListener("click", () => {
    if (!confirm("保存されたすべてのデータ(履歴・お気に入り)を削除します。よろしいですか?")) return;
    localStorage.removeItem(HISTORY_KEY);
    localStorage.removeItem(FAVORITES_KEY);
    history = {};
    favorites = [];
    ensureToday();
    renderAll();
    showToast("データを削除しました");
  });

  // ---------- Init ----------

  populateGenreSelect();
  ensureToday();
  renderAll();
})();
