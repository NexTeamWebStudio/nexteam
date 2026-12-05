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
  pn: ["Əlaqə nömrəniz", "Your phone", "Ваш номер"],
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
    "Əməkdaşımızın verdiyi kodu yazın (məcburi deyil).",
    "Enter the code from our team member (optional).",
    "Введите код сотрудника (необязательно).",
  ],
  e2: ["Promo kod yanlışdır.", "Invalid promo code.", "Неверный промокод."],
  ok: ["✅ Sifariş qəbul olundu!", "✅ Order received!", "✅ Заказ принят!"],
  okp: [
    "Tezliklə sizinlə əlaqə saxlayacağıq.",
    "We will contact you soon.",
    "Мы скоро свяжемся с вами.",
  ],
  cl: ["Bağla", "Close", "Закрыть"],
  lg: ["Giriş", "Log in", "Войти"],
  accTrack: ["Sifarişimi izlə", "Track my order", "Отследить заказ"],
  accOrders: ["Sifarişlərim", "My orders", "Мои заказы"],
  accProfile: ["Şəxsi məlumatlarım", "My profile", "Мой профиль"],
  accSettings: ["Ayarlar", "Settings", "Настройки"],
  accLogout: ["Çıxış et", "Log out", "Выйти"],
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

// ===== All World Countries (Name AZ, Name EN, Dial Code, Max Digits) =====
const COUNTRIES = [
  { az: "Azərbaycan", en: "Azerbaijan", dial: "+994", max: 9 },
  { az: "Türkiyə", en: "Turkey", dial: "+90", max: 10 },
  { az: "ABŞ / Amerika", en: "United States / USA", dial: "+1", max: 10 },
  { az: "Kanada", en: "Canada", dial: "+1", max: 10 },
  { az: "Rusiya", en: "Russia", dial: "+7", max: 10 },
  { az: "Qazaxıstan", en: "Kazakhstan", dial: "+7", max: 10 },
  { az: "Böyük Britaniya", en: "United Kingdom / UK", dial: "+44", max: 10 },
  { az: "Almaniya", en: "Germany", dial: "+49", max: 11 },
  { az: "Fransa", en: "France", dial: "+33", max: 9 },
  { az: "İtaliya", en: "Italy", dial: "+39", max: 10 },
  { az: "İspaniya", en: "Spain", dial: "+34", max: 9 },
  { az: "Ukrayna", en: "Ukraine", dial: "+380", max: 9 },
  { az: "Gürcüstan", en: "Georgia", dial: "+995", max: 9 },
  { az: "BƏƏ / Dubay", en: "United Arab Emirates / UAE", dial: "+971", max: 9 },
  { az: "Səudiyyə Ərəbistanı", en: "Saudi Arabia", dial: "+966", max: 9 },
  { az: "Qətər", en: "Qatar", dial: "+974", max: 8 },
  { az: "Küveyt", en: "Kuwait", dial: "+965", max: 8 },
  { az: "İsrail", en: "Israel", dial: "+972", max: 9 },
  { az: "İran", en: "Iran", dial: "+98", max: 10 },
  { az: "Özbəkistan", en: "Uzbekistan", dial: "+998", max: 9 },
  { az: "Türkmənistan", en: "Turkmenistan", dial: "+993", max: 8 },
  { az: "Qırğızıstan", en: "Kyrgyzstan", dial: "+996", max: 9 },
  { az: "Tacikistan", en: "Tajikistan", dial: "+992", max: 9 },
  { az: "Belarus", en: "Belarus", dial: "+375", max: 9 },
  { az: "Polşa", en: "Poland", dial: "+48", max: 9 },
  { az: "Niderland", en: "Netherlands", dial: "+31", max: 9 },
  { az: "Belçika", en: "Belgium", dial: "+32", max: 9 },
  { az: "İsveçrə", en: "Switzerland", dial: "+41", max: 9 },
  { az: "Avstriya", en: "Austria", dial: "+43", max: 10 },
  { az: "İsveç", en: "Sweden", dial: "+46", max: 9 },
  { az: "Norveç", en: "Norway", dial: "+47", max: 8 },
  { az: "Danimarka", en: "Denmark", dial: "+45", max: 8 },
  { az: "Finlandiya", en: "Finland", dial: "+358", max: 9 },
  { az: "Portuqaliya", en: "Portugal", dial: "+351", max: 9 },
  { az: "Yunanıstan", en: "Greece", dial: "+30", max: 10 },
  { az: "Çexiya", en: "Czech Republic", dial: "+420", max: 9 },
  { az: "Macarıstan", en: "Hungary", dial: "+36", max: 9 },
  { az: "Rumıniya", en: "Romania", dial: "+40", max: 9 },
  { az: "Bolqarıstan", en: "Bulgaria", dial: "+359", max: 9 },
  { az: "Xorvatiya", en: "Croatia", dial: "+385", max: 9 },
  { az: "Serbiya", en: "Serbia", dial: "+381", max: 9 },
  { az: "Slovakiya", en: "Slovakia", dial: "+421", max: 9 },
  { az: "Sloveniya", en: "Slovenia", dial: "+386", max: 8 },
  { az: "İrlandiya", en: "Ireland", dial: "+353", max: 9 },
  { az: "Litva", en: "Lithuania", dial: "+370", max: 8 },
  { az: "Latviya", en: "Latvia", dial: "+371", max: 8 },
  { az: "Estoniya", en: "Estonia", dial: "+372", max: 8 },
  { az: "Moldova", en: "Moldova", dial: "+373", max: 8 },
  { az: "Albaniya", en: "Albania", dial: "+355", max: 9 },
  { az: "Şimali Makedoniya", en: "North Macedonia", dial: "+389", max: 8 },
  { az: "Bosniya və Herseqovina", en: "Bosnia and Herzegovina", dial: "+387", max: 8 },
  { az: "Monteneqro", en: "Montenegro", dial: "+382", max: 8 },
  { az: "İslandiya", en: "Iceland", dial: "+354", max: 7 },
  { az: "Lüksemburq", en: "Luxembourg", dial: "+352", max: 9 },
  { az: "Malta", en: "Malta", dial: "+356", max: 8 },
  { az: "Kipr", en: "Cyprus", dial: "+357", max: 8 },
  { az: "Çin", en: "China", dial: "+86", max: 11 },
  { az: "Yaponiya", en: "Japan", dial: "+81", max: 10 },
  { az: "Cənubi Koreya", en: "South Korea", dial: "+82", max: 10 },
  { az: "Hindistan", en: "India", dial: "+91", max: 10 },
  { az: "Pakistan", en: "Pakistan", dial: "+92", max: 10 },
  { az: "Banqladeş", en: "Bangladesh", dial: "+880", max: 10 },
  { az: "İndoneziya", en: "Indonesia", dial: "+62", max: 10 },
  { az: "Malayziya", en: "Malaysia", dial: "+60", max: 9 },
  { az: "Sinqapur", en: "Singapore", dial: "+65", max: 8 },
  { az: "Tayland", en: "Thailand", dial: "+66", max: 9 },
  { az: "Vyetnam", en: "Vietnam", dial: "+84", max: 9 },
  { az: "Filippin", en: "Philippines", dial: "+63", max: 10 },
  { az: "Avstraliya", en: "Australia", dial: "+61", max: 9 },
  { az: "Yeni Zelandiya", en: "New Zealand", dial: "+64", max: 9 },
  { az: "Misir", en: "Egypt", dial: "+20", max: 10 },
  { az: "Mərakeş", en: "Morocco", dial: "+212", max: 9 },
  { az: "Əlcəzair", en: "Algeria", dial: "+213", max: 9 },
  { az: "Tunis", en: "Tunisia", dial: "+216", max: 8 },
  { az: "Liviya", en: "Libya", dial: "+218", max: 9 },
  { az: "İordaniya", en: "Jordan", dial: "+962", max: 9 },
  { az: "Livan", en: "Lebanon", dial: "+961", max: 8 },
  { az: "İraq", en: "Iraq", dial: "+964", max: 10 },
  { az: "Bəhreyn", en: "Bahrain", dial: "+973", max: 8 },
  { az: "Oman", en: "Oman", dial: "+968", max: 8 },
  { az: "Cənubi Afrika", en: "South Africa", dial: "+27", max: 9 },
  { az: "Nigeriya", en: "Nigeria", dial: "+234", max: 10 },
  { az: "Keniya", en: "Kenya", dial: "+254", max: 9 },
  { az: "Qana", en: "Ghana", dial: "+233", max: 9 },
  { az: "Efiopiya", en: "Ethiopia", dial: "+251", max: 9 },
  { az: "Tanzaniya", en: "Tanzania", dial: "+255", max: 9 },
  { az: "Braziliya", en: "Brazil", dial: "+55", max: 11 },
  { az: "Argentina", en: "Argentina", dial: "+54", max: 10 },
  { az: "Meksika", en: "Mexico", dial: "+52", max: 10 },
  { az: "Kolumbiya", en: "Colombia", dial: "+57", max: 10 },
  { az: "Çili", en: "Chile", dial: "+56", max: 9 },
  { az: "Peru", en: "Peru", dial: "+51", max: 9 },
  { az: "Venesuela", en: "Venezuela", dial: "+58", max: 10 },
  { az: "Ekvador", en: "Ecuador", dial: "+593", max: 9 },
  { az: "Uruqvay", en: "Uruguay", dial: "+598", max: 8 },
  { az: "Paraqvay", en: "Paraguay", dial: "+595", max: 9 },
  { az: "Boliviya", en: "Bolivia", dial: "+591", max: 8 },
  { az: "Kosta Rika", en: "Costa Rica", dial: "+506", max: 8 },
  { az: "Panama", en: "Panama", dial: "+507", max: 8 },
  { az: "Dominikan Respublikası", en: "Dominican Republic", dial: "+1", max: 10 },
  { az: "Yamayka", en: "Jamaica", dial: "+1", max: 7 },
  { az: "Kuba", en: "Cuba", dial: "+53", max: 8 },
  { az: "Şri-Lanka", en: "Sri Lanka", dial: "+94", max: 9 },
  { az: "Nepal", en: "Nepal", dial: "+977", max: 10 },
  { az: "Əfqanıstan", en: "Afghanistan", dial: "+93", max: 9 },
  { az: "Monqolustan", en: "Mongolia", dial: "+976", max: 8 },
  { az: "Kamboca", en: "Cambodia", dial: "+855", max: 9 },
  { az: "Laos", en: "Laos", dial: "+856", max: 9 },
  { az: "Myanma", en: "Myanmar", dial: "+95", max: 9 },
  { az: "Bruney", en: "Brunei", dial: "+673", max: 7 },
  { az: "Makao", en: "Macau", dial: "+853", max: 8 },
  { az: "Honkonq", en: "Hong Kong", dial: "+852", max: 8 },
  { az: "Tayvan", en: "Taiwan", dial: "+886", max: 9 },
];

