const portfolioData = {
  initials: "AB",
  email: "an_bulatova@kbtu.kz",
  links: [],
  studyYear: 3,
  content: {
    en: {
      language: "English",
      nav: ["About", "Education", "Subjects", "Interests", "Projects", "Plans", "Contact"],
      hero: {
        hello: "Hi, I'm",
        name: "Anel Bulatova",
        role: "KBTU student",
        lead: "I enjoy writing Python and plan to build a career in machine learning. This website brings together my studies, interests and goals.",
        primary: "Explore my projects",
        secondary: "Get in touch"
      },
      cardTitle: "Student profile",
      card: [["University", "KBTU"], ["Programme", "Information Systems"], ["Year", "3rd year"], ["Languages", "Kazakh · Russian · English"]],
      aboutTitle: "About me",
      about: [
        "I was born in Talgar and graduated from Secondary School No. 42. I currently study at KBTU in Almaty, where I especially enjoy programming in Python.",
        "My goal is to become a machine learning developer. Outside my studies, I enjoy films, anime, books and running."
      ],
      educationTitle: "Education",
      education: [
        ["2024 – present", "Kazakh-British Technical University (KBTU)", "Third-year student in Information Systems. Focusing on Python programming and building a foundation for machine learning."],
        ["2013 – 2024", "Secondary School No. 42, Talgar", "Completed secondary education."]
      ],
      subjectsTitle: "Subjects",
      subjectsIntro: "Selected subjects and the knowledge gained from them.",
      subjects: [
        ["Programming Principles", "Python fundamentals: variables, conditions, loops, functions and data structures."],
        ["Calculus", "Limits, derivatives and integrals, which support further study of machine learning."],
        ["Linear Algebra", "Vectors and matrices used in many machine learning methods."],
        ["Probability and Statistics", "Random variables and data analysis for evidence-based evaluation."]
      ],
      interestsTitle: "Interests and activities",
      hobbiesTitle: "Hobbies",
      hobbies: ["Films", "Anime", "Books", "Running"],
      extraTitle: "Extracurricular activities",
      extra: ["Member of a student club", "Volunteering and university events"],
      achievementsTitle: "Achievements",
      achievements: ["Graduated from school with a gold medal", "Currently working at Eurasian Bank"],
      projectsTitle: "Projects",
      projects: [
        ["Personal portfolio website", "HTML · CSS · JavaScript", "A responsive multilingual website presenting my education, interests, projects and goals.", ""],
        ["Python / machine learning project", "Python", "A space for a future project. Details and source code will be added after completion.", ""]
      ],
      plansTitle: "Plans",
      plans: [
        ["During my studies", "Strengthen my Python and mathematics skills, study machine learning and publish small projects."],
        ["After graduation", "Start a career as a machine learning developer."],
        ["Long term", "Work with international teams building artificial intelligence products."]
      ],
      contactTitle: "Contact",
      contactIntro: "The best way to reach me is by email. This form opens your email application; it does not send or store information on this website.",
      nameLabel: "Your name",
      emailLabel: "Your email",
      messageLabel: "Message",
      sendLabel: "Prepare email",
      privacyTitle: "Privacy",
      privacyText: "This website does not publish a phone number, home address, grades or personal documents. It does not use analytics trackers or cookies. Your language and theme preferences are stored locally in your browser.",
      footer: "© 2026 Anel Bulatova",
      validation: ["Please enter your name.", "Please enter a valid email address.", "Please write a message of at least 10 characters."]
    },
    ru: {
      language: "Русский",
      nav: ["Обо мне", "Образование", "Предметы", "Интересы", "Проекты", "Планы", "Контакты"],
      hero: {
        hello: "Привет, я",
        name: "Анель Булатова",
        role: "Студентка KBTU",
        lead: "Мне нравится программировать на Python, и я планирую развиваться в области машинного обучения. На этом сайте собраны моя учёба, интересы и цели.",
        primary: "Посмотреть проекты",
        secondary: "Связаться"
      },
      cardTitle: "Профиль студентки",
      card: [["Университет", "KBTU"], ["Специальность", "Информационные системы"], ["Курс", "3 курс"], ["Языки", "Казахский · Русский · Английский"]],
      aboutTitle: "Обо мне",
      about: [
        "Я родилась в Талгаре и окончила среднюю школу № 42. Сейчас учусь в KBTU в Алматы, где особенно люблю программировать на Python.",
        "Моя цель — стать разработчиком в области машинного обучения. В свободное время я смотрю фильмы и аниме, читаю книги и занимаюсь бегом."
      ],
      educationTitle: "Образование",
      education: [
        ["2024 – настоящее время", "Казахстанско-Британский технический университет (KBTU)", "Студентка третьего курса специальности «Информационные системы». Изучаю Python и формирую базу для дальнейшего изучения машинного обучения."],
        ["2013 – 2024", "Средняя школа № 42, Талгар", "Получено среднее образование."]
      ],
      subjectsTitle: "Изученные предметы",
      subjectsIntro: "Некоторые учебные дисциплины и полученные знания.",
      subjects: [
        ["Основы программирования", "Основы Python: переменные, условия, циклы, функции и структуры данных."],
        ["Математический анализ", "Пределы, производные и интегралы — основа для дальнейшего изучения машинного обучения."],
        ["Линейная алгебра", "Векторы и матрицы, используемые во многих методах машинного обучения."],
        ["Теория вероятностей и статистика", "Случайные величины и анализ данных для объективной оценки результатов."]
      ],
      interestsTitle: "Интересы и занятия",
      hobbiesTitle: "Хобби",
      hobbies: ["Фильмы", "Аниме", "Книги", "Бег"],
      extraTitle: "Внеучебная деятельность",
      extra: ["Участие в студенческом клубе", "Волонтёрство и университетские мероприятия"],
      achievementsTitle: "Достижения",
      achievements: ["Окончила школу с золотой медалью", "В настоящее время работаю в Евразийском банке"],
      projectsTitle: "Проекты",
      projects: [
        ["Личный сайт-портфолио", "HTML · CSS · JavaScript", "Адаптивный многоязычный сайт об образовании, интересах, проектах и целях.", ""],
        ["Проект на Python / ML", "Python", "Место для будущего проекта. Описание и исходный код будут добавлены после завершения.", ""]
      ],
      plansTitle: "Планы",
      plans: [
        ["Во время учёбы", "Углублять знания Python и математики, изучать машинное обучение и публиковать небольшие проекты."],
        ["После выпуска", "Начать карьеру ML-разработчика."],
        ["В долгосрочной перспективе", "Работать в международных командах, создающих продукты на основе искусственного интеллекта."]
      ],
      contactTitle: "Контакты",
      contactIntro: "Лучше всего связаться со мной по электронной почте. Форма откроет почтовое приложение; сайт не отправляет и не хранит ваши данные.",
      nameLabel: "Ваше имя",
      emailLabel: "Ваша почта",
      messageLabel: "Сообщение",
      sendLabel: "Подготовить письмо",
      privacyTitle: "Конфиденциальность",
      privacyText: "На сайте не публикуются номер телефона, домашний адрес, оценки и личные документы. Аналитические трекеры и cookies не используются. Выбранные язык и тема сохраняются локально в браузере.",
      footer: "© 2026 Анель Булатова",
      validation: ["Введите имя.", "Введите корректный адрес электронной почты.", "Напишите сообщение не короче 10 символов."]
    },
    kk: {
      language: "Қазақша",
      nav: ["Мен туралы", "Білім", "Пәндер", "Қызығушылықтар", "Жобалар", "Жоспарлар", "Байланыс"],
      hero: {
        hello: "Сәлем, мен",
        name: "Анель Булатова",
        role: "KBTU студенті",
        lead: "Мен Python тілінде бағдарламалағанды ұнатамын және машиналық оқыту саласында дамуды жоспарлаймын. Бұл сайтта оқуым, қызығушылықтарым мен мақсаттарым жинақталған.",
        primary: "Жобаларымды көру",
        secondary: "Хабарласу"
      },
      cardTitle: "Студент профилі",
      card: [["Университет", "KBTU"], ["Мамандық", "Ақпараттық жүйелер"], ["Курс", "3 курс"], ["Тілдер", "Қазақша · Орысша · Ағылшынша"]],
      aboutTitle: "Мен туралы",
      about: [
        "Мен Талғарда дүниеге келіп, № 42 орта мектепті бітірдім. Қазір Алматыдағы KBTU университетінде оқимын. Оқуда Python тілінде бағдарламалау ерекше ұнайды.",
        "Мақсатым — машиналық оқыту саласының әзірлеушісі болу. Бос уақытымда фильмдер мен аниме көремін, кітап оқимын және жүгіремін."
      ],
      educationTitle: "Білім",
      education: [
        ["2024 – қазіргі уақыт", "Қазақстан-Британ техникалық университеті (KBTU)", "Ақпараттық жүйелер мамандығының үшінші курс студентімін. Python бағдарламалау тілін үйреніп, машиналық оқытуға негіз қалыптастырып жүрмін."],
        ["2013 – 2024", "Талғар қаласындағы № 42 орта мектеп", "Орта білім алдым."]
      ],
      subjectsTitle: "Оқылған пәндер",
      subjectsIntro: "Кейбір пәндер және олардан алған білімім.",
      subjects: [
        ["Бағдарламалау негіздері", "Python негіздері: айнымалылар, шарттар, циклдер, функциялар және деректер құрылымдары."],
        ["Математикалық анализ", "Шектер, туындылар және интегралдар — машиналық оқытуды тереңірек түсінуге негіз."],
        ["Сызықтық алгебра", "Машиналық оқыту әдістерінде қолданылатын векторлар мен матрицалар."],
        ["Ықтималдықтар теориясы және статистика", "Нәтижелерді дәлелдер негізінде бағалауға арналған кездейсоқ шамалар мен деректерді талдау."]
      ],
      interestsTitle: "Қызығушылықтар мен белсенділік",
      hobbiesTitle: "Хобби",
      hobbies: ["Фильмдер", "Аниме", "Кітаптар", "Жүгіру"],
      extraTitle: "Сабақтан тыс қызмет",
      extra: ["Студенттік клубқа қатысу", "Волонтерлік және университет іс-шаралары"],
      achievementsTitle: "Жетістіктер",
      achievements: ["Мектепті алтын медальмен бітірдім", "Қазіргі уақытта Еуразиялық банкте жұмыс істеймін"],
      projectsTitle: "Жобалар",
      projects: [
        ["Жеке портфолио сайты", "HTML · CSS · JavaScript", "Білім, қызығушылықтар, жобалар мен мақсаттар туралы көптілді бейімделгіш сайт.", ""],
        ["Python / ML жобасы", "Python", "Болашақ жобаға арналған бөлім. Жоба аяқталғаннан кейін сипаттамасы мен бастапқы коды қосылады.", ""]
      ],
      plansTitle: "Жоспарлар",
      plans: [
        ["Оқу кезінде", "Python және математика білімін тереңдету, машиналық оқытуды үйрену және шағын жобаларды жариялау."],
        ["Оқуды бітіргеннен кейін", "ML әзірлеушісі ретінде мансап бастау."],
        ["Ұзақ мерзімді мақсат", "Жасанды интеллект өнімдерін жасайтын халықаралық командаларда жұмыс істеу."]
      ],
      contactTitle: "Байланыс",
      contactIntro: "Менімен электрондық пошта арқылы байланысқан дұрыс. Форма пошта қолданбасын ашады; сайт деректерді жібермейді немесе сақтамайды.",
      nameLabel: "Атыңыз",
      emailLabel: "Электрондық поштаңыз",
      messageLabel: "Хабарлама",
      sendLabel: "Хатты дайындау",
      privacyTitle: "Құпиялылық",
      privacyText: "Сайтта телефон нөмірі, үй мекенжайы, бағалар және жеке құжаттар жарияланбайды. Аналитикалық трекерлер мен cookies қолданылмайды. Таңдалған тіл мен тақырып браузерде жергілікті түрде сақталады.",
      footer: "© 2026 Анель Булатова",
      validation: ["Атыңызды енгізіңіз.", "Дұрыс электрондық пошта мекенжайын енгізіңіз.", "Кемінде 10 таңбадан тұратын хабарлама жазыңыз."]
    }
  }
};

