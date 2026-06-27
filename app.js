(function () {
  "use strict";

  const STORAGE_KEY = "calendar.events.v1";

  // 状態
  let viewDate = new Date(); // 表示中の月（日付は便宜上1日扱い）
  let selectedKey = null;    // モーダルで開いている日付キー
  let events = loadEvents(); // { "2026-06-27": ["予定A", "予定B"], ... }

  // DOM
  const grid = document.getElementById("grid");
  const title = document.getElementById("title");
  const modal = document.getElementById("modal");
  const modalDate = document.getElementById("modalDate");
  const eventList = document.getElementById("eventList");
  const eventForm = document.getElementById("eventForm");
  const eventInput = document.getElementById("eventInput");

  // --- 永続化 ---
  function loadEvents() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
    } catch (e) {
      return {};
    }
  }

  function saveEvents() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(events));
  }

  // --- ユーティリティ ---
  function pad(n) { return String(n).padStart(2, "0"); }

  function dateKey(d) {
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  }

  function isSameDay(a, b) {
    return a.getFullYear() === b.getFullYear() &&
           a.getMonth() === b.getMonth() &&
           a.getDate() === b.getDate();
  }

  // --- 描画 ---
  function render() {
    const year = viewDate.getFullYear();
    const month = viewDate.getMonth();
    title.textContent = `${year}年${month + 1}月`;

    const today = new Date();
    const firstDay = new Date(year, month, 1);
    const startOffset = firstDay.getDay(); // 0=日
    const start = new Date(year, month, 1 - startOffset);

    grid.innerHTML = "";

    // 6週ぶん（42マス）で固定し、レイアウトを安定させる
    for (let i = 0; i < 42; i++) {
      const d = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i);
      const cell = document.createElement("div");
      cell.className = "cell";

      const dow = d.getDay();
      if (dow === 0) cell.classList.add("sun");
      if (dow === 6) cell.classList.add("sat");
      if (d.getMonth() !== month) cell.classList.add("other");
      if (isSameDay(d, today)) cell.classList.add("today");

      const num = document.createElement("div");
      num.className = "date-num";
      num.textContent = d.getDate();
      cell.appendChild(num);

      const key = dateKey(d);
      const dayEvents = events[key] || [];
      if (dayEvents.length) {
        const wrap = document.createElement("div");
        wrap.className = "events";
        dayEvents.slice(0, 2).forEach(function (text) {
          const chip = document.createElement("div");
          chip.className = "event-chip";
          chip.textContent = text;
          wrap.appendChild(chip);
        });
        if (dayEvents.length > 2) {
          const more = document.createElement("div");
          more.className = "event-more";
          more.textContent = `他 ${dayEvents.length - 2} 件`;
          wrap.appendChild(more);
        }
        cell.appendChild(wrap);
      }

      cell.addEventListener("click", function () { openModal(key, d); });
      grid.appendChild(cell);
    }
  }

  // --- モーダル ---
  function openModal(key, d) {
    selectedKey = key;
    const w = ["日", "月", "火", "水", "木", "金", "土"][d.getDay()];
    modalDate.textContent = `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日 (${w})`;
    renderEventList();
    modal.classList.remove("hidden");
    eventInput.value = "";
    eventInput.focus();
  }

  function closeModal() {
    modal.classList.add("hidden");
    selectedKey = null;
  }

  function renderEventList() {
    eventList.innerHTML = "";
    const dayEvents = events[selectedKey] || [];
    dayEvents.forEach(function (text, idx) {
      const li = document.createElement("li");
      li.className = "event-item";

      const span = document.createElement("span");
      span.textContent = text;
      li.appendChild(span);

      const del = document.createElement("button");
      del.className = "del-btn";
      del.textContent = "×";
      del.setAttribute("aria-label", "削除");
      del.addEventListener("click", function () { deleteEvent(idx); });
      li.appendChild(del);

      eventList.appendChild(li);
    });
  }

  function addEvent(text) {
    if (!events[selectedKey]) events[selectedKey] = [];
    events[selectedKey].push(text);
    saveEvents();
    renderEventList();
    render();
  }

  function deleteEvent(idx) {
    const dayEvents = events[selectedKey];
    if (!dayEvents) return;
    dayEvents.splice(idx, 1);
    if (dayEvents.length === 0) delete events[selectedKey];
    saveEvents();
    renderEventList();
    render();
  }

  // --- イベント登録 ---
  document.getElementById("prevBtn").addEventListener("click", function () {
    viewDate = new Date(viewDate.getFullYear(), viewDate.getMonth() - 1, 1);
    render();
  });

  document.getElementById("nextBtn").addEventListener("click", function () {
    viewDate = new Date(viewDate.getFullYear(), viewDate.getMonth() + 1, 1);
    render();
  });

  document.getElementById("todayBtn").addEventListener("click", function () {
    viewDate = new Date();
    render();
  });

  document.getElementById("closeBtn").addEventListener("click", closeModal);

  modal.addEventListener("click", function (e) {
    if (e.target === modal) closeModal();
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !modal.classList.contains("hidden")) closeModal();
  });

  eventForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const text = eventInput.value.trim();
    if (!text) return;
    addEvent(text);
    eventInput.value = "";
    eventInput.focus();
  });

  // 初期描画
  render();
})();