function formatPhoneDigits(digits) {
  if (!digits) return "";
  if (digits.length <= 2) return `(${digits}`;
  if (digits.length <= 5) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 7) return `(${digits.slice(0, 2)}) ${digits.slice(2, 5)}-${digits.slice(5)}`;
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 5)}-${digits.slice(5, 7)}-${digits.slice(7)}`;
}

// ===== Language & extra UI languages =====
const EXTRA_LANGS = {
  az: "Azərbaycan dili",
  en: "English",
  ru: "Русский",
  tr: "Türkçe",
  de: "Deutsch",
  fr: "Français",
};

function getSiteLangCode() {
  return localStorage.getItem("nt_lang_code") || ["az", "en", "ru"][L] || "az";
}

let L = +(localStorage.getItem("nt_l") || 0) || 0;
const t = (k) => T[k][L];

// ===== Google Sheets Webhook =====
const SHEET_WEBHOOK_URL = "";

async function sendOrderToSheet(orderData) {
  if (!SHEET_WEBHOOK_URL) return;
  try {
    await fetch(SHEET_WEBHOOK_URL, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(orderData),
    });
  } catch (e) {}
}

// ===== Data layer =====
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

// ===== Language =====
function applyLang() {
  const code = getSiteLangCode();
  document.documentElement.lang = code;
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
  updateAccountNavUI();
}

let sel = new Set(),
  sv = {},
  curS = -1;

function setLanguageByIndex(idx, codeOverride) {
  L = idx;
  const code = codeOverride || ["az", "en", "ru"][idx] || "az";
  try {
    localStorage.setItem("nt_l", String(L));
    localStorage.setItem("nt_lang_code", code);
  } catch (x) {}
  applyLang();
  frame();
}

$("#lg").onclick = (e) => {
  if (e.target.dataset.l != null) {
    const idx = +e.target.dataset.l;
    setLanguageByIndex(idx, ["az", "en", "ru"][idx]);
  }
};

// ===== Reveal + progress =====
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

// ===== Scroll scene =====
const CH = [
  ["🌐", -41, -28],
  ["🎨", 41, -28],
  ["💻", -42, 18],
  ["🌍", 42, 18],
  ["📊", -24, -36],
  ["🗄️", 24, 34],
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

// ===== Service page =====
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

// ===== Users Store & Active Session =====
const USERS_KEY = "nt_users_db";
const SESSION_KEY = "nt_session_user";

function getUsersMap() {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY)) || {};
  } catch (e) {
    return {};
  }
}
function saveUsersMap(map) {
  try {
    localStorage.setItem(USERS_KEY, JSON.stringify(map));
  } catch (e) {}
}
function getSessionUsername() {
  try {
    return localStorage.getItem(SESSION_KEY) || "";
  } catch (e) {
    return "";
  }
}
function setSessionUsername(username) {
  try {
    if (username) localStorage.setItem(SESSION_KEY, username);
    else localStorage.removeItem(SESSION_KEY);
  } catch (e) {}
}
function getCurrentUser() {
  const uname = getSessionUsername().toLowerCase();
  if (!uname) return null;
  const users = getUsersMap();
  return users[uname] || null;
}

function updateAccountNavUI() {
  const user = getCurrentUser();
  const lbl = $("#accNavLabel");
  if (lbl) {
    lbl.textContent = user ? `@${user.username}` : t("lg");
  }

  const dd = $("#accDropdown");
  if (dd) {
    const mapAct = {
      track: t("accTrack"),
      orders: t("accOrders"),
      profile: t("accProfile"),
      settings: t("accSettings"),
      logout: t("accLogout"),
    };
    dd.querySelectorAll("button[data-acc-act]").forEach((btn) => {
      const act = btn.dataset.accAct;
      if (mapAct[act]) btn.textContent = mapAct[act];
    });
  }

  if (!user) $("#accDropdown")?.classList.remove("open");
}

// ===== Live Country Search + Phone Mask Helper =====
function renderCountryPickerHTML(prefix, defaultCountryIdx = 0) {
  const c = COUNTRIES[defaultCountryIdx] || COUNTRIES[0];
  return `
    <div class="country-picker" data-cp-prefix="${prefix}">
      <input id="${prefix}-csearch" placeholder="Ölkə adı və ya kod yaz (məs: A, Tür, +994, USA)..." autocomplete="off" />
      <div class="country-results" id="${prefix}-clist"></div>
      <div class="row" style="margin-top:6px">
        <select id="${prefix}-dial" style="max-width:210px"></select>
        <input id="${prefix}-phone" placeholder="Nömrə" inputmode="numeric" />
      </div>
    </div>
  `;
}

function initCountryPicker(prefix, initialCountryIndex = 0, initialDigits = "") {
  const searchEl = $(`#${prefix}-csearch`);
  const listEl = $(`#${prefix}-clist`);
  const selectEl = $(`#${prefix}-dial`);
  const phoneEl = $(`#${prefix}-phone`);
  if (!searchEl || !listEl || !selectEl || !phoneEl) return;

  selectEl.innerHTML = COUNTRIES.map(
    (c, idx) => `<option value="${idx}">${c.dial} (${c.az})</option>`,
  ).join("");

  let currentIdx = COUNTRIES[initialCountryIndex] ? initialCountryIndex : 0;
  selectEl.value = String(currentIdx);

  const applyPhoneMask = () => {
    const c = COUNTRIES[currentIdx] || COUNTRIES[0];
    const digits = phoneEl.value.replace(/\D/g, "").slice(0, c.max);
    phoneEl.value = formatPhoneDigits(digits);
  };

  const renderFilteredCountries = (query) => {
    const q = query.trim().toLowerCase();
    const matches = COUNTRIES
      .map((c, idx) => ({ c, idx }))
      .filter(({ c }) => {
        if (!q) return true;
        return (
          c.az.toLowerCase().includes(q) ||
          c.en.toLowerCase().includes(q) ||
          c.dial.toLowerCase().includes(q)
        );
      })
      .slice(0, 25);

    if (!matches.length) {
      listEl.innerHTML = `<div class="country-item" style="color:var(--mut)">Uyğun ölkə tapılmadı</div>`;
    } else {
      listEl.innerHTML = matches
        .map(
          ({ c, idx }) =>
            `<div class="country-item" data-cidx="${idx}"><div>${esc(c.az)} <small style="color:var(--mut)">(${esc(c.en)})</small></div><span>${esc(c.dial)}</span></div>`,
        )
        .join("");
    }
    listEl.classList.add("open");
  };

  searchEl.onfocus = () => renderFilteredCountries(searchEl.value);
  searchEl.oninput = () => renderFilteredCountries(searchEl.value);

  listEl.onclick = (e) => {
    const item = e.target.closest(".country-item[data-cidx]");
    if (!item) return;
    currentIdx = +item.dataset.cidx;
    selectEl.value = String(currentIdx);
    const chosen = COUNTRIES[currentIdx];
    searchEl.value = `${chosen.az} (${chosen.dial})`;
    listEl.classList.remove("open");
    applyPhoneMask();
    phoneEl.focus();
  };

  selectEl.onchange = () => {
    currentIdx = +selectEl.value;
    const chosen = COUNTRIES[currentIdx];
    searchEl.value = `${chosen.az} (${chosen.dial})`;
    applyPhoneMask();
  };

  phoneEl.oninput = applyPhoneMask;

  if (initialDigits) {
    phoneEl.value = initialDigits;
  }
  applyPhoneMask();
}

