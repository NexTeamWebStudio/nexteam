const $ = (s) => document.querySelector(s),
  cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)),
  ez = (x) => x * x * (3 - 2 * x),
  esc = (s) => String(s).replace(/[&<>"']/g, (c) => "&#" + c.charCodeAt(0) + ";");
// ===== Translations: [az, en, ru] =====
const T = {
  n1: ["Xidmətlər", "Services", "Услуги"],
  n2: ["Haqqımızda", "About us", "О нас"],
  n3: ["Sifariş", "Order", "Заказ"],
  n4: ["Əlaqə", "Contact", "Контакты"],
  h1: [
    "Növbəti nəsil rəqəmsal həllər",
    "Next-generation digital solutions",
    "Цифровые решения нового поколения",
  ],
  hp: [
    "Veb dizayn, loqo və proqramlaşdırma. İdeyanı peşəkar nəticəyə çeviririk.",
    "Web design, logos and programming. We turn ideas into professional results.",
    "Веб-дизайн, логотипы и программирование. Превращаем идеи в результат.",
  ],
  sc: ["Aşağı sürüşdür ↓", "Scroll down ↓", "Листайте вниз ↓"],
  c0: ["İdeyanı ekrana gətiririk", "We bring your idea to the screen", "Переносим идею на экран"],
  c1: [
    "Kod yazılır, dizayn canlanır",
    "Code is written, design comes alive",
    "Пишем код, дизайн оживает",
  ],
  c2: ["Ekranın içinə daxil oluruq", "Stepping inside the screen", "Входим внутрь экрана"],
  svT: ["Xidmətlərimiz", "Our services", "Наши услуги"],
  svH: [
    "Ətraflı məlumat üçün xidmətin üstünə bas",
    "Tap a service for details",
    "Нажмите на услугу, чтобы узнать больше",
  ],
  abP: [
    "NexTeam — istedadlı tələbələrdən və gənc mütəxəssislərdən ibarət komandadır. Hər layihəni sürətlə, keyfiyyətlə və büdcənizə uyğun hazırlayırıq.",
    "NexTeam is a team of talented students and young specialists. We deliver every project fast, with quality and within your budget.",
    "NexTeam — команда талантливых студентов и молодых специалистов. Мы делаем проекты быстро, качественно и в рамках вашего бюджета.",
  ],
  a1: ["Onlayn dəstək", "Online support", "Онлайн-поддержка"],
  a2: ["Fərdi yanaşma", "Custom approach", "Индивидуальный подход"],
  a3: ["Dil dəstəyi", "Languages", "Языка"],
  orT: ["Onlayn sifariş", "Online order", "Онлайн-заказ"],
  orP: [
    "Xidmət(lər)i seç, sonra istəklərini yaz.",
    "Pick service(s), then describe what you need.",
    "Выберите услугу, затем опишите, что вам нужно.",
  ],
  go: ["Davam et", "Continue", "Продолжить"],
  ml: ["E-poçt", "E-mail", "Эл. почта"],
  ph: ["Telefon", "Phone", "Телефон"],
  bk: ["← Geri", "← Back", "← Назад"],
  wk: ["Nümunə işlərimiz", "Our work", "Наши работы"],
  hw: ["Bu xidmət necə görülür?", "How does this service work?", "Как выполняется услуга?"],
  ord: ["Bu xidməti sifariş et", "Order this service", "Заказать услугу"],
  st: [
    ["Tələbləri dəqiqləşdiririk", "We clarify the requirements", "Уточняем требования"],
    ["Prototip və dizayn", "Prototype and design", "Прототип и дизайн"],
    ["Hazırlama və test", "Build and testing", "Разработка и тестирование"],
    ["Təhvil və dəstək", "Delivery and support", "Сдача и поддержка"],
  ],
  yw: ["İstəkləriniz", "Your request", "Ваш запрос"],
  nm: ["Adınız", "Your name", "Ваше имя"],
  pn: ["Əlaqə nömrəniz (+994...)", "Your phone (+994...)", "Ваш номер (+994...)"],
  wi: [
    "Necə bir şey istəyirsiniz? Ətraflı yazın...",
    "What do you need? Describe in detail...",
    "Что вам нужно? Опишите подробно...",
  ],
  cf: ["Sifarişi təsdiqlə", "Confirm order", "Подтвердить заказ"],
  cn: ["Ləğv", "Cancel", "Отмена"],
  e1: [
    "Bütün xanaları düzgün doldurun.",
    "Please fill in all fields correctly.",
    "Заполните все поля правильно.",
  ],
  pt: ["Promo kod", "Promo code", "Промокод"],
  pp: [
    "Əməkdaşımızın verdiyi 8 rəqəmli kodu yazın.",
    "Enter the 8-digit code from our team member.",
    "Введите 8-значный код сотрудника.",
  ],
  e2: ["Promo kod yanlışdır.", "Invalid promo code.", "Неверный промокод."],
  ok: ["✅ Sifariş qəbul olundu!", "✅ Order received!", "✅ Заказ принят!"],
  okp: [
    "Tezliklə sizinlə əlaqə saxlayacağıq.",
    "We will contact you soon.",
    "Мы скоро свяжемся с вами.",
  ],
  cl: ["Bağla", "Close", "Закрыть"],
  ef: [
    "Göndərmək alınmadı, sonra yenidən yoxlayın.",
    "Could not send, please try again later.",
    "Не удалось отправить, попробуйте позже.",
  ],
};
// ===== Services: [icon, name, short text, long text] =====
const S = [
  [
    "🌐",
    ["Veb dizayn", "Web design", "Веб-дизайн"],
    [
      "Müasir, animasiyalı və responsiv saytlar",
      "Modern, animated, responsive websites",
      "Современные анимированные адаптивные сайты",
    ],
    [
      "Biznesiniz üçün sıfırdan sayt hazırlayırıq: dizayn, animasiyalar, telefon və kompüter uyğunluğu. Landing, korporativ sayt və onlayn kataloq edirik.",
      "We build your website from scratch: design, animations and full mobile support. Landing pages, company sites and online catalogs.",
      "Создаём сайт с нуля: дизайн, анимации, адаптация под телефон и ПК. Лендинги, корпоративные сайты и онлайн-каталоги.",
    ],
  ],
  [
    "🎨",
    ["Loqo və qrafik dizayn", "Logo and graphic design", "Логотип и графический дизайн"],
    [
      "Brendinizin vizual kimliyi",
      "Your brand's visual identity",
      "Визуальный стиль вашего бренда",
    ],
    [
      "Loqo, rəng palitrası, vizitka və sosial şəbəkə üçün dizaynlar hazırlayırıq ki, brendiniz tanınsın.",
      "We design logos, color palettes, business cards and social media visuals so your brand stands out.",
      "Делаем логотипы, цветовые палитры, визитки и дизайн для соцсетей, чтобы ваш бренд запомнили.",
    ],
  ],
  [
    "💻",
    ["Proqramlaşdırma", "Programming", "Программирование"],
    [
      "Front-end, Django və full-stack",
      "Front-end, Django and full-stack",
      "Front-end, Django и full-stack",
    ],
    [
      "Sifariş sistemləri, admin panellər, verilənlər bazası ilə işləyən tam funksional veb tətbiqlər yazırıq.",
      "We build fully functional web apps: order systems, admin panels and database-driven features.",
      "Пишем полнофункциональные веб-приложения: системы заказов, админ-панели и работу с базами данных.",
    ],
  ],
  [
    "🌍",
    ["Tərcümə", "Translation", "Перевод"],
    [
      "Azərbaycan · İngilis · Rus",
      "Azerbaijani · English · Russian",
      "Азербайджанский · Английский · Русский",
    ],
    [
      "Mətn, sənəd və sayt tərcümələri. Mənanı və üslubu qoruyaraq dəqiq tərcümə edirik.",
      "Text, document and website translation that keeps the meaning and tone accurate.",
      "Переводим тексты, документы и сайты, сохраняя смысл и стиль.",
    ],
  ],
  [
    "📊",
    ["Ofis işləri", "Office work", "Офисные задачи"],
    ["Word, Excel, PowerPoint", "Word, Excel, PowerPoint", "Word, Excel, PowerPoint"],
    [
      "Sənəd, cədvəl və təqdimatların hazırlanması, formatlanması və təmiz görünüşə salınması.",
      "Preparing and formatting documents, spreadsheets and presentations with a clean look.",
      "Подготовка и оформление документов, таблиц и презентаций.",
    ],
  ],
  [
    "🗄️",
    ["SQL və data", "SQL and data", "SQL и данные"],
    ["Verilənlər bazası və hesabatlar", "Databases and reports", "Базы данных и отчёты"],
    [
      "Verilənlər bazası qurur, SQL sorğuları yazır və datanı sizə lazım olan hesabata çeviririk.",
      "We set up databases, write SQL queries and turn raw data into useful reports.",
      "Создаём базы данных, пишем SQL-запросы и превращаем данные в нужные отчёты.",
    ],
  ],
];
let L = +(localStorage.getItem("nt_l") || 0) || 0;
const t = (k) => T[k][L];
// data layer
let DB = null;
const C = ["promos", "orders", "works"],
  cache = {},
  subs = {};
const LS = {
  g: (k) => {
    try {
      return JSON.parse(localStorage.getItem(k)) || {};
    } catch (e) {
      return {};
    }
  },
  s: (k, v) => {
    try {
      localStorage.setItem(k, JSON.stringify(v));
    } catch (e) {}
  },
};
C.forEach((c) => {
  cache[c] = LS.g(c);
  subs[c] = [];
});
const emit = (c) => subs[c].forEach((f) => f(cache[c])),
  sub = (c, f) => {
    subs[c].push(f);
    f(cache[c]);
  };
const put = async (c, id, d) => {
    if (DB) return DB.collection(c).doc(id).set(d);
    cache[c][id] = d;
    LS.s(c, cache[c]);
    emit(c);
  },
  del = async (c, id) => {
    if (DB) return DB.collection(c).doc(id).delete();
    delete cache[c][id];
    LS.s(c, cache[c]);
    emit(c);
  };
// language
function applyLang() {
  document.documentElement.lang = ["az", "en", "ru"][L];
  document.querySelectorAll("[data-k]").forEach((e) => (e.textContent = t(e.dataset.k)));
  document.querySelectorAll("#lg b").forEach((b) => b.classList.toggle("on", +b.dataset.l === L));
  $("#svc").innerHTML = S.map(
    (s, i) =>
      `<a class="card rv z" style="--d:${i * 0.08}s" href="#service-${i}"><div class="i">${s[0]}</div><b>${s[1][L]}</b><p>${s[2][L]}</p></a>`,
  ).join("");
  $("#cat").innerHTML = S.map(
    (s, i) =>
      `<div class="card rv z${sel.has(i) ? " on" : ""}" style="--d:${i * 0.08}s" data-i="${i}"><div class="i">${s[0]}</div><b>${s[1][L]}</b><p>${s[2][L]}</p></div>`,
  ).join("");
  $("#go").textContent = `${t("go")} (${sel.size})`;
  ci = -1;
  $("#mqi").innerHTML = [...S, ...S, ...S, ...S]
    .map((s) => `<span>${s[0]} ${s[1][L]}</span>`)
    .join("");
  watch();
  if (curS >= 0) renderSP(curS);
}
let sel = new Set(),
  sv = {},
  curS = -1;
$("#lg").onclick = (e) => {
  if (e.target.dataset.l != null) {
    L = +e.target.dataset.l;
    try {
      localStorage.setItem("nt_l", L);
    } catch (x) {}
    applyLang();
    frame();
  }
};
// reveal + progress
const io = new IntersectionObserver(
    (e) =>
      e.forEach((x) => {
        if (x.isIntersecting) {
          const el = x.target;
          el.classList.add("in");
          io.unobserve(el);
          setTimeout(() => el.style.setProperty("--d", "0s"), 1500);
          if (el.dataset.n) cnt(el);
        }
      }),
    { threshold: 0.15 },
  ),
  watch = () =>
    document.querySelectorAll(".rv:not(.in),[data-n]:not(.dn)").forEach((e) => io.observe(e));
function cnt(el) {
  el.classList.add("dn");
  const n = +el.dataset.n,
    s = el.dataset.s || "",
    t0 = performance.now();
  (function f(now) {
    const k = cl((now - t0) / 1400);
    el.textContent = Math.round(n * ez(k)) + s;
    k < 1 && requestAnimationFrame(f);
  })(t0);
}
// scroll scene
const CH = [
  ["🌐", -34, -22],
  ["🎨", 32, -26],
  ["💻", -38, 16],
  ["🌍", 36, 18],
  ["📊", -12, -34],
  ["🗄️", 14, 32],
];
$("#chips").innerHTML = CH.map((c) => `<div class="chip"><span>${c[0]}</span></div>`).join("");
$("#cd").innerHTML = [70, 45, 85, 60, 38, 75, 52]
  .map(
    (w, i) =>
      `<div class="ln" style="--w:${w};background:${["#8b5cf6", "#5b2fd0", "#b79cff"][i % 3]}"></div>`,
  )
  .join("");
let ci = -1,
  cs = false;
function frame() {
  const sc = $("#scene");
  if (!sc.offsetHeight) return;
  const r = sc.getBoundingClientRect(),
    p = cl(-r.top / (sc.offsetHeight - innerHeight));
  const w = Math.min(560, innerWidth * 0.84);
  $("#lap").style.setProperty("--w", w + "px");
  $("#lid").style.transform = `rotateX(${88 * (1 - ez(cl(p / 0.22)))}deg)`;
  const z = Math.max(innerWidth / (w * 0.92), innerHeight / (w * 0.6 * 0.88)) * 1.1,
    tt = ez(cl((p - 0.3) / 0.5));
  $("#lap").style.transform = `scale(${Math.pow(z, tt)})`;
  const sr = $(".scr").style;
  sr.setProperty("--k", cl((p - 0.12) / 0.4));
  sr.setProperty("--k2", cl((p - 0.38) / 0.2));
  sr.setProperty("--k3", cl((p - 0.55) / 0.15));
  $("#glow").style.opacity = ez(cl((p - 0.74) / 0.18));
  $("#stage").style.background =
    `color-mix(in srgb,#0a0910 ${ez(cl((p - 0.1) / 0.6)) * 100}%,#1d1245)`;
  $("#ttl").style.opacity = 1 - cl(p / 0.15);
  $("#ttl").style.transform = `translateY(${-p * 220}px)`;
  $("#hint").style.opacity = 1 - cl(p / 0.05);
  const i = p < 0.28 ? 0 : p < 0.55 ? 1 : 2,
    show = p > 0.04 && p < 0.86,
    c = $("#cap");
  if (i !== ci || show !== cs) {
    ci = i;
    cs = show;
    c.innerHTML = show
      ? `<div class="cp"><small>0${i + 1} / 03</small><b>${t("c" + i)}</b><div class="dt">${[0, 1, 2].map((k) => `<i${k <= i ? ' class="on"' : ""}></i>`).join("")}</div></div>`
      : "";
  }
  const e = ez(cl((p - 0.2) / 0.5));
  document.querySelectorAll(".chip").forEach((c, k) => {
    const [, x, y] = CH[k];
    c.style.transform = `translate(calc(-50% + ${x * (1 + 4 * e)}vw),calc(-50% + ${y * (1 + 4 * e)}vh)) scale(${1 + 3 * e})`;
    c.style.opacity = p < 0.05 ? 1 : 1 - cl((p - 0.4) / 0.25);
  });
}
addEventListener(
  "scroll",
  () => {
    const h = document.documentElement.scrollHeight - innerHeight;
    $("#bar").style.width = (scrollY / h) * 100 + "%";
    $("#au1").style.transform = `translateY(${scrollY * 0.2}px)`;
    $("#au2").style.transform = `translateY(${-scrollY * 0.12}px)`;
    frame();
  },
  { passive: true },
);
addEventListener("resize", frame);
let tmr;
const V = [
  () => `<div class="w0"><b></b><u></u><i></i><i></i><i></i></div>`,
  () =>
    `<div><svg viewBox="0 0 200 130" width="260"><circle class="dr" pathLength="1" cx="100" cy="65" r="55" stroke="url(#wg)"/><path class="dr dr2" pathLength="1" d="M55 70c10-32 20-32 28 0s18 32 28 0 14-24 22-6" stroke="url(#wg)"/></svg><div class="sw"><i style="background:#c4b0ff"></i><i style="background:#8b5cf6"></i><i style="background:#4c2a9c"></i><i style="background:#150a2e;border:1px solid #a78bfa"></i></div></div>`,
  () => `<pre id="tp"></pre>`,
  () =>
    `<div class="tr"><span><small>AZ</small>Salam</span><span><small>EN</small>Hello</span><span><small>RU</small>Привет</span></div>`,
  () =>
    `<div class="of"><s style="--h:55%"></s><s style="--h:85%"></s><s style="--h:40%"></s><s style="--h:100%"></s><s style="--h:70%"></s></div>`,
  () =>
    `<div class="sq"><code>SELECT * FROM orders;</code><div>#1042 · Web design · ✓</div><div>#1043 · Logo · ✓</div><div>#1044 · Django app · ✓</div><div>#1045 · Translation · ✓</div></div>`,
];
function startTp() {
  const x =
      "from django.db import models\n\nclass Order(models.Model):\n    name = models.CharField(100)\n    phone = models.CharField(20)\n    wish = models.TextField()\n\n# NexTeam ✔ deployed",
    el = $("#tp");
  let n = 0;
  tmr = setInterval(() => {
    n = (n + 1) % (x.length + 40);
    el.textContent = x.slice(0, n);
  }, 45);
}
// service page
function renderSP(i) {
  clearInterval(tmr);
  curS = i;
  const s = S[i],
    ws = Object.values(cache.works)
      .filter((x) => x.svc === i)
      .sort((a, b) => b.ts - a.ts);
  $("#spc").innerHTML =
    `<div style="font-size:3rem;margin-top:24px">${s[0]}</div><h2 class="g" style="margin-top:8px">${s[1][L]}</h2><p style="color:var(--mut);font-size:1.1rem">${s[2][L]}</p><div class="vis">${V[i]()}</div>
${ws.length ? `<h3 style="margin:34px 0 14px">${t("wk")}</h3><div class="grid">${ws.map((w) => `<div class="card wk">${String(w.img).startsWith("data:image/") ? `<img src="${esc(w.img)}" alt="">` : ""}<b>${esc(w.title)}</b></div>`).join("")}</div>` : ""}
<h3 style="margin:34px 0 10px">${t("hw")}</h3><p style="color:var(--mut);max-width:700px;line-height:1.7">${s[3][L]}</p><div class="steps" style="margin-top:14px">${T.st.map((x, k) => `<div><b>${k + 1}</b>${x[L]}</div>`).join("")}</div>
<button class="btn" id="so" style="margin-top:20px">${t("ord")}</button>`;
  $("#so").onclick = () => {
    sel = new Set([i]);
    location.hash = "#sifaris";
    applyLang();
  };
  if (i === 2) startTp();
}
sub("works", () => {
  if (curS >= 0) renderSP(curS);
  $("#wl").innerHTML =
    Object.entries(cache.works)
      .sort((a, b) => b[1].ts - a[1].ts)
      .map(
        ([id, w]) =>
          `<tr><td>${esc(S[w.svc]?.[1][0] || "")}</td><td>${esc(w.title)}</td><td><a href="#" data-w="${esc(id)}" style="color:#d6336c">sil</a></td></tr>`,
      )
      .join("") || "<tr><td>Hələ iş yoxdur</td></tr>";
});
// order flow
$("#cat").onclick = (e) => {
  const c = e.target.closest(".card");
  if (!c) return;
  const i = +c.dataset.i;
  sel.has(i) ? sel.delete(i) : sel.add(i);
  c.classList.toggle("on");
  $("#go").textContent = `${t("go")} (${sel.size})`;
  $("#go").disabled = !sel.size;
};
const open = (h) => {
    $("#bx").innerHTML = h;
    $("#md").classList.add("on");
  },
  close = () => $("#md").classList.remove("on");
$("#go").onclick = () =>
  open(
    `<h3>${t("yw")}</h3><p style="color:var(--mut);margin:6px 0">${[...sel].map((i) => S[i][1][L]).join(", ")}</p><input id="nm" placeholder="${t("nm")}"><input id="ph" placeholder="${t("pn")}" inputmode="tel"><textarea id="wi" rows="4" placeholder="${t("wi")}"></textarea><div class="err" id="e1"></div><button class="btn" id="n1">${t("cf")}</button> <button class="btn o" id="xc">${t("cn")}</button>`,
  );
document.addEventListener("click", (e) => {
  const d = e.target.id;
  if (d === "xc" || d === "xx") close();
  if (d === "n1") {
    sv = { n: $("#nm").value.trim(), p: $("#ph").value.trim(), w: $("#wi").value.trim() };
    if (!sv.n || sv.p.replace(/\D/g, "").length < 7 || !sv.w)
      return ($("#e1").textContent = t("e1"));
    open(
      `<h3>${t("pt")}</h3><p style="color:var(--mut);margin:6px 0">${t("pp")}</p><input id="pk" maxlength="8" inputmode="numeric" placeholder="12345678"><div class="err" id="e2"></div><button class="btn" id="n2">${t("cf")}</button>`,
    );
    $("#pk").onkeydown = (k) => k.key === "Enter" && $("#n2").click();
  }
  if (d === "n2") {
    const k = $("#pk").value.trim(),
      w = cache.promos[k];
    if (!/^\d{8}$/.test(k) || !w) return ($("#e2").textContent = t("e2"));
    put("orders", "o" + Date.now(), {
      ts: Date.now(),
      name: sv.n,
      phone: sv.p,
      wish: sv.w,
      items: [...sel].map((i) => S[i][1][0]).join(", "),
      code: k,
      worker: w.name || "",
    })
      .then(() => {
        open(
          `<h3>${t("ok")}</h3><p style="color:var(--mut);margin:10px 0">${t("okp")}</p><button class="btn" id="xx">${t("cl")}</button>`,
        );
        sel.clear();
        applyLang();
        $("#go").disabled = true;
      })
      .catch(() => ($("#e2").textContent = t("ef")));
  }
});
$("#md").onclick = (e) => e.target.id === "md" && close();
// admin
$("#ws").innerHTML = S.map((s, i) => `<option value="${i}">${s[1][0]}</option>`).join("");
$("#pa").onclick = () => {
  const c = $("#pc").value.trim(),
    n = $("#pn").value.trim();
  if (!/^\d{8}$/.test(c)) return ($("#pe").textContent = "Kod düz 8 rəqəm olmalıdır.");
  $("#pe").textContent = "";
  put("promos", c, { name: n, code: c })
    .then(() => {
      $("#pc").value = $("#pn").value = "";
    })
    .catch(() => ($("#pe").textContent = "Yazmaq üçün admin kimi daxil ol."));
};
sub("promos", (p) => {
  $("#pl").innerHTML =
    Object.values(p)
      .map(
        (x) =>
          `<tr><td>${esc(x.name || "-")}</td><td>${esc(x.code)}</td><td><a href="#" data-d="${esc(x.code)}" style="color:#d6336c">sil</a></td></tr>`,
      )
      .join("") || "<tr><td>Hələ kod yoxdur</td></tr>";
});
$("#pl").onclick = (e) => {
  if (e.target.dataset.d) {
    e.preventDefault();
    del("promos", e.target.dataset.d);
  }
};
$("#wl").onclick = (e) => {
  if (e.target.dataset.w) {
    e.preventDefault();
    del("works", e.target.dataset.w);
  }
};
const shrink = (f) =>
  new Promise((ok, no) => {
    const r = new FileReader();
    r.onload = () => {
      const m = new Image();
      m.onload = () => {
        const s = Math.min(1, 700 / Math.max(m.width, m.height)),
          c = document.createElement("canvas");
        c.width = m.width * s;
        c.height = m.height * s;
        c.getContext("2d").drawImage(m, 0, 0, c.width, c.height);
        ok(c.toDataURL("image/jpeg", 0.72));
      };
      m.onerror = no;
      m.src = r.result;
    };
    r.readAsDataURL(f);
  });
$("#wa").onclick = async () => {
  const f = $("#wf").files[0],
    ti = $("#wt").value.trim();
  if (!f || !ti) return ($("#we").textContent = "Şəkil seç və işin adını yaz.");
  $("#we").textContent = "";
  try {
    await put("works", "w" + Date.now(), {
      svc: +$("#ws").value,
      title: ti,
      img: await shrink(f),
      ts: Date.now(),
    });
    $("#wt").value = "";
    $("#wf").value = "";
  } catch (e) {
    $("#we").textContent = "Paylaşmaq alınmadı (admin kimi daxil ol).";
  }
};
let first = true,
  seen = new Set();
sub("orders", (o) => {
  const a = Object.entries(o).sort((x, y) => y[1].ts - x[1].ts);
  $("#ol").innerHTML =
    a
      .map(
        ([, x]) =>
          `<tr><td>${new Date(x.ts).toLocaleString("az")}</td><td><b>${esc(x.name)}</b><br><a href="tel:${esc(x.phone)}" style="color:var(--m)">${esc(x.phone)}</a></td><td>${esc(x.items)}<br><i style="color:var(--mut)">${esc(x.wish)}</i></td><td>${esc(x.worker)}<br>${esc(x.code)}</td></tr>`,
      )
      .join("") || "<tr><td>Hələ sifariş yoxdur</td></tr>";
  a.forEach(([id, x]) => {
    if (!seen.has(id)) {
      seen.add(id);
      if (!first && window.CAN) notify(x);
    }
  });
  first = false;
});
function notify(x) {
  const e = $("#toast");
  e.textContent = `🔔 Yeni sifariş: ${x.name} · ${x.phone}`;
  e.classList.add("on");
  setTimeout(() => e.classList.remove("on"), 7000);
  try {
    const c = new AudioContext(),
      s = c.createOscillator();
    s.connect(c.destination);
    s.frequency.value = 880;
    s.start();
    s.stop(c.currentTime + 0.25);
  } catch (e) {}
  try {
    Notification.permission === "granted" &&
      new Notification("NexTeam: yeni sifariş", { body: x.name + " · " + x.phone });
  } catch (e) {}
}
document.addEventListener("pointermove", (e) => {
  const c = e.target.closest && e.target.closest(".card");
  if (!c) return;
  const r = c.getBoundingClientRect(),
    x = (e.clientX - r.left) / r.width,
    y = (e.clientY - r.top) / r.height;
  c.style.setProperty("--mx", x * 100 + "%");
  c.style.setProperty("--my", y * 100 + "%");
  c.style.setProperty("--rx", (0.5 - y) * 8 + "deg");
  c.style.setProperty("--ry", (x - 0.5) * 8 + "deg");
});
document.addEventListener("pointerout", (e) => {
  const c = e.target.closest && e.target.closest(".card");
  if (c) {
    c.style.setProperty("--rx", "0deg");
    c.style.setProperty("--ry", "0deg");
  }
});
// router
let view = "";
function route() {
  const h = location.hash,
    m = h.match(/^#service-(\d)$/),
    v = h === "#nt-panel-7k2q" ? "a" : m ? "s" : "w";
  $("#site").style.display = v === "w" ? "" : "none";
  $("#sp").style.display = v === "s" ? "" : "none";
  $("#admin").style.display = v === "a" ? "" : "none";
  $("#adm").style.display = window.CAN ? "" : "none";
  $("#deny").textContent = window.CAN ? "" : "Giriş yoxdur.";
  if (m) renderSP(+m[1]);
  else curS = -1;
  if (v !== view) {
    if (v === "s" || view === "s") {
      const c = $("#cur");
      c.classList.remove("go");
      void c.offsetWidth;
      c.classList.add("go");
    }
    if (v !== "s") clearInterval(tmr);
    view = v;
    if (v === "w" && h && h !== "#top") setTimeout(() => $(h)?.scrollIntoView(), 30);
    else scrollTo(0, 0);
    if (v === "a" && window.CAN)
      try {
        Notification.requestPermission();
      } catch (e) {}
  }
  watch();
  frame();
}
addEventListener("hashchange", route);
applyLang();
route();
(async () => {
  try {
    const u = window.claude && (await claude.use("user"));
    DB = window.claude && (await claude.use("db"));
    if (DB)
      C.forEach((c) =>
        DB.collection(c).onSnapshot(
          (sn) => {
            const n = {};
            sn.docs.forEach((d) => (n[d.id] = d.data()));
            cache[c] = n;
            emit(c);
          },
          () => {},
        ),
      );
    window.CAN = u ? await u.canEdit() : !DB;
  } catch (e) {
    window.CAN = !DB;
  }
  route();
})();