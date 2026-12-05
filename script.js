const SHEET_WEBHOOK_URL = "";
const PASS = "2026";
window.CAN = localStorage.getItem("nt_adm") === "1";

const USERS_DB_KEY = "nt_users_db";
const SESSION_USER_KEY = "nt_session_user";
const ORDERS_DB_KEY = "nt_orders_db";

const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const esc = (s) =>
  String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const toast = (m) => {
  const t = $("#toast");
  if (!t) return;
  t.textContent = m;
  t.classList.add("on");
  clearTimeout(toast.t);
  toast.t = setTimeout(() => t.classList.remove("on"), 3000);
};

// ===== Countries (100+ worldwide with dial codes & digit limits) =====
const COUNTRIES = [
  { az: "Azərbaycan", en: "Azerbaijan", ru: "Азербайджан", code: "+994", digits: 9 },
  { az: "Türkiyə", en: "Turkey", ru: "Турция", code: "+90", digits: 10 },
  { az: "Rusiya", en: "Russia", ru: "Россия", code: "+7", digits: 10 },
  { az: "ABŞ", en: "United States", ru: "США", code: "+1", digits: 10 },
  { az: "Böyük Britaniya", en: "United Kingdom", ru: "Великобритания", code: "+44", digits: 10 },
  { az: "Almaniya", en: "Germany", ru: "Германия", code: "+49", digits: 11 },
  { az: "Fransa", en: "France", ru: "Франция", code: "+33", digits: 9 },
  { az: "İtaliya", en: "Italy", ru: "Италия", code: "+39", digits: 10 },
  { az: "İspaniya", en: "Spain", ru: "Испания", code: "+34", digits: 9 },
  { az: "Gürcüstan", en: "Georgia", ru: "Грузия", code: "+995", digits: 9 },
  { az: "Ukrayna", en: "Ukraine", ru: "Украина", code: "+380", digits: 9 },
  { az: "Qazaxıstan", en: "Kazakhstan", ru: "Казахстан", code: "+7", digits: 10 },
  { az: "Özbəkistan", en: "Uzbekistan", ru: "Узбекистан", code: "+998", digits: 9 },
  { az: "BƏƏ (Dubay)", en: "United Arab Emirates", ru: "ОАЭ", code: "+971", digits: 9 },
  { az: "Səudiyyə Ərəbistanı", en: "Saudi Arabia", ru: "Саудовская Аравия", code: "+966", digits: 9 },
  { az: "Qətər", en: "Qatar", ru: "Катар", code: "+974", digits: 8 },
  { az: "Kanada", en: "Canada", ru: "Канада", code: "+1", digits: 10 },
  { az: "Avstraliya", en: "Australia", ru: "Австралия", code: "+61", digits: 9 },
  { az: "Niderland", en: "Netherlands", ru: "Нидерланды", code: "+31", digits: 9 },
  { az: "Belçika", en: "Belgium", ru: "Бельгия", code: "+32", digits: 9 },
  { az: "İsveçrə", en: "Switzerland", ru: "Швейцария", code: "+41", digits: 9 },
  { az: "Avstriya", en: "Austria", ru: "Австрия", code: "+43", digits: 10 },
  { az: "Polşa", en: "Poland", ru: "Польша", code: "+48", digits: 9 },
  { az: "Çexiya", en: "Czechia", ru: "Чехия", code: "+420", digits: 9 },
  { az: "Macarıstan", en: "Hungary", ru: "Венгрия", code: "+36", digits: 9 },
  { az: "Rumıniya", en: "Romania", ru: "Румыния", code: "+40", digits: 9 },
  { az: "Bolqarıstan", en: "Bulgaria", ru: "Болгария", code: "+359", digits: 9 },
  { az: "Yunanıstan", en: "Greece", ru: "Греция", code: "+30", digits: 10 },
  { az: "Portuqaliya", en: "Portugal", ru: "Португалия", code: "+351", digits: 9 },
  { az: "İrlandiya", en: "Ireland", ru: "Ирландия", code: "+353", digits: 9 },
  { az: "İsveç", en: "Sweden", ru: "Швеция", code: "+46", digits: 9 },
  { az: "Norveç", en: "Norway", ru: "Норвегия", code: "+47", digits: 8 },
  { az: "Danimarka", en: "Denmark", ru: "Дания", code: "+45", digits: 8 },
  { az: "Finlandiya", en: "Finland", ru: "Финляндия", code: "+358", digits: 9 },
  { az: "Yaponiya", en: "Japan", ru: "Япония", code: "+81", digits: 10 },
  { az: "Cənubi Koreya", en: "South Korea", ru: "Южная Корея", code: "+82", digits: 10 },
  { az: "Çin", en: "China", ru: "Китай", code: "+86", digits: 11 },
  { az: "Hindistan", en: "India", ru: "Индия", code: "+91", digits: 10 },
  { az: "Sinqapur", en: "Singapore", ru: "Сингапур", code: "+65", digits: 8 },
  { az: "Malayziya", en: "Malaysia", ru: "Малайзия", code: "+60", digits: 9 },
  { az: "Tayland", en: "Thailand", ru: "Таиланд", code: "+66", digits: 9 },
  { az: "İndoneziya", en: "Indonesia", ru: "Индонезия", code: "+62", digits: 10 },
  { az: "Vyetnam", en: "Vietnam", ru: "Вьетнам", code: "+84", digits: 9 },
  { az: "Filippin", en: "Philippines", ru: "Филиппины", code: "+63", digits: 10 },
  { az: "Pakistan", en: "Pakistan", ru: "Пакистан", code: "+92", digits: 10 },
  { az: "İsrail", en: "Israel", ru: "Израиль", code: "+972", digits: 9 },
  { az: "İordaniya", en: "Jordan", ru: "Иордания", code: "+962", digits: 9 },
  { az: "Küveyt", en: "Kuwait", ru: "Кувейт", code: "+965", digits: 8 },
  { az: "Bəhreyn", en: "Bahrain", ru: "Бахрейн", code: "+973", digits: 8 },
  { az: "Oman", en: "Oman", ru: "Оман", code: "+968", digits: 8 },
  { az: "Misir", en: "Egypt", ru: "Египет", code: "+20", digits: 10 },
  { az: "Mərakeş", en: "Morocco", ru: "Марокко", code: "+212", digits: 9 },
  { az: "Tunis", en: "Tunisia", ru: "Тунис", code: "+216", digits: 8 },
  { az: "Cənubi Afrika", en: "South Africa", ru: "ЮАР", code: "+27", digits: 9 },
  { az: "Nigeriya", en: "Nigeria", ru: "Нигерия", code: "+234", digits: 10 },
  { az: "Keniya", en: "Kenya", ru: "Кения", code: "+254", digits: 9 },
  { az: "Braziliya", en: "Brazil", ru: "Бразилия", code: "+55", digits: 11 },
  { az: "Argentina", en: "Argentina", ru: "Аргентина", code: "+54", digits: 10 },
  { az: "Meksika", en: "Mexico", ru: "Мексика", code: "+52", digits: 10 },
  { az: "Çili", en: "Chile", ru: "Чили", code: "+56", digits: 9 },
  { az: "Kolumbiya", en: "Colombia", ru: "Колумбия", code: "+57", digits: 10 },
  { az: "Peru", en: "Peru", ru: "Перу", code: "+51", digits: 9 },
  { az: "Belarus", en: "Belarus", ru: "Беларусь", code: "+375", digits: 9 },
  { az: "Moldova", en: "Moldova", ru: "Молдова", code: "+373", digits: 8 },
  { az: "Estoniya", en: "Estonia", ru: "Эстония", code: "+372", digits: 8 },
  { az: "Latviya", en: "Latvia", ru: "Латвия", code: "+371", digits: 8 },
  { az: "Litva", en: "Lithuania", ru: "Литва", code: "+370", digits: 8 },
  { az: "Slovakiya", en: "Slovakia", ru: "Словакия", code: "+421", digits: 9 },
  { az: "Sloveniya", en: "Slovenia", ru: "Словения", code: "+386", digits: 8 },
  { az: "Xorvatiya", en: "Croatia", ru: "Хорватия", code: "+385", digits: 9 },
  { az: "Serbiya", en: "Serbia", ru: "Сербия", code: "+381", digits: 9 },
  { az: "Bosniya və Herseqovina", en: "Bosnia and Herzegovina", ru: "Босния и Герцеговина", code: "+387", digits: 8 },
  { az: "Şimali Makedoniya", en: "North Macedonia", ru: "Северная Македония", code: "+389", digits: 8 },
  { az: "Albaniya", en: "Albania", ru: "Албания", code: "+355", digits: 9 },
  { az: "Monteneqro", en: "Montenegro", ru: "Черногория", code: "+382", digits: 8 },
  { az: "Kipr", en: "Cyprus", ru: "Кипр", code: "+357", digits: 8 },
  { az: "Lüksemburq", en: "Luxembourg", ru: "Люксембург", code: "+352", digits: 9 },
  { az: "Malta", en: "Malta", ru: "Мальта", code: "+356", digits: 8 },
  { az: "İslandiya", en: "Iceland", ru: "Исландия", code: "+354", digits: 7 },
  { az: "Yeni Zelandiya", en: "New Zealand", ru: "Новая Зеландия", code: "+64", digits: 9 },
  { az: "Qırğızıstan", en: "Kyrgyzstan", ru: "Кыргызстан", code: "+996", digits: 9 },
  { az: "Tacikistan", en: "Tajikistan", ru: "Таджикистан", code: "+992", digits: 9 },
  { az: "Türkmənistan", en: "Turkmenistan", ru: "Туркменистан", code: "+993", digits: 8 },
  { az: "Monqolustan", en: "Mongolia", ru: "Монголия", code: "+976", digits: 8 },
  { az: "Şri-Lanka", en: "Sri Lanka", ru: "Шри-Ланка", code: "+94", digits: 9 },
  { az: "Nepal", en: "Nepal", ru: "Непал", code: "+977", digits: 10 },
  { az: "Banqladeş", en: "Bangladesh", ru: "Бангладеш", code: "+880", digits: 10 },
  { az: "İraq", en: "Iraq", ru: "Ирак", code: "+964", digits: 10 },
  { az: "Livan", en: "Lebanon", ru: "Ливан", code: "+961", digits: 8 },
  { az: "Əlcəzair", en: "Algeria", ru: "Алжир", code: "+213", digits: 9 },
  { az: "Qana", en: "Ghana", ru: "Гана", code: "+233", digits: 9 },
  { az: "Efiopiya", en: "Ethiopia", ru: "Эфиопия", code: "+251", digits: 9 },
  { az: "Tanzaniya", en: "Tanzania", ru: "Танзания", code: "+255", digits: 9 },
  { az: "Uqanda", en: "Uganda", ru: "Уганда", code: "+256", digits: 9 },
  { az: "Uruqvay", en: "Uruguay", ru: "Уругвай", code: "+598", digits: 8 },
  { az: "Paraqvay", en: "Paraguay", ru: "Парагвай", code: "+595", digits: 9 },
  { az: "Boliviya", en: "Bolivia", ru: "Боливия", code: "+591", digits: 8 },
  { az: "Ekvador", en: "Ecuador", ru: "Эквадор", code: "+593", digits: 9 },
  { az: "Kosta-Rika", en: "Costa Rica", ru: "Коста-Рика", code: "+506", digits: 8 },
  { az: "Panama", en: "Panama", ru: "Панама", code: "+507", digits: 8 },
  { az: "Dominikan Respublikası", en: "Dominican Republic", ru: "Доминиканская Республика", code: "+1", digits: 10 },
  { az: "Yamayka", en: "Jamaica", ru: "Ямайка", code: "+1", digits: 10 },
];