function readPhoneField(prefix) {
  const selectEl = $(`#${prefix}-dial`);
  const phoneEl = $(`#${prefix}-phone`);
  const idx = +(selectEl?.value || 0);
  const c = COUNTRIES[idx] || COUNTRIES[0];
  const digits = (phoneEl?.value || "").replace(/\D/g, "");
  return {
    countryIndex: idx,
    dial: c.dial,
    digits,
    formattedNumber: phoneEl?.value || "",
    fullPhone: `${c.dial} ${phoneEl?.value || ""}`.trim(),
    isValid: digits.length >= 7 && digits.length <= c.max,
    maxDigits: c.max,
  };
}

// ===== Modal Helpers =====
const open = (h) => {
    $("#bx").innerHTML = h;
    $("#md").classList.add("on");
  },
  close = () => $("#md").classList.remove("on");

function openAuthModal(defaultTab = "login", noticeText = "") {
  open(`
    <div class="auth-tabs">
      <button type="button" class="auth-tab ${defaultTab === "login" ? "on" : ""}" id="tab-login">Giriş</button>
      <button type="button" class="auth-tab ${defaultTab === "register" ? "on" : ""}" id="tab-reg">Qeydiyyat</button>
    </div>
    ${noticeText ? `<p class="err" style="margin-bottom:8px">${esc(noticeText)}</p>` : ""}
    <div id="auth-panel-body"></div>
    <button type="button" class="btn o" id="xx" style="margin-top:10px;padding:8px 18px">Bağla</button>
  `);
  renderAuthTab(defaultTab);
}

