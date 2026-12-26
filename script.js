var LEVELS = [
  {
    title: "Дело №1: Ночной экспресс",
    desc: "Три пассажира ехали в одном купе в момент пропажи чемодана. Восстановите их места слева направо.",
    slots: ["Место 1 (У окна)", "Место 2 (В центре)", "Место 3 (У двери)"],
    chars: [
      { id: "anna", name: "Анна", trait: "С зонтом", ico: "👩‍💼", ok: 0 },
      { id: "boris", name: "Борис", trait: "В очках", ico: "🧔", ok: 2 },
      { id: "clara", name: "Клара", trait: "С котом", ico: "👵", ok: 1 }
    ],
    clues: [
      {
        text: "Борис в очках сидел у самой двери (Место 3).",
        test: function (b) { return b[2] === "boris"; }
      },
      {
        text: "Клара с котом сидела строго между Анной и Борисом.",
        test: function (b) { return b[1] === "clara"; }
      },
      {
        text: "Анна не сидела у двери.",
        test: function (b) { return b[2] !== "anna" && b.indexOf("anna") !== -1; }
      }
    ]
  },
  {
    title: "Дело №2: Ограбление в музее",
    desc: "Камеры зафиксировали четырёх посетителей у витрин перед срабатыванием сигнализации.",
    slots: ["Витрина 1 (Слева)", "Витрина 2", "Витрина 3", "Витрина 4 (Справа)"],
    chars: [
      { id: "viktor", name: "Виктор", trait: "Куратор", ico: "🧐", ok: 1 },
      { id: "diana", name: "Диана", trait: "Художница", ico: "👩‍🎨", ok: 0 },
      { id: "egor", name: "Егор", trait: "Охранник", ico: "👮", ok: 3 },
      { id: "zhanna", name: "Жанна", trait: "Туристка", ico: "📸", ok: 2 }
    ],
    clues: [
      {
        text: "Охранник Егор стоял на крайнем правом посту (Витрина 4).",
        test: function (b) { return b[3] === "egor"; }
      },
      {
        text: "Художница Диана стояла левее куратора Виктора.",
        test: function (b) {
          var d = b.indexOf("diana");
          var v = b.indexOf("viktor");
          return d !== -1 && v !== -1 && d < v;
        }
      },
      {
        text: "Туристка Жанна стояла сразу справа от Виктора.",
        test: function (b) {
          var v = b.indexOf("viktor");
          return v !== -1 && b[v + 1] === "zhanna";
        }
      },
      {
        text: "Виктор не стоял у первой витрины.",
        test: function (b) { return b[0] !== "viktor" && b.indexOf("viktor") !== -1; }
      }
    ]
  },
  {
    title: "Дело №3: Закрытый приём",
    desc: "За столом переговоров пропала секретная папка. Определите рассадку четырёх гостей.",
    slots: ["Кресло 1", "Кресло 2", "Кресло 3", "Кресло 4"],
    chars: [
      { id: "igor", name: "Игорь", trait: "Дипломат", ico: "🤵", ok: 2 },
      { id: "kira", name: "Кира", trait: "Журналист", ico: "👩‍💻", ok: 0 },
      { id: "lev", name: "Лев", trait: "Профессор", ico: "👨‍🏫", ok: 3 },
      { id: "mira", name: "Мира", trait: "Адвокат", ico: "⚖️", ok: 1 }
    ],
    clues: [
      {
        text: "Журналист Кира заняла самое первое кресло слева (Кресло 1).",
        test: function (b) { return b[0] === "kira"; }
      },
      {
        text: "Профессор Лев сидел не рядом с Кирой и не в Кресле 3.",
        test: function (b) {
          var l = b.indexOf("lev");
          return l !== -1 && l !== 1 && l !== 2;
        }
      },
      {
        text: "Дипломат Игорь сидел между адвокатом Мирой и профессором Львом.",
        test: function (b) {
          var i = b.indexOf("igor");
          return i > 0 && b[i - 1] === "mira" && b[i + 1] === "lev";
        }
      }
    ]
  },
  {
    title: "Дело №4: Пропавшая рукопись",
    desc: "Финальное дело! Пять подозреваемых находились в библиотеке в момент исчезновения манускрипта.",
    slots: ["Стеллаж A", "Стеллаж B", "Читальный стол", "Стеллаж C", "Архив"],
    chars: [
      { id: "nina", name: "Нина", trait: "Архивариус", ico: "👓", ok: 4 },
      { id: "oleg", name: "Олег", trait: "Студент", ico: "🎒", ok: 2 },
      { id: "polina", name: "Полина", trait: "Реставратор", ico: "🖌️", ok: 0 },
      { id: "roman", name: "Роман", trait: "Коллекционер", ico: "🎩", ok: 3 },
      { id: "sofia", name: "София", trait: "Библиотекарь", ico: "📚", ok: 1 }
    ],
    clues: [
      {
        text: "Архивариус Нина работала исключительно в Архиве.",
        test: function (b) { return b[4] === "nina"; }
      },
      {
        text: "Студент Олег сидел ровно посередине — за Читальным столом.",
        test: function (b) { return b[2] === "oleg"; }
      },
      {
        text: "Реставратор Полина стояла у Стеллажа A, сразу слева от Софии.",
        test: function (b) { return b[0] === "polina" && b[1] === "sofia"; }
      },
      {
        text: "Коллекционер Роман находился между Олегом и Ниной.",
        test: function (b) { return b[3] === "roman"; }
      }
    ]
  }
];