// ===== Translations =====
const T = {
  n1: ["Xidmətlər", "Services", "Услуги"],
  n2: ["Haqqımızda", "About", "О нас"],
  n3: ["Sifariş", "Order", "Заказ"],
  n4: ["Əlaqə", "Contact", "Контакты"],
  ht: [
    "Növbəti nəsil <span>rəqəmsal həllər</span>",
    "Next-gen <span>digital solutions</span>",
    "Цифровые решения <span>нового уровня</span>",
  ],
  hs: [
    "Veb dizayn, loqo və proqramlaşdırma. İdeyanı peşəkar nəticəyə çeviririk.",
    "Web design, logo and development. Turning ideas into real results.",
    "Веб-дизайн, логотипы и разработка. Воплощаем идеи в результат.",
  ],
  sc: ["Aşağı sürüşdür ↓", "Scroll down ↓", "Листайте вниз ↓"],
  st: [
    [
      ["01 / İDEYA", "Layihə planlaşdırılır"],
      ["02 / DİZAYN", "Vizual sistem qurulur"],
      ["03 / KOD", "Təmiz və sürətli arxitektura"],
      ["04 / YAYIM", "Canlı mühitdə işə düşür"],
    ],
    [
      ["01 / IDEA", "Planning the project"],
      ["02 / DESIGN", "Building visual system"],
      ["03 / CODE", "Clean and fast architecture"],
      ["04 / LAUNCH", "Going live smoothly"],
    ],
    [
      ["01 / ИДЕЯ", "Планируем проект"],
      ["02 / ДИЗАЙН", "Создаём визуальный стиль"],
      ["03 / КОД", "Чистая и быстрая архитектура"],
      ["04 / ЗАПУСК", "Выходим в продакшн"],
    ],
  ],
  s1: ["Xidmətlər", "Services", "Услуги"],
  s2: ["Haqqımızda", "About us", "О нас"],
  ab: [
    "NexTeam Web Studio — müasir veb saytlar, brend loqoları və tətbiqlər hazırlayan peşəkar komandadır.",
    "NexTeam Web Studio is a team crafting modern websites, brand logos and web apps.",
    "NexTeam Web Studio — команда, создающая современные сайты, логотипы и приложения.",
  ],
  l1: ["Tamamlanmış layihə", "Completed projects", "Завершённых проектов"],
  l2: ["Müştəri məmnuniyyəti", "Client satisfaction", "Довольных клиентов"],
  l3: ["Dəstək", "Support", "Поддержка"],
  s3: ["Sifariş et", "Order a project", "Оформить заказ"],
  cat: ["Kateqoriya seçin", "Choose a category", "Выберите категорию"],
  b1: ["Sifarişi göndər", "Send order", "Отправить заказ"],
  b2: ["Sifarişimi izlə", "Track my order", "Отследить заказ"],
  bk: ["← Geri", "← Back", "← Назад"],
  wt: ["Nümunə işlər", "Sample works", "Примеры работ"],
  pt: ["İş prosesi", "How we work", "Этапы работы"],
  ot: ["Bu xidməti sifariş et", "Order this service", "Заказать услугу"],
  tt: ["Sifarişin vəziyyəti", "Order status", "Статус заказа"],
  tb: ["Yoxla", "Check", "Проверить"],
  at: ["İdarəetmə paneli", "Admin panel", "Панель управления"],
  ex: ["CSV yüklə", "Export CSV", "Экспорт CSV"],
  lo: ["Çıxış", "Log out", "Выйти"],
  p1: ["Ad və soyad", "Full name", "Имя и фамилия"],
  p2: ["Telefon nömrəsi", "Phone number", "Номер телефона"],
  p3: ["Email ünvanı", "Email address", "Электронная почта"],
  p4: ["Layihə haqqında qısa məlumat", "Short project brief", "Кратко о проекте"],
  p5: ["Sifariş kodu (məs. NT-1042)", "Order code (e.g. NT-1042)", "Код заказа (напр. NT-1042)"],
  p6: ["Şifrə", "Password", "Пароль"],
  e1: ["Ad və ya email daxil edin.", "Enter name or email.", "Введите имя или email."],
  e2: ["Düzgün telefon nömrəsi daxil edin.", "Enter a valid phone number.", "Введите корректный номер."],
  e3: ["Düzgün email ünvanı daxil edin.", "Enter a valid email address.", "Введите корректный email."],
  e4: ["Kateqoriya seçin.", "Please select a category.", "Выберите категорию."],
  e5: ["Sifariş vermək üçün əvvəlcə hesaba daxil olun!", "Please log in to your account before placing an order!", "Сначала войдите в аккаунт, чтобы оформить заказ!"],
  ok: ["Qeydə alındı! Kodunuz: ", "Submitted! Your code: ", "Принято! Ваш код: "],
  nf: ["Sifariş tapılmadı.", "Order not found.", "Заказ не найден."],
  be: ["Xəta", "Error", "Ошибка"],
  ef: [
    "Ad, email və mətn tələb olunur.",
    "Name, email and message are required.",
    "Имя, email и сообщение обязательны.",
  ],
  es: [
    "Mesajınız göndərildi! Tezliklə əlaqə saxlayacağıq.",
    "Message sent! We will contact you soon.",
    "Сообщение отправлено! Мы скоро свяжемся с вами.",
  ],
  cl: ["Bağla", "Close", "Закрыть"],
  lg: ["Giriş", "Log in", "Войти"],
  accTrack: ["Sifarişimi izlə", "Track my order", "Отследить заказ"],
  accOrders: ["Sifarişlərim", "My orders", "Мои заказы"],
  accProfile: ["Şəxsi məlumatlarım", "My profile", "Мой профиль"],
  accSettings: ["Ayarlar", "Settings", "Настройки"],
  accLogout: ["Çıxış et", "Log out", "Выйти"],
};