function renderAuthTab(tab) {
  const wrap = $("#auth-panel-body");
  if (!wrap) return;
  $("#tab-login")?.classList.toggle("on", tab === "login");
  $("#tab-reg")?.classList.toggle("on", tab === "register");

  if (tab === "login") {
    wrap.innerHTML = `
      <input id="login-id" placeholder="Username və ya E-poçt" />
      <input id="login-pass" type="password" placeholder="Şifrə" />
      <button type="button" class="link-btn" id="open-forgot">Şifrəni unudum / Bərpa et</button>
      <div class="err" id="auth-err"></div>
      <button type="button" class="btn" id="do-login" style="width:100%;margin-top:6px">Daxil ol</button>
    `;
  } else {
    wrap.innerHTML = `
      <input id="reg-name" placeholder="Ad və soyad" />
      <input id="reg-user" placeholder="Username (məs: murad_nt)" />
      <input id="reg-email" type="email" placeholder="E-poçt ünvanı" />
      ${renderCountryPickerHTML("reg", 0)}
      <input id="reg-pass" type="password" placeholder="Şifrə (ən az 4 simvol)" />
      <div class="err" id="auth-err"></div>
      <button type="button" class="btn" id="do-reg" style="width:100%;margin-top:6px">Hesab yarat</button>
    `;
    initCountryPicker("reg", 0, "");
  }
}