var lvl = 0;
var score = 100;
var board = [];
var picked = null;

function byId(id) {
  return document.getElementById(id);
}

function openScreen(name) {
  byId("screen-menu").classList.add("hidden");
  byId("screen-game").classList.add("hidden");
  byId("screen-win").classList.add("hidden");
  byId("screen-" + name).classList.remove("hidden");
}

function startNew() {
  lvl = 0;
  score = 100;
  loadLevel(0);
  openScreen("game");
}

function resetCurrent() {
  loadLevel(lvl);
}

function loadLevel(i) {
  lvl = i;
  board = new Array(LEVELS[i].slots.length).fill(null);
  picked = null;
  byId("status-msg").textContent = "";
  byId("lvl-text").textContent = "Дело " + (i + 1) + " из " + LEVELS.length;
  byId("score-text").textContent = String(score);
  byId("case-title").textContent = LEVELS[i].title;
  byId("case-desc").textContent = LEVELS[i].desc;
  draw();
}

function putChar(cid, slotIdx) {
  var prev = board.indexOf(cid);
  if (prev !== -1) board[prev] = null;
  board[slotIdx] = cid;
  picked = null;
  byId("status-msg").textContent = "";
  draw();
}

function makeCard(c, inPool) {
  var d = document.createElement("div");
  d.className = "char" + (picked === c.id ? " selected" : "");
  d.draggable = true;

  var s1 = document.createElement("span");
  s1.className = "ico";
  s1.textContent = c.ico;

  var s2 = document.createElement("span");
  s2.className = "nm";
  s2.textContent = c.name;

  var s3 = document.createElement("span");
  s3.className = "tr";
  s3.textContent = c.trait;

  d.appendChild(s1);
  d.appendChild(s2);
  d.appendChild(s3);

  d.ondragstart = function (e) {
    if (e.dataTransfer) e.dataTransfer.setData("text/plain", c.id);
    picked = c.id;
  };

  if (inPool) {
    d.onclick = function (e) {
      e.stopPropagation();
      picked = picked === c.id ? null : c.id;
      draw();
    };
  }
  return d;
}

function draw() {
  var cur = LEVELS[lvl];
  byId("score-text").textContent = String(score);

  var slotsBox = byId("slots-box");
  slotsBox.innerHTML = "";
  cur.slots.forEach(function (label, idx) {
    var box = document.createElement("div");
    box.className = "slot" + (board[idx] ? " filled" : "");
    box.ondragover = function (e) { e.preventDefault(); };
    box.ondrop = function (e) {
      e.preventDefault();
      var cid = e.dataTransfer ? e.dataTransfer.getData("text/plain") : "";
      if (cid) putChar(cid, idx);
    };
    box.onclick = function () {
      if (picked) {
        putChar(picked, idx);
      } else if (board[idx]) {
        board[idx] = null;
        byId("status-msg").textContent = "";
        draw();
      }
    };

    var t = document.createElement("div");
    t.className = "slot-title";
    t.textContent = label;
    box.appendChild(t);

    if (board[idx]) {
      var ch = cur.chars.find(function (x) { return x.id === board[idx]; });
      box.appendChild(makeCard(ch, false));
    } else {
      var ph = document.createElement("div");
      ph.className = "empty-txt";
      ph.textContent = "Пустое место";
      box.appendChild(ph);
    }
    slotsBox.appendChild(box);
  });

  var poolBox = byId("pool-box");
  poolBox.innerHTML = "";
  cur.chars.forEach(function (ch) {
    if (board.indexOf(ch.id) === -1) {
      poolBox.appendChild(makeCard(ch, true));
    }
  });

  var cluesBox = byId("clues-box");
  cluesBox.innerHTML = "";
  var hasAny = board.some(function (x) { return x !== null; });

  cur.clues.forEach(function (cl) {
    var li = document.createElement("li");
    li.className = "clue";
    var mark = "⬜ ";
    if (hasAny) {
      if (cl.test(board)) {
        li.classList.add("ok");
        mark = "✅ ";
      } else if (board.indexOf(null) === -1) {
        li.classList.add("bad");
        mark = "❌ ";
      }
    }
    li.textContent = mark + cl.text;
    cluesBox.appendChild(li);
  });

  byId("btn-check").disabled = board.indexOf(null) !== -1;
}

function useHint() {
  var cur = LEVELS[lvl];
  var wrong = cur.chars.find(function (c) { return board[c.ok] !== c.id; });
  if (!wrong) return;
  score = Math.max(0, score - 30);
  putChar(wrong.id, wrong.ok);
  var msgEl = byId("status-msg");
  msgEl.style.color = "#2d6a4f";
  msgEl.textContent = "Подсказка: " + wrong.name + " на своём месте!";
}

function checkSolution() {
  var cur = LEVELS[lvl];
  var win = cur.chars.every(function (c) { return board[c.ok] === c.id; });
  if (win) {
    score += 100;
    if (lvl + 1 < LEVELS.length) {
      loadLevel(lvl + 1);
    } else {
      byId("final-score").textContent = String(score);
      openScreen("win");
    }
  } else {
    score = Math.max(0, score - 20);
    byId("score-text").textContent = String(score);
    var msgEl = byId("status-msg");
    msgEl.style.color = "#9e2a2b";
    msgEl.textContent = "Есть ошибки! Проверьте красные улики в блокноте (-20 очков).";
  }
}