// ===== Services [icon, name, short, long] =====
const S = [
  [
    "🌐",
    ["Veb sayt hazırlanması", "Website development", "Разработка сайтов"],
    [
      "Biznes, portfolio və e-ticarət saytları.",
      "Business, portfolio and e-commerce sites.",
      "Сайты для бизнеса, портфолио и e-commerce.",
    ],
    [
      "Sürətli yüklənən, mobil uyğun və SEO əsaslı müasir veb saytlar hazırlayırıq.",
      "We build fast, responsive and SEO-ready websites tailored to your brand.",
      "Создаём быстрые, адаптивные и SEO-готовые сайты под задачи бизнеса.",
    ],
  ],
  [
    "🎨",
    ["Loqo və qrafik dizayn", "Logo & graphic design", "Логотипы и дизайн"],
    [
      "Unikal loqo, brend kit və sosial media.",
      "Unique logos, brand kits and social visuals.",
      "Уникальные логотипы, фирменный стиль и графика.",
    ],
    [
      "Yadda qalan loqo, rəng palitrası, tipoqrafiya və brend təqdimat materialları yaradırıq.",
      "Memorable logos, color palettes, typography and brand identity assets.",
      "Разрабатываем запоминающиеся логотипы, палитры и элементы айдентики.",
    ],
  ],
  [
    "💻",
    ["Proqramlaşdırma", "Software development", "Программирование"],
    [
      "Veb tətbiqlər, API və avtomatlaşdırma.",
      "Web apps, APIs and automation tools.",
      "Веб-приложения, API и автоматизация.",
    ],
    [
      "Python, Django, JavaScript və müasir texnologiyalarla etibarlı sistemlər qururuq.",
      "Reliable systems and custom web apps with Python, Django and JavaScript.",
      "Надёжные системы и веб-приложения на Python, Django и JavaScript.",
    ],
  ],
  [
    "🌍",
    ["Tərcümə və lokallaşdırma", "Translation & localization", "Перевод и локализация"],
    [
      "AZ / EN / RU və digər dillərdə tərcümə.",
      "AZ / EN / RU and multilingual localization.",
      "Перевод и локализация на AZ / EN / RU.",
    ],
    [
      "Saytların, tətbiqlərin və sənədlərin kontekstə uyğun dəqiq tərcüməsini edirik.",
      "Accurate, context-aware translation for websites, apps and products.",
      "Точный перевод сайтов, интерфейсов и материалов с учётом контекста.",
    ],
  ],
  [
    "📊",
    ["Ofis və məlumat işləri", "Office & data processing", "Офис и работа с данными"],
    [
      "Excel, Word, cədvəllər və hesabatlar.",
      "Excel, Word, spreadsheets and reports.",
      "Excel, Word, таблицы и отчётность.",
    ],
    [
      "Məlumatların təmizlənməsi, strukturlaşdırılması, avtomatik cədvəl və sənəd hazırlığı.",
      "Data cleaning, structuring, automated tables and clean documents.",
      "Очистка и структурирование данных, таблицы и оформленные документы.",
    ],
  ],
  [
    "🗄️",
    ["Verilənlər bazası", "Database design", "Базы данных"],
    [
      "Struktur, sorğular və təhlükəsizlik.",
      "Schema design, queries and reliability.",
      "Проектирование, запросы и надёжность.",
    ],
    [
      "Sürətli işləyən, səliqəli strukturlaşdırılmış verilənlər bazaları qururuq.",
      "Clean, scalable and fast database schemas for growing projects.",
      "Проектируем масштабируемые и быстрые структуры баз данных.",
    ],
  ],
];