function openForgotPasswordModal() {
  open(`
    <h3>Şifrə bərpası</h3>
    <p style="color:var(--mut);font-size:0.9rem;margin:6px 0 10px">Username və ya E-poçt daxil edib yeni şifrə təyin edin.</p>
    <input id="fp-id" placeholder="Username və ya E-poçt" />
    <input id="fp-newpass" type="password" placeholder="Yeni şifrə (ən az 4 simvol)" />
    <div class="err" id="fp-err"></div>
    <div class="ok-msg" id="fp-ok"></div>
    <div class="row" style="margin-top:10px">
      <button type="button" class="btn" id="do-reset-pass">Şifrəni yenilə</button>
      <button type="button" class="btn o" id="back-to-login">Girişə qayıt</button>
    </div>
  `);
}

function openAccountSectionModal(sectionName) {
  const user = getCurrentUser();
  if (!user) {
    openAuthModal("login");
    return;
  }

  if (sectionName === "profile") {
    open(`
      <h3>Şəxsi məlumatlarım</h3>
      <p style="color:var(--mut);font-size:0.88rem;margin:4px 0 12px">@${esc(user.username)}</p>
      <input id="prof-name" placeholder="Ad və soyad" value="${esc(user.name)}" />
      <input id="prof-email" type="email" placeholder="E-poçt" value="${esc(user.email)}" />
      ${renderCountryPickerHTML("prof", user.countryIndex || 0)}
      <div class="err" id="prof-err"></div>
      <div class="ok-msg" id="prof-ok"></div>
      <div class="row" style="margin-top:10px">
        <button type="button" class="btn" id="save-prof">Yadda saxla</button>
        <button type="button" class="btn o" id="xx">Bağla</button>
      </div>
    `);
    initCountryPicker("prof", user.countryIndex || 0, user.phoneDigits || "");
    return;
  }

  if (sectionName === "settings") {
    const curLangCode = getSiteLangCode();
    open(`
      <h3>Ayarlar</h3>
      <label style="display:block;font-size:0.88rem;color:var(--mut);margin-top:10px">Sayt dili</label>
      <select id="set-lang">
        ${Object.entries(EXTRA_LANGS)
          .map(
            ([code, label]) =>
              `<option value="${code}" ${curLangCode === code ? "selected" : ""}>${esc(label)}</option>`,
          )
          .join("")}
      </select>
      <div style="margin-top:12px">
        <button type="button" class="link-btn" id="open-forgot">Şifrəni unutmusunuz? Şifrə bərpası</button>
      </div>
      <div class="ok-msg" id="set-ok" style="margin-top:6px"></div>
      <div class="row" style="margin-top:14px">
        <button type="button" class="btn" id="save-set">Tətbiq et</button>
        <button type="button" class="btn o" id="acc-logout-btn" style="color:#ff7aa8;border-color:#ff7aa8">Çıxış et</button>
      </div>
      <button type="button" class="btn o" id="xx" style="margin-top:10px;padding:8px 18px">Bağla</button>
    `);
    return;
  }

  // "track" or "orders"
  const title = sectionName === "track" ? "Sifarişimi izlə" : "Sifarişlərim";
  const mine = Object.entries(cache.orders || {})
    .filter(
      ([, o]) =>
        (o.userEmail && o.userEmail.toLowerCase() === user.email.toLowerCase()) ||
        (o.username && o.username.toLowerCase() === user.username.toLowerCase()),
    )
    .sort((a, b) => b[1].ts - a[1].ts);

  open(`
    <h3>${title}</h3>
    <p style="color:var(--mut);font-size:0.88rem;margin:6px 0 14px">Hesab: <b>@${esc(user.username)}</b></p>
    <div id="modal-orders-box">
      ${
        mine.length
          ? mine
              .map(([id, o]) => {
                const st = o.status || "Hazırlanır";
                return `
                  <div class="card" style="margin-bottom:12px;padding:16px">
                    <b>${esc(o.items || "Xidmət")}</b>
                    <p>Qiymət: <b>${esc(o.price || "Razılaşma yolu ilə")}</b> · Status: <b>${esc(st)}</b></p>
                    <p style="font-size:0.85rem;color:var(--mut)">${esc(o.wish || "")}</p>
                    <p style="font-size:0.8rem;color:var(--mut)">Tarix: ${new Date(o.ts).toLocaleString("az")}</p>
                    ${
                      st === "Hazırlanır"
                        ? `<button type="button" class="btn o cancel-my-order" data-oid="${esc(id)}" style="margin-top:10px;padding:7px 14px;font-size:0.85rem">Sifarişi ləğv et</button>`
                        : ""
                    }
                  </div>
                `;
              })
              .join("")
          : `<p style="color:var(--mut)">Hazırda sifarişiniz yoxdur.</p>`
      }
    </div>
    <button type="button" class="btn o" id="xx" style="margin-top:10px;padding:8px 18px">Bağla</button>
  `);
}