(() => {
  const pathLang = location.pathname.split("/").filter(Boolean)[0];
  const supported = ["kk", "ru", "en"];
  const saved = localStorage.getItem("portfolio-language");
  const lang = supported.includes(pathLang) ? pathLang : (supported.includes(saved) ? saved : (navigator.language.startsWith("kk") ? "kk" : navigator.language.startsWith("ru") ? "ru" : "en"));
  const d = portfolioData.content[lang];
  document.documentElement.lang = lang;
  document.title = `${d.hero.name} — ${d.hero.role}`;
  const $ = (s) => document.querySelector(s);
  const setText = (selector, value) => { const el = $(selector); if (el) el.textContent = value; };
  const navIds = ["about", "education", "subjects", "interests", "projects", "plans", "contact"];
  navIds.forEach((id, i) => {
    document.querySelectorAll(`[data-nav="${id}"]`).forEach(el => el.textContent = d.nav[i]);
  });
  setText("#hero-hello", d.hero.hello);
  setText("#hero-name", d.hero.name);
  setText("#hero-role", d.hero.role);
  setText("#hero-lead", d.hero.lead);
  setText("#hero-primary", d.hero.primary);
  setText("#hero-secondary", d.hero.secondary);
  setText("#card-title", d.cardTitle);
  setText("#about-title", d.aboutTitle);
  setText("#education-title", d.educationTitle);
  setText("#subjects-title", d.subjectsTitle);
  setText("#subjects-intro", d.subjectsIntro);
  setText("#interests-title", d.interestsTitle);
  setText("#hobbies-title", d.hobbiesTitle);
  setText("#extra-title", d.extraTitle);
  setText("#achievements-title", d.achievementsTitle);
  setText("#projects-title", d.projectsTitle);
  setText("#plans-title", d.plansTitle);
  setText("#contact-title", d.contactTitle);
  setText("#contact-intro", d.contactIntro);
  setText("#name-label", d.nameLabel);
  setText("#email-label", d.emailLabel);
  setText("#message-label", d.messageLabel);
  setText("#send-label", d.sendLabel);
  setText("#privacy-title", d.privacyTitle);
  setText("#privacy-text", d.privacyText);
  setText("#footer-text", d.footer);

  const renderList = (selector, items, mapper) => {
    const root = $(selector);
    if (!root) return;
    root.replaceChildren(...items.map(item => {
      const li = document.createElement("li");
      mapper(li, item);
      return li;
    }));
  };
  renderList("#profile-list", d.card, (li, item) => {
    const strong = document.createElement("strong");
    strong.textContent = item[0];
    const span = document.createElement("span");
    span.textContent = item[1];
    li.append(strong, span);
  });
  renderList("#about-list", d.about, (li, item) => li.textContent = item);
  renderList("#education-list", d.education, (li, item) => {
    li.innerHTML = `<span class="eyebrow">${item[0]}</span><h3></h3><p></p>`;
    li.querySelector("h3").textContent = item[1];
    li.querySelector("p").textContent = item[2];
  });
  renderList("#subjects-list", d.subjects, (li, item) => {
    li.innerHTML = "<h3></h3><p></p>";
    li.querySelector("h3").textContent = item[0];
    li.querySelector("p").textContent = item[1];
  });
  renderList("#hobbies-list", d.hobbies, (li, item) => li.textContent = item);
  renderList("#extra-list", d.extra, (li, item) => li.textContent = item);
  renderList("#achievements-list", d.achievements, (li, item) => li.textContent = item);
  renderList("#projects-list", d.projects, (li, item) => {
    li.innerHTML = `<span class="eyebrow"></span><h3></h3><p></p>`;
    li.querySelector(".eyebrow").textContent = item[1];
    li.querySelector("h3").textContent = item[0];
    li.querySelector("p").textContent = item[2];
  });
  renderList("#plans-list", d.plans, (li, item) => {
    li.innerHTML = `<span class="eyebrow"></span><p></p>`;
    li.querySelector(".eyebrow").textContent = item[0];
    li.querySelector("p").textContent = item[1];
  });

  document.querySelectorAll("[data-language]").forEach(button => {
    button.addEventListener("click", () => {
      localStorage.setItem("portfolio-language", button.dataset.language);
      location.href = `../${button.dataset.language}/index.html`;
    });
  });
  const themeButton = $("#theme-toggle");
  const savedTheme = localStorage.getItem("portfolio-theme");
  if (savedTheme === "light") document.documentElement.dataset.theme = "light";
  themeButton?.addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    localStorage.setItem("portfolio-theme", next);
  });
  const form = $("#contact-form");
  form?.addEventListener("submit", event => {
    event.preventDefault();
    const name = $("#name").value.trim();
    const email = $("#email").value.trim();
    const message = $("#message").value.trim();
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!name) return alert(d.validation[0]);
    if (!validEmail) return alert(d.validation[1]);
    if (message.length < 10) return alert(d.validation[2]);
    const subject = encodeURIComponent(`Portfolio message from ${name}`);
    const body = encodeURIComponent(`${message}\n\nFrom: ${name}\nReply email: ${email}`);
    location.href = `mailto:${portfolioData.email}?subject=${subject}&body=${body}`;
  });
})();