const W = [
  ["Landing & Biznes Saytı", "Landing & Business Site", "Лендинг и бизнес-сайт", "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=75"],
  ["Brend Kimliyi & Loqo", "Brand Identity & Logo", "Айдентика и логотип", "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&q=75"],
  ["Veb Tətbiq Paneli", "Web App Dashboard", "Панель веб-приложения", "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&q=75"],
];

const PR = [
  ["Brief və tələblərin dəqiqləşdirilməsi", "Gathering requirements and brief", "Сбор требований и брифа"],
  ["Struktur və vizual dizaynın hazırlanması", "Wireframe and visual design creation", "Прототип и визуальный дизайн"],
  ["Kodlaşdırma, test və təhvil", "Development, testing and delivery", "Разработка, тесты и сдача"],
];

const ST = [
  ["Sifariş alındı", "Order received", "Заказ принят"],
  ["Analiz & dizayn", "Analysis & design", "Анализ и дизайн"],
  ["Hazırlanır", "In development", "В разработке"],
  ["Tamamlandı", "Completed", "Завершён"],
];

const M = [
  "WEB DESIGN",
  "BRAND IDENTITY",
  "PYTHON & DJANGO",
  "JAVASCRIPT",
  "UI / UX",
  "DATABASES",
  "LOCALIZATION",
  "NEXTEAM WEB STUDIO",
];

const V = [
  () => `<div class="w0"><b></b><u></u><i></i><i></i><i></i></div>`,
  () =>
    `<div><img src="logo-icon.png" alt="NexTeam Logo" class="logo-anim-img" /><div class="sw"><i style="background:#c4b0ff"></i><i style="background:#8b5cf6"></i><i style="background:#4c2a9c"></i><i style="background:#150a2e;border:1px solid #a78bfa"></i></div></div>`,
  () => `<div id="tp"></div>`,
  () =>
    `<div class="tr"><span>SALAM<small>AZƏRBAYCANCA</small></span><span>HELLO<small>ENGLISH</small></span><span>ПРИВЕТ<small>РУССКИЙ</small></span></div>`,
  () =>
    `<div class="of"><s style="--h:45%"></s><s style="--h:75%"></s><s style="--h:60%"></s><s style="--h:92%"></s><s style="--h:70%"></s></div>`,
  () =>
    `<div class="sq"><code>SELECT id, title, status FROM orders WHERE active = 1;</code><div>#1041 · Web Platform · Ready</div><div>#1042 · Brand Kit · In Progress</div><div>#1043 · API Service · Active</div><div>#1044 · Database · Verified</div></div>`,
];

const CODE_SAMPLE = `from django.shortcuts import render

def home(request):
    context = {
        "studio": "NexTeam Web Studio",
        "status": "Online",
    }
    return render(request, "index.html", context)`;

const CH = [
  ["🌐", -41, -28],
  ["🎨", 41, -28],
  ["💻", -42, 18],
  ["🌍", 42, 18],
  ["📊", -24, -36],
  ["🗄️", 24, 34],
];

// ===== Language State =====
let L = 0;
const t = (k) => (T[k] ? T[k][L] : "");
const langKey = () => (L === 1 ? "en" : L === 2 ? "ru" : "az");

// ===== Auth & Storage Helpers =====
function getUsers() {
  try {
    return JSON.parse(localStorage.getItem(USERS_DB_KEY) || "[]");
  } catch {
    return [];
  }
}
function saveUsers(users) {
  localStorage.setItem(USERS_DB_KEY, JSON.stringify(users));
}
function getSessionUsername() {
  return localStorage.getItem(SESSION_USER_KEY) || "";
}
function setSessionUsername(u) {
  if (u) localStorage.setItem(SESSION_USER_KEY, u);
  else localStorage.removeItem(SESSION_USER_KEY);
}
function getCurrentUser() {
  const uname = getSessionUsername();
  if (!uname) return null;
  return getUsers().find((u) => u.username.toLowerCase() === uname.toLowerCase()) || null;
}
function getLocalOrders() {
  try {
    return JSON.parse(localStorage.getItem(ORDERS_DB_KEY) || "[]");
  } catch {
    return [];
  }
}
function saveLocalOrders(list) {
  localStorage.setItem(ORDERS_DB_KEY, JSON.stringify(list));
}

// ===== Country Picker & Phone Formatting =====
let selectedCountry = COUNTRIES[0];

function formatPhoneByCountry(rawValue, country) {
  const digitsOnly = String(rawValue || "").replace(/\D/g, "");
  let national = digitsOnly;
  const codeDigits = country.code.replace(/\D/g, "");
  if (national.startsWith(codeDigits) && national.length > country.digits) {
    national = national.slice(codeDigits.length);
  }
  national = national.slice(0, country.digits);
  if (!national) return `${country.code} `;
  if (country.code === "+994" && national.length >= 2) {
    const p1 = national.slice(0, 2);
    const p2 = national.slice(2, 5);
    const p3 = national.slice(5, 7);
    const p4 = national.slice(7, 9);
    return `${country.code} (${p1})${p2 ? " " + p2 : ""}${p3 ? "-" + p3 : ""}${p4 ? "-" + p4 : ""}`;
  }
  return `${country.code} ${national}`;
}

function renderCountryList(query = "") {
  const box = $("#countryResults");
  if (!box) return;
  const q = query.trim().toLowerCase();
  const k = langKey();
  const filtered = COUNTRIES.filter((c) => {
    const name = (c[k] || c.en || c.az).toLowerCase();
    const az = c.az.toLowerCase();
    const en = c.en.toLowerCase();
    const code = c.code.toLowerCase();
    return !q || name.includes(q) || az.includes(q) || en.includes(q) || code.includes(q);
  }).slice(0, 40);

  if (!filtered.length) {
    box.innerHTML = `<div class="country-item"><span>${esc(t("nf"))}</span></div>`;
    box.classList.add("open");
    return;
  }

  box.innerHTML = filtered
    .map(
      (c) =>
        `<div class="country-item" data-cidx="${COUNTRIES.indexOf(c)}"><div>${esc(c[k] || c.az)}</div><span>${esc(c.code)}</span></div>`
    )
    .join("");
  box.classList.add("open");

  box.querySelectorAll(".country-item[data-cidx]").forEach((el) => {
    el.onclick = () => {
      const c = COUNTRIES[+el.dataset.cidx];
      if (!c) return;
      selectedCountry = c;
      if ($("#countrySearch")) {
        $("#countrySearch").value = `${c[langKey()] || c.az} (${c.code})`;
      }
      box.classList.remove("open");
      const ph = $("#ph");
      if (ph) ph.value = formatPhoneByCountry(ph.value, selectedCountry);
    };
  });
}