// ===== Service selections & Order Flow =====
$("#cat").onclick = (e) => {
  const c = e.target.closest(".card");
  if (!c) return;
  const i = +c.dataset.i;
  sel.has(i) ? sel.delete(i) : sel.add(i);
  c.classList.toggle("on");
  $("#go").textContent = `${t("go")} (${sel.size})`;
  $("#go").disabled = !sel.size;
  if ($("#order-auth-err")) $("#order-auth-err").textContent = "";
};

$("#go").onclick = () => {
  const user = getCurrentUser();
  if (!user) {
    const errEl = $("#order-auth-err");
    if (errEl) errEl.textContent = "Sifariş vermək üçün hesaba giriş etməlisiniz.";
    openAuthModal("login", "Sifariş vermək üçün hesaba giriş etməlisiniz.");
    return;
  }

  open(`
    <h3>${t("yw")}</h3>
    <p style="color:var(--mut);margin:6px 0">${[...sel].map((i) => S[i][1][L]).join(", ")}</p>
    <input id="nm" placeholder="${t("nm")}" value="${esc(user.name)}" />
    ${renderCountryPickerHTML("ord", user.countryIndex || 0)}
    <textarea id="wi" rows="4" placeholder="${t("wi")}"></textarea>
    <div class="err" id="e1"></div>
    <button type="button" class="btn" id="n1">${t("cf")}</button>
    <button type="button" class="btn o" id="xc">${t("cn")}</button>
  `);
  initCountryPicker("ord", user.countryIndex || 0, user.phoneDigits || "");
};