function initCountryPicker() {
  const search = $("#countrySearch");
  const ph = $("#ph");
  if (search) {
    search.value = `${selectedCountry[langKey()] || selectedCountry.az} (${selectedCountry.code})`;
    search.onfocus = () => renderCountryList(search.value.replace(/\([^)]*\)/g, "").trim());
    search.oninput = () => renderCountryList(search.value);
  }
  if (ph && !ph.value.trim()) {
    ph.value = `${selectedCountry.code} `;
  }
  if (ph) {
    ph.oninput = () => {
      ph.value = formatPhoneByCountry(ph.value, selectedCountry);
    };
  }
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".country-picker")) {
      $("#countryResults")?.classList.remove("open");
    }
  });
}

// ===== Account Navigation & Modals =====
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

function openAuthModal(tab = "login") {
  if ($("#authErr")) $("#authErr").textContent = "";
  if ($("#authOk")) $("#authOk").textContent = "";
  if ($("#authResetBox")) $("#authResetBox").style.display = "none";
  switchAuthTab(tab);
  $("#authMd")?.classList.add("on");
}

function switchAuthTab(tab) {
  $$("#authMd .auth-tab").forEach((b) => b.classList.toggle("on", b.dataset.tab === tab));
  if ($("#authLoginForm")) $("#authLoginForm").style.display = tab === "login" ? "block" : "none";
  if ($("#authRegForm")) $("#authRegForm").style.display = tab === "reg" ? "block" : "none";
  if ($("#authResetBox")) $("#authResetBox").style.display = "none";
  if ($("#authErr")) $("#authErr").textContent = "";
  if ($("#authOk")) $("#authOk").textContent = "";
}

function renderUserOrdersModal() {
  const user = getCurrentUser();
  const body = $("#userOrdersBody");
  if (!user || !body) return;
  const all = getLocalOrders();
  const mine = all.filter(
    (o) =>
      (o.username && o.username.toLowerCase() === user.username.toLowerCase()) ||
      (user.email && o.email && o.email.toLowerCase() === user.email.toLowerCase())
  );
  if (!mine.length) {
    body.innerHTML = `<p style="color:var(--mut)">${esc(t("nf"))}</p>`;
    return;
  }
  body.innerHTML = `<table><thead><tr><th>Kod</th><th>Xidmət</th><th>Tarix</th><th>Status</th></tr></thead><tbody>${mine
    .map(
      (r) =>
        `<tr><td><b>${esc(r.code)}</b></td><td>${esc(r.cat)}</td><td>${esc(r.date || "")}</td><td>${esc(ST[r.st || 0][L])}</td></tr>`
    )
    .join("")}</tbody></table>`;
}

function renderProfileModal() {
  const user = getCurrentUser();
  if (!user) return;
  if ($("#profName")) $("#profName").value = user.fullName || "";
  if ($("#profEmail")) $("#profEmail").value = user.email || "";
  if ($("#profPhone")) $("#profPhone").value = user.phone || "";
  if ($("#profMsg")) $("#profMsg").textContent = "";
}

function renderSettingsModal() {
  const user = getCurrentUser();
  if (!user) return;
  if ($("#setLangSel")) $("#setLangSel").value = String(L);
  if ($("#setOldPass")) $("#setOldPass").value = "";
  if ($("#setNewPass")) $("#setNewPass").value = "";
  if ($("#setMsg")) $("#setMsg").textContent = "";
}

// ===== Language Application =====
function applyLang() {
  document.documentElement.lang = langKey();
  $$("[data-k]").forEach((e) => {
    const k = e.dataset.k;
    if (k === "ht") e.innerHTML = t(k);
    else e.textContent = t(k);
  });
  $$("[data-p]").forEach((e) => {
    e.placeholder = t(e.dataset.p);
  });

  if ($("#mqi")) {
    $("#mqi").innerHTML = M.concat(M)
      .map((x) => `<span>${x}</span>`)
      .join("");
  }

  const svcGrid = $("#svc") || $("#grid");
  if (svcGrid) {
    svcGrid.innerHTML = S.map(
      (s, i) =>
        `<a class="card rv z" style="--d:${i * 0.06}s" href="#service-${i}"><div class="i">${s[0]}</div><h3>${s[1][L]}</h3><p>${s[2][L]}</p></a>`
    ).join("");
  }

  const catGrid = $("#cat") && $("#cat").classList.contains("grid") ? $("#cat") : $("#cats");
  if (catGrid) {
    catGrid.innerHTML = S.map(
      (s, i) =>
        `<div class="card" data-i="${i}"><div class="i">${s[0]}</div><h3>${s[1][L]}</h3></div>`
    ).join("");
    catGrid.querySelectorAll(".card").forEach((c) => {
      c.onclick = () => {
        catGrid.querySelectorAll(".card").forEach((x) => x.classList.remove("on"));
        c.classList.add("on");
        const catInput = $('input#cat, input[name="cat"]');
        if (catInput) catInput.value = S[c.dataset.i][1][L];
        if ($("#go")) $("#go").disabled = false;
      };
    });
  }

  if ($("#countrySearch")) {
    $("#countrySearch").value = `${selectedCountry[langKey()] || selectedCountry.az} (${selectedCountry.code})`;
  }
  cap(true);
  if (curS >= 0) renderSP(curS);
  updateAccountNavUI();
  watch();
}

$$("#lg b").forEach((b) => {
  b.onclick = () => {
    L = +b.dataset.l;
    $$("#lg b").forEach((x) => x.classList.toggle("on", x === b));
    applyLang();
  };
});

// ===== Reveal & 3D Tilt =====
let io;
function watch() {
  io?.disconnect();
  io = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      }),
    { threshold: 0.08 }
  );
  $$(".rv").forEach((e) => io.observe(e));
}

document.addEventListener("mousemove", (e) => {
  const c = e.target.closest(".card");
  if (!c) return;
  const r = c.getBoundingClientRect(),
    x = (e.clientX - r.left) / r.width,
    y = (e.clientY - r.top) / r.height;
  c.style.setProperty("--mx", x * 100 + "%");
  c.style.setProperty("--my", y * 100 + "%");
  c.style.setProperty("--rx", (0.5 - y) * 14 + "deg");
  c.style.setProperty("--ry", (x - 0.5) * 14 + "deg");
});

document.addEventListener("mouseleave", (e) => {
  if (e.target.closest?.(".card")) {
    e.target.closest(".card").style.cssText += "--rx:0deg;--ry:0deg";
  }
});

// ===== Laptop Scroll Scene & Floating Chips =====
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const seg = (p, a, b) => clamp((p - a) / (b - a));
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

const chipsContainer = $("#chips") || $("#stage");
if (chipsContainer && !chipsContainer.querySelector(".chip")) {
  chipsContainer.insertAdjacentHTML(
    "beforeend",
    CH.map((c, i) => `<div class="chip" data-i="${i}"><span>${c[0]}</span></div>`).join("")
  );
}

let lastSt = -1;
function cap(force) {
  const scene = $("#scene");
  const capEl = $("#cap");
  if (!scene || !capEl) return;
  const maxScroll = Math.max(1, scene.offsetHeight - innerHeight);
  const p = clamp(-scene.getBoundingClientRect().top / maxScroll);
  const stepIdx = Math.min(3, Math.floor(p * 4));
  if (stepIdx === lastSt && !force) return;
  lastSt = stepIdx;
  const [k, h] = T.st[L][stepIdx];
  capEl.innerHTML = `<div class="cp"><small>${esc(k)}</small><b>${esc(h)}</b><div class="dt">${[0, 1, 2, 3]
    .map((i) => `<i class="${i === stepIdx ? "on" : ""}"></i>`)
    .join("")}</div></div>`;
}

function frame() {
  const scene = $("#scene");
  const stage = $("#stage");
  if (!scene || !stage) return;

  const r = scene.getBoundingClientRect();
  const maxScroll = Math.max(1, r.height - innerHeight);
  const p = clamp(-r.top / maxScroll);
  const mob = innerWidth < 760;

  stage.style.background = `hsl(${256 + Math.sin(p * Math.PI) * 14},${62 + p * 18}%,${18 + Math.sin(p * Math.PI) * 7}%)`;

  const o = ease(seg(p, 0, 0.25));
  const z = ease(seg(p, 0.58, 0.92));

  const lap = $("#lap") || $(".lap");
  if (lap) {
    lap.style.setProperty("--w", mob ? "88vw" : "min(720px, 54vw)");
    const yOff = -45 + (1 - o) * 18 - z * 6;
    const sc = 0.75 + o * 0.25 + z * 1.6;
    lap.style.transform = `translate(-50%, ${yOff}%) scale(${sc})`;
    lap.style.opacity = String(1 - ease(seg(p, 0.88, 1)));
  }

  const lid = $("#lid") || $(".lid");
  if (lid) {
    lid.style.transform = `rotateX(${(1 - o) * -68}deg)`;
  }

  const bs = $(".bs");
  if (bs) {
    bs.style.opacity = String(1 - z);
  }

  const scr = $(".scr");
  if (scr) {
    scr.style.setProperty("--k", String(ease(seg(p, 0.2, 0.42))));
    scr.style.setProperty("--k2", String(ease(seg(p, 0.35, 0.5))));
    scr.style.setProperty("--k3", String(ease(seg(p, 0.46, 0.58))));
  }

  if ($("#glow")) $("#glow").style.opacity = String(z * 0.75);
  if ($("#ttl")) {
    $("#ttl").style.opacity = String(1 - seg(p, 0.04, 0.18));
    $("#ttl").style.transform = `translate3d(0, ${-p * 80}px, 0)`;
  }
  if ($("#hint")) $("#hint").style.opacity = String(1 - seg(p, 0, 0.08));

  $$(".chip").forEach((c) => {
    const item = CH[+c.dataset.i];
    if (!item) return;
    const [, x, y] = item;
    const sp = 0.65 + (+c.dataset.i % 3) * 0.2;
    const m = mob ? 0.48 : 0.95;
    c.style.transform = `translate(-50%, -50%) translate3d(${x * m}vw, ${y * m + (0.45 - p) * 150 * sp}vh, 0) rotate(${(p - 0.5) * 22 * (+c.dataset.i % 2 ? 1 : -1)}deg) scale(${Math.max(0.4, 1 - z * 0.55)})`;
    c.style.opacity = String((1 - z) * 0.9);
  });

  cap();
}

let ticking = false;
addEventListener(
  "scroll",
  () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      if ($("#bar")) {
        $("#bar").style.width =
          (scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)) * 100 + "%";
      }
      frame();
      ticking = false;
    });
  },
  { passive: true }
);
addEventListener("resize", frame);

// ===== Service Detail Page =====
let tmr,
  curS = -1;
function renderSP(i) {
  curS = i;
  const s = S[i],
    n = s[1][L];
  if ($("#spc")) {
    $("#spc").innerHTML = `<div class="i" style="font-size:3rem">${s[0]}</div><h1>${n}</h1><p style="color:var(--mut);font-size:1.1rem;margin:10px 0 20px">${s[3][L]}</p><div class="vis">${V[i]()}</div><h3>${t("wt")}</h3><div class="grid" style="margin:14px 0 28px">${W.map(
      (w) => `<div class="card wk"><img src="${w[3]}" alt="${w[L]}" loading="lazy"><b>${w[L]}</b></div>`
    ).join("")}</div><h3>${t("pt")}</h3><div class="steps">${PR.map(
      (x, j) => `<div><b>${j + 1}</b><span>${x[L]}</span></div>`
    ).join("")}</div><div style="margin-top:26px"><button type="button" class="btn" id="ordS">${t("ot")}</button></div>`;
    const ordS = $("#ordS");
    if (ordS) {
      ordS.onclick = () => {
        const catInput = $('input#cat, input[name="cat"]');
        if (catInput) catInput.value = n;
        location.hash = "#sifaris";
      };
    }
  }
  clearInterval(tmr);
  if (i === 2) {
    let k = 0;
    const el = $("#tp");
    tmr = setInterval(() => {
      if (el) el.textContent = CODE_SAMPLE.slice(0, k++ % (CODE_SAMPLE.length + 18));
    }, 35);
  }
}

// ===== Routing & Scroll Restoration =====
let view = "";
let lastMainScrollY = 0;