document.addEventListener("click", async (e) => {
  const d = e.target.id;
  const accAct = e.target.dataset?.accAct;

  if (accAct) {
    $("#accDropdown")?.classList.remove("open");
    if (accAct === "logout") {
      setSessionUsername("");
      updateAccountNavUI();
      close();
      return;
    }
    openAccountSectionModal(accAct);
    return;
  }

  if (d === "xc" || d === "xx") {
    close();
    return;
  }

  if (d === "tab-login") {
    renderAuthTab("login");
    return;
  }
  if (d === "tab-reg") {
    renderAuthTab("register");
    return;
  }
  if (d === "open-forgot" || d === "back-to-login") {
    if (d === "back-to-login") openAuthModal("login");
    else openForgotPasswordModal();
    return;
  }

  if (d === "do-login") {
    const idVal = ($("#login-id")?.value || "").trim().toLowerCase();
    const passVal = $("#login-pass")?.value || "";
    const errEl = $("#auth-err");
    const users = getUsersMap();
    const found = Object.values(users).find(
      (u) => u.username.toLowerCase() === idVal || u.email.toLowerCase() === idVal,
    );
    if (!found || found.password !== passVal) {
      if (errEl) errEl.textContent = "Username/e-poçt və ya şifrə yanlışdır.";
      return;
    }
    setSessionUsername(found.username);
    updateAccountNavUI();
    if ($("#order-auth-err")) $("#order-auth-err").textContent = "";
    close();
    return;
  }

  if (d === "do-reg") {
    const name = ($("#reg-name")?.value || "").trim();
    const username = ($("#reg-user")?.value || "").trim().replace(/^@+/, "");
    const email = ($("#reg-email")?.value || "").trim();
    const password = $("#reg-pass")?.value || "";
    const ph = readPhoneField("reg");
    const errEl = $("#auth-err");

    if (!name || !/^[a-zA-Z0-9_.-]{3,24}$/.test(username) || !email.includes("@") || password.length < 4) {
      if (errEl) {
        errEl.textContent = "Ad, düzgün username (3-24 simvol), e-poçt və ən az 4 simvollu şifrə yazın.";
      }
      return;
    }
    if (!ph.isValid) {
      if (errEl) {
        errEl.textContent = `Nömrəni ${ph.dial} koduna uyğun (${ph.maxDigits} rəqəmə qədər) düzgün daxil edin.`;
      }
      return;
    }

    const users = getUsersMap();
    const key = username.toLowerCase();
    if (users[key]) {
      if (errEl) errEl.textContent = "Bu username artıq istifadə olunur.";
      return;
    }

    users[key] = {
      name,
      username,
      email,
      password,
      countryIndex: ph.countryIndex,
      phoneDigits: ph.digits,
      phone: ph.fullPhone,
    };
    saveUsersMap(users);
    setSessionUsername(username);
    updateAccountNavUI();
    if ($("#order-auth-err")) $("#order-auth-err").textContent = "";
    close();
    return;
  }

  if (d === "do-reset-pass") {
    const idVal = ($("#fp-id")?.value || "").trim().toLowerCase();
    const newPass = $("#fp-newpass")?.value || "";
    const errEl = $("#fp-err");
    const okEl = $("#fp-ok");
    if (errEl) errEl.textContent = "";
    if (okEl) okEl.textContent = "";

    const users = getUsersMap();
    const entry = Object.entries(users).find(
      ([, u]) => u.username.toLowerCase() === idVal || u.email.toLowerCase() === idVal,
    );
    if (!entry) {
      if (errEl) errEl.textContent = "Bu username və ya e-poçt ilə hesab tapılmadı.";
      return;
    }
    if (newPass.length < 4) {
      if (errEl) errEl.textContent = "Yeni şifrə ən az 4 simvoldan ibarət olmalıdır.";
      return;
    }
    entry[1].password = newPass;
    saveUsersMap(users);
    if (okEl) okEl.textContent = "Şifrə uğurla yeniləndi! İndi giriş edə bilərsiniz.";
    return;
  }

  if (d === "save-prof") {
    const user = getCurrentUser();
    if (!user) return;
    const name = ($("#prof-name")?.value || "").trim();
    const email = ($("#prof-email")?.value || "").trim();
    const ph = readPhoneField("prof");
    const errEl = $("#prof-err");
    const okEl = $("#prof-ok");
    if (errEl) errEl.textContent = "";
    if (okEl) okEl.textContent = "";

    if (!name || !email.includes("@") || !ph.isValid) {
      if (errEl) errEl.textContent = "Məlumatları və telefon nömrəsini düzgün daxil edin.";
      return;
    }
    const users = getUsersMap();
    const key = user.username.toLowerCase();
    users[key] = {
      ...users[key],
      name,
      email,
      countryIndex: ph.countryIndex,
      phoneDigits: ph.digits,
      phone: ph.fullPhone,
    };
    saveUsersMap(users);
    if (okEl) okEl.textContent = "Şəxsi məlumatlar yeniləndi.";
    return;
  }

  if (d === "save-set") {
    const code = $("#set-lang")?.value || "az";
    if (code === "en") setLanguageByIndex(1, "en");
    else if (code === "ru") setLanguageByIndex(2, "ru");
    else setLanguageByIndex(0, code);
    const okEl = $("#set-ok");
    if (okEl) okEl.textContent = "Ayarlar yadda saxlanıldı.";
    return;
  }

  if (d === "acc-logout-btn") {
    setSessionUsername("");
    updateAccountNavUI();
    close();
    return;
  }

  if (e.target.classList.contains("cancel-my-order")) {
    const oid = e.target.dataset.oid;
    if (oid) {
      await del("orders", oid);
      openAccountSectionModal("orders");
    }
    return;
  }

  if (d === "n1") {
    const user = getCurrentUser();
    if (!user) {
      close();
      openAuthModal("login", "Sifariş vermək üçün hesaba giriş etməlisiniz.");
      return;
    }
    const ph = readPhoneField("ord");
    sv = {
      n: ($("#nm")?.value || "").trim(),
      p: ph.fullPhone,
      w: ($("#wi")?.value || "").trim(),
    };
    if (!sv.n || !ph.isValid || !sv.w) {
      return ($("#e1").textContent = t("e1"));
    }
    open(
      `<h3>${t("pt")}</h3><p style="color:var(--mut);margin:6px 0">${t("pp")}</p><input id="pk" maxlength="20" placeholder="İşçi kodu (məcburi deyil)"><div class="err" id="e2"></div><button type="button" class="btn" id="n2">${t("cf")}</button>`,
    );
    if ($("#pk")) $("#pk").onkeydown = (k) => k.key === "Enter" && $("#n2").click();
  }

  if (d === "n2") {
    const k = ($("#pk")?.value || "").trim();
    let w = null;

    if (k) {
      w =
        cache.promos[k] ||
        Object.values(cache.promos || {}).find(
          (item) => item && String(item.code || "").trim() === k,
        );
      if (!w) {
        return ($("#e2").textContent = "Kod yanlışdır");
      }
    }

    const user = getCurrentUser();
    const orderData = {
      ts: Date.now(),
      name: sv.n,
      phone: sv.p,
      username: user?.username || "",
      userEmail: user?.email || "",
      wish: sv.w,
      items: [...sel].map((i) => S[i][1][0]).join(", "),
      price: "Razılaşma yolu ilə",
      status: "Hazırlanır",
      code: k,
      worker: w ? w.name || "" : "",
    };

    put("orders", "o" + orderData.ts, orderData)
      .then(() => {
        sendOrderToSheet(orderData);
        open(
          `<h3>${t("ok")}</h3><p style="color:var(--mut);margin:10px 0">${t("okp")}</p><button type="button" class="btn" id="xx">${t("cl")}</button>`,
        );
        sel.clear();
        applyLang();
        $("#go").disabled = true;
      })
      .catch(() => ($("#e2").textContent = t("ef")));
  }
});

// Close country dropdown when clicking outside
document.addEventListener("click", (e) => {
  if (!e.target.closest(".country-picker")) {
    document.querySelectorAll(".country-results.open").forEach((el) => el.classList.remove("open"));
  }
  if (!e.target.closest("#accNavWrap")) {
    $("#accDropdown")?.classList.remove("open");
  }
});

$("#accTrigger")?.addEventListener("click", (e) => {
  e.stopPropagation();
  const user = getCurrentUser();
  if (!user) {
    openAuthModal("login");
    return;
  }
  $("#accDropdown")?.classList.toggle("open");
});

$("#md").onclick = (e) => e.target.id === "md" && close();

// ===== Admin Panel =====
$("#ws").innerHTML = S.map((s, i) => `<option value="${i}">${s[1][0]}</option>`).join("");
$("#pa").onclick = () => {
  const c = $("#pc").value.trim(),
    n = $("#pn").value.trim();
  if (!c) return ($("#pe").textContent = "Kodu daxil edin.");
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

function exportOrdersCSV(ordersObj) {
  const rows = Object.entries(ordersObj || {}).map(([, o]) => [
    new Date(o.ts).toLocaleString("az"),
    o.name || "",
    o.username || "",
    o.phone || "",
    o.userEmail || o.email || "",
    o.items || "",
    o.price || "Razılaşma yolu ilə",
    o.status || "Hazırlanır",
    o.code || "",
    o.worker || "",
    (o.wish || "").replace(/\n/g, " "),
  ]);

  const headers = [
    "Tarix",
    "Ad",
    "Username",
    "Telefon",
    "E-poçt",
    "Xidmətlər",
    "Qiymət",
    "Status",
    "Promo kod",
    "İşçi",
    "İstək",
  ];
  const csv = [headers, ...rows]
    .map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(","))
    .join("\n");

  const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "nexteam-sifarisler.csv";
  a.click();
  URL.revokeObjectURL(url);
}

if ($("#export-csv-btn")) {
  $("#export-csv-btn").onclick = () => exportOrdersCSV(cache.orders);
}

sub("orders", (o) => {
  const a = Object.entries(o || {}).sort((x, y) => y[1].ts - x[1].ts);
  if ($("#ol")) {
    $("#ol").innerHTML =
      a
        .map(
          ([id, x]) =>
            `<tr>
              <td>${new Date(x.ts).toLocaleString("az")}</td>
              <td><b>${esc(x.name || "")}</b>${x.username ? `<br><small style="color:var(--mut)">@${esc(x.username)}</small>` : ""}<br><a href="tel:${esc(x.phone || "")}" style="color:var(--m)">${esc(x.phone || "")}</a></td>
              <td>${esc(x.items || "")}<br><i style="color:var(--mut)">${esc(x.wish || "")}</i></td>
              <td>${esc(x.worker || "")}<br>${esc(x.code || "")}</td>
              <td>
                <button class="btn" data-done="${esc(id)}" style="padding:6px 12px;font-size:0.8rem">Təsdiqlə</button>
                <button class="btn o" data-cancel="${esc(id)}" style="padding:6px 12px;font-size:0.8rem;margin-top:4px">Ləğv et</button>
              </td>
            </tr>`,
        )
        .join("") || "<tr><td>Hələ sifariş yoxdur</td></tr>";
  }

  a.forEach(([id, x]) => {
    if (!seen.has(id)) {
      seen.add(id);
      if (!first && window.CAN) notify(x);
    }
  });
  first = false;
});

if ($("#ol")) {
  $("#ol").onclick = async (e) => {
    const doneId = e.target.dataset.done;
    const cancelId = e.target.dataset.cancel;
    if (doneId) {
      e.preventDefault();
      await del("orders", doneId);
    }
    if (cancelId) {
      e.preventDefault();
      await del("orders", cancelId);
    }
  };
}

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

// ===== Floating Contact Button =====
const fabBtn = $("#fabBtn");
const fabMenu = $("#fabMenu");
if (fabBtn && fabMenu) {
  fabBtn.onclick = (e) => {
    e.stopPropagation();
    fabMenu.classList.toggle("open");
  };
  document.addEventListener("click", (e) => {
    if (!e.target.closest("#fabWrap")) fabMenu.classList.remove("open");
  });
}

// ===== Card tilt effect =====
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

// ===== Router =====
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
updateAccountNavUI();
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