function route() {
  const h = location.hash,
    m = h.match(/^#service-(\d)$/),
    v = h === "#nt-panel-7k2q" ? "a" : m ? "s" : "w";

  if (view === "w" && v !== "w") {
    lastMainScrollY = window.scrollY || 0;
  }

  if ($("#site")) $("#site").style.display = v === "w" ? "" : "none";
  if ($("#sp")) $("#sp").style.display = v === "s" ? "" : "none";
  if ($("#admin")) $("#admin").style.display = v === "a" ? "" : "none";
  if ($("#adm")) $("#adm").style.display = window.CAN ? "" : "none";
  if ($("#deny")) $("#deny").textContent = window.CAN ? "" : "Giriş yoxdur.";

  if (m) renderSP(+m[1]);
  else curS = -1;

  if (v !== view) {
    if (v === "s" || view === "s") {
      const c = $("#cur");
      if (c) {
        c.classList.remove("go");
        void c.offsetWidth;
        c.classList.add("go");
      }
    }
    if (v !== "s") clearInterval(tmr);
    const prevView = view;
    view = v;
    if (v === "w") {
      if (prevView === "s" && (!h || h === "#top" || h === "#xidmet")) {
        setTimeout(() => window.scrollTo({ top: lastMainScrollY, behavior: "instant" }), 30);
      } else if (h && h !== "#top") {
        setTimeout(() => $(h)?.scrollIntoView(), 30);
      } else {
        scrollTo(0, 0);
      }
    } else {
      scrollTo(0, 0);
    }
    if (v === "a" && window.CAN) {
      try {
        Notification.requestPermission();
      } catch (e) {}
    }
  }
  watch();
  frame();
}
addEventListener("hashchange", route);

// ===== Order Submission & Tracking =====
function send(d) {
  if (SHEET_WEBHOOK_URL) {
    fetch(SHEET_WEBHOOK_URL, {
      method: "POST",
      mode: "no-cors",
      body: JSON.stringify(d),
    }).catch(() => {});
  }
}

$("#go")?.addEventListener("click", () => {
  const user = getCurrentUser();
  if (!user) {
    if ($("#order-auth-err")) $("#order-auth-err").textContent = t("e5");
    toast(t("e5"));
    openAuthModal("login");
    return;
  }
  if ($("#order-auth-err")) $("#order-auth-err").textContent = "";
  $("#orderFormBox")?.scrollIntoView({ behavior: "smooth", block: "center" });
});

$("#send")?.addEventListener("click", () => {
  const user = getCurrentUser();
  if (!user) {
    if ($("#err")) $("#err").textContent = t("e5");
    toast(t("e5"));
    openAuthModal("login");
    return;
  }

  const nm = $("#nm")?.value.trim() || "";
  const ph = $("#ph")?.value.trim() || "";
  const em = $("#em")?.value.trim() || "";
  const ct = $('input#cat, input[name="cat"]')?.value.trim() || "";
  const nt = $("#nt")?.value.trim() || "";
  const digitsCount = ph
    .replace(/\D/g, "")
    .replace(new RegExp("^" + selectedCountry.code.replace(/\D/g, "")), "").length;

  const errMsg = !nm
    ? t("e1")
    : digitsCount < Math.min(7, selectedCountry.digits)
    ? t("e2")
    : !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)
    ? t("e3")
    : !ct
    ? t("e4")
    : "";

  if ($("#err")) $("#err").textContent = errMsg;
  if (errMsg) return;

  const code = "NT-" + Math.floor(1000 + Math.random() * 9000);
  const rec = {
    code,
    date: new Date().toLocaleString(),
    name: nm,
    username: user.username,
    country: `${selectedCountry[langKey()] || selectedCountry.az} (${selectedCountry.code})`,
    phone: ph,
    email: em,
    cat: ct,
    note: nt,
    st: 0,
  };
  const orders = getLocalOrders();
  orders.unshift(rec);
  saveLocalOrders(orders);
  send({ action: "order", ...rec });
  if ($("#ok")) $("#ok").textContent = t("ok") + code;
  toast(code);
  if ($("#nt")) $("#nt").value = "";
});

$("#trBtn")?.addEventListener("click", () => {
  $("#md")?.classList.add("on");
  if ($("#tin")) $("#tin").value = "";
  if ($("#tres")) $("#tres").textContent = "";
});

$("#tgo")?.addEventListener("click", () => {
  const q = ($("#tin")?.value || "").trim().toUpperCase();
  const found = getLocalOrders().find((o) => String(o.code || "").toUpperCase() === q);
  if ($("#tres")) {
    $("#tres").innerHTML = found
      ? `<b>${esc(found.code)}</b> — ${esc(found.cat)}<br><span style="color:var(--a)">${esc(ST[found.st || 0][L])}</span>`
      : esc(t("nf"));
  }
});

$("#tcl")?.addEventListener("click", () => $("#md")?.classList.remove("on"));
$("#md")?.addEventListener("click", (e) => {
  if (e.target === $("#md")) $("#md").classList.remove("on");
});

// ===== Admin Panel =====
$("#in")?.addEventListener("click", () => {
  if ($("#pw")?.value === PASS) {
    localStorage.setItem("nt_adm", "1");
    location.reload();
  } else if ($("#perr")) {
    $("#perr").textContent = "Yanlış şifrə";
  }
});

$("#out")?.addEventListener("click", () => {
  localStorage.removeItem("nt_adm");
  location.reload();
});

const draw = (rows) => {
  const tb = $("#tb");
  if (!tb) return;
  tb.innerHTML = rows
    .map(
      (r, idx) =>
        `<tr><td><b>${esc(r.code)}</b><br><small>${esc(r.date || "")}</small></td><td>${esc(r.name)}<br><small>${esc(r.phone || "")} · ${esc(r.email || "")}</small></td><td>${esc(r.cat)}<br><small>${esc(r.note || "")}</small></td><td><select data-idx="${idx}">${ST.map(
          (s, j) => `<option value="${j}" ${+(r.st || 0) === j ? "selected" : ""}>${esc(s[0])}</option>`
        ).join("")}</select></td></tr>`
    )
    .join("");
  tb.querySelectorAll("select").forEach((sel) => {
    sel.onchange = () => {
      const list = getLocalOrders();
      const i = +sel.dataset.idx;
      if (list[i]) {
        list[i].st = +sel.value;
        saveLocalOrders(list);
        send({ action: "status", code: list[i].code, st: list[i].st });
        toast("Yeniləndi");
      }
    };
  });
};

const exportBtn = $("#exp") || $("#export-csv-btn");
exportBtn?.addEventListener("click", () => {
  const rows = getLocalOrders();
  const a = document.createElement("a");
  a.href = URL.createObjectURL(
    new Blob(
      [
        "\uFEFF" +
          ["Code", "Date", "Username", "Name", "Phone", "Email", "Category", "Note", "Status"]
            .concat(
              rows.map((r) =>
                [r.code, r.date, r.username, r.name, r.phone, r.email, r.cat, r.note, ST[r.st || 0]?.[0] || ""]
                  .map((v) => `"${String(v ?? "").replace(/"/g, '""')}"`)
                  .join(",")
              )
            )
            .join("\n"),
      ],
      { type: "text/csv;charset=utf-8" }
    )
  );
  a.download = "nexteam-orders.csv";
  a.click();
});

// ===== Contact Form =====
$("#fsend")?.addEventListener("click", () => {
  const n = $("#fn")?.value.trim() || "";
  const e = $("#fe")?.value.trim() || "";
  const m = $("#fm")?.value.trim() || "";
  if (!n || !e || !m) {
    if ($("#ferr")) $("#ferr").textContent = t("ef");
    if ($("#fok")) $("#fok").textContent = "";
    return;
  }
  if ($("#ferr")) $("#ferr").textContent = "";
  send({ action: "contact", name: n, email: e, msg: m });
  if ($("#fok")) $("#fok").textContent = t("es");
  toast("✓");
  if ($("#fn")) $("#fn").value = "";
  if ($("#fe")) $("#fe").value = "";
  if ($("#fm")) $("#fm").value = "";
});

// ===== Account UI Events =====
const accBtn = $("#accTrigger") || $("#accNavBtn");
accBtn?.addEventListener("click", (e) => {
  e.stopPropagation();
  const user = getCurrentUser();
  if (!user) {
    openAuthModal("login");
  } else {
    $("#accDropdown")?.classList.toggle("open");
  }
});

document.addEventListener("click", (e) => {
  if (!e.target.closest(".acc-nav-wrap")) {
    $("#accDropdown")?.classList.remove("open");
  }
});

$$("#authMd .auth-tab").forEach((btn) => {
  btn.onclick = () => switchAuthTab(btn.dataset.tab);
});

$("#authCloseBtn")?.addEventListener("click", () => $("#authMd")?.classList.remove("on"));
$("#authMd")?.addEventListener("click", (e) => {
  if (e.target === $("#authMd")) $("#authMd").classList.remove("on");
});

$("#loginSubmitBtn")?.addEventListener("click", () => {
  const id = ($("#loginId")?.value || "").trim().toLowerCase();
  const pw = $("#loginPass")?.value || "";
  if (!id || !pw) {
    if ($("#authErr")) $("#authErr").textContent = "İstifadəçi adı/email və şifrə daxil edin.";
    return;
  }
  const users = getUsers();
  const found = users.find(
    (u) => u.username.toLowerCase() === id || (u.email && u.email.toLowerCase() === id)
  );
  if (!found || found.password !== pw) {
    if ($("#authErr")) $("#authErr").textContent = "Hesab tapılmadı və ya şifrə yanlışdır.";
    return;
  }
  setSessionUsername(found.username);
  $("#authMd")?.classList.remove("on");
  updateAccountNavUI();
  toast(`@${found.username}`);
});

$("#regSubmitBtn")?.addEventListener("click", () => {
  const uname = ($("#regUsername")?.value || "").trim().replace(/^@+/, "");
  const fullName = ($("#regName")?.value || "").trim();
  const email = ($("#regEmail")?.value || "").trim();
  const phone = ($("#regPhone")?.value || "").trim();
  const pw = $("#regPass")?.value || "";

  if (!uname || uname.length < 3) {
    if ($("#authErr")) $("#authErr").textContent = "İstifadəçi adı ən az 3 simvol olmalıdır.";
    return;
  }
  if (!fullName) {
    if ($("#authErr")) $("#authErr").textContent = t("e1");
    return;
  }
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    if ($("#authErr")) $("#authErr").textContent = t("e3");
    return;
  }
  if (!pw || pw.length < 4) {
    if ($("#authErr")) $("#authErr").textContent = "Şifrə ən az 4 simvol olmalıdır.";
    return;
  }

  const users = getUsers();
  if (users.some((u) => u.username.toLowerCase() === uname.toLowerCase())) {
    if ($("#authErr")) $("#authErr").textContent = "Bu istifadəçi adı artıq mövcuddur.";
    return;
  }

  const newUser = { username: uname, fullName, email, phone, password: pw };
  users.push(newUser);
  saveUsers(users);
  setSessionUsername(newUser.username);
  $("#authMd")?.classList.remove("on");
  updateAccountNavUI();
  toast(`@${newUser.username}`);
});

$("#forgotPassBtn")?.addEventListener("click", () => {
  if ($("#authLoginForm")) $("#authLoginForm").style.display = "none";
  if ($("#authRegForm")) $("#authRegForm").style.display = "none";
  if ($("#authResetBox")) $("#authResetBox").style.display = "block";
  if ($("#authErr")) $("#authErr").textContent = "";
  if ($("#authOk")) $("#authOk").textContent = "";
});

$("#backToLoginBtn")?.addEventListener("click", () => switchAuthTab("login"));

$("#resetSubmitBtn")?.addEventListener("click", () => {
  const id = ($("#resetId")?.value || "").trim().toLowerCase();
  const newPw = $("#resetNewPass")?.value || "";
  if (!id || !newPw || newPw.length < 4) {
    if ($("#authErr")) $("#authErr").textContent = "Email/username və ən az 4 simvollu yeni şifrə daxil edin.";
    return;
  }
  const users = getUsers();
  const idx = users.findIndex(
    (u) => u.username.toLowerCase() === id || (u.email && u.email.toLowerCase() === id)
  );
  if (idx === -1) {
    if ($("#authErr")) $("#authErr").textContent = "Bu məlumatla hesab tapılmadı.";
    return;
  }
  users[idx].password = newPw;
  saveUsers(users);
  if ($("#authErr")) $("#authErr").textContent = "";
  if ($("#authOk")) $("#authOk").textContent = "Şifrə uğurla yeniləndi! İndi daxil ola bilərsiniz.";
});

$$("#accDropdown button[data-acc-act]").forEach((btn) => {
  btn.onclick = () => {
    const act = btn.dataset.accAct;
    $("#accDropdown")?.classList.remove("open");
    if (act === "track") {
      $("#md")?.classList.add("on");
      if ($("#tin")) $("#tin").value = "";
      if ($("#tres")) $("#tres").textContent = "";
    } else if (act === "orders") {
      renderUserOrdersModal();
      $("#userOrdersMd")?.classList.add("on");
    } else if (act === "profile") {
      renderProfileModal();
      $("#profileMd")?.classList.add("on");
    } else if (act === "settings") {
      renderSettingsModal();
      $("#settingsMd")?.classList.add("on");
    } else if (act === "logout") {
      setSessionUsername("");
      updateAccountNavUI();
      toast(t("accLogout"));
    }
  };
});

$("#userOrdersClose")?.addEventListener("click", () => $("#userOrdersMd")?.classList.remove("on"));
$("#profileClose")?.addEventListener("click", () => $("#profileMd")?.classList.remove("on"));
$("#settingsClose")?.addEventListener("click", () => $("#settingsMd")?.classList.remove("on"));

$("#saveProfileBtn")?.addEventListener("click", () => {
  const user = getCurrentUser();
  if (!user) return;
  const fullName = ($("#profName")?.value || "").trim();
  const email = ($("#profEmail")?.value || "").trim();
  const phone = ($("#profPhone")?.value || "").trim();
  if (!fullName || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    if ($("#profMsg")) $("#profMsg").textContent = t("e3");
    return;
  }
  const users = getUsers();
  const idx = users.findIndex((u) => u.username === user.username);
  if (idx !== -1) {
    users[idx] = { ...users[idx], fullName, email, phone };
    saveUsers(users);
    if ($("#profMsg")) $("#profMsg").textContent = "Məlumatlar yadda saxlanıldı.";
    toast("✓");
  }
});

$("#setLangSel")?.addEventListener("change", (e) => {
  L = +e.target.value;
  $$("#lg b").forEach((x) => x.classList.toggle("on", +x.dataset.l === L));
  applyLang();
  if ($("#setMsg")) $("#setMsg").textContent = "Dil dəyişdirildi.";
});

$("#changePassBtn")?.addEventListener("click", () => {
  const user = getCurrentUser();
  if (!user) return;
  const oldP = $("#setOldPass")?.value || "";
  const newP = $("#setNewPass")?.value || "";
  if (oldP !== user.password) {
    if ($("#setMsg")) $("#setMsg").textContent = "Köhnə şifrə yanlışdır.";
    return;
  }
  if (!newP || newP.length < 4) {
    if ($("#setMsg")) $("#setMsg").textContent = "Yeni şifrə ən az 4 simvol olmalıdır.";
    return;
  }
  const users = getUsers();
  const idx = users.findIndex((u) => u.username === user.username);
  if (idx !== -1) {
    users[idx].password = newP;
    saveUsers(users);
    if ($("#setOldPass")) $("#setOldPass").value = "";
    if ($("#setNewPass")) $("#setNewPass").value = "";
    if ($("#setMsg")) $("#setMsg").textContent = "Şifrə yeniləndi.";
    toast("✓");
  }
});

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

// ===== Initial Boot =====
initCountryPicker();
applyLang();
route();
draw(getLocalOrders());