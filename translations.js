(() => {
  "use strict";

  const translations = {
    en: {
      "page.title":
        "MMahdi Zakizadeh — Front-End Developer, Engineer & Designer",

      "meta.description":
        "Mohammad Mahdi Zakizadeh — Front-End Developer, UI/UX Designer and Mechanical Engineer. Explore my projects, experience, articles and ideas at the intersection of design, code and engineering.",

      "meta.title":
        "MMahdi Zakizadeh — Front-End Developer, Engineer & Designer",

      "meta.ogDescription":
        "The personal portfolio of Mohammad Mahdi Zakizadeh, Front-End Developer, UI/UX Designer and Mechanical Engineer.",

      "nav.about": "About",
      "nav.experience": "Experience",
      "nav.work": "Work",
      "nav.articles": "Articles",
      "nav.contact": "Contact",
      "nav.primary": "Primary navigation",
      "nav.open": "Open menu",

      "hero.eyebrow": "Developer · Designer · Engineer",

      "hero.title": "Building <em>digital</em> experiences with purpose.",

      "hero.description1":
        "I’m <b>Mohammad Mahdi Zakizadeh</b>, a passionate <b>Front-End Developer</b> who enjoys combining code, design and creativity. I have a strong interest in building interfaces, solving problems, exploring algorithms, and turning raw <b>ideas into real and engaging</b> digital experiences.",

      "hero.description2":
        "Here you’ll find a collection of my ideas, creativity, <b>experiences and interests</b>— all shaped by my journey of learning, building, and experimenting. From <b>UI/UX Design</b> and creating meaningful digital experiences to approaching challenges with an <b>Engineering mindset</b> and turning ideas into practical solutions.",

      "hero.description3":
        "For me, coding is more than writing lines of instructions; it is a <b>tool for creating something that can be seen</b>, felt and experienced.",

      "hero.button.work": "View my work",
      "hero.button.contact": "Let's talk",
      "hero.artLabel": "PERSONAL / 2026",

      "statement.label": "01 / Philosophy",

      "statement.title":
        "Curiosity lives at the intersection of <span>design, code and engineering.</span>",

      "about.label": "02 / About me",
      "about.title": "A little about<br />who I am.",

      "about.intro1":
        "I developed a passion for <strong>Front-End Development</strong> and fell in love with the world of web development.",

      "about.intro2":
        "I'm eager to keep learning, work hard, and continue growing along this journey.",

      "about.description1":
        "I'm constantly learning, exploring, and discovering new concepts across this field. I enjoy designing and building web pages, shaping layouts, and creating intuitive user interfaces (UI) and meaningful user experiences (UX).",

      "about.description2":
        "My interests lie at the intersection of visual design, front-end development, creativity, and an engineering mindset. I enjoy thoughtful details, clean interfaces, and solving problems through design and code.",

      "about.skill1": "Front-End Development",
      "about.skill1.description": "HTML · CSS · JavaScript · React",

      "about.skill2": "UI / UX Design",
      "about.skill2.description": "Interface Design · User Experience",

      "about.skill3": "Mechanical Engineering",
      "about.skill3.description": "Engineering Principles · Analysis",

      "about.skill4": "Systems & Problem Solving",
      "about.skill4.description": "Systems Thinking · Problem Solving",

      "about.journey.label": "A JOURNEY IN PROGRESS",

      "about.journey.description":
        "This is more than just a portfolio. It's a space where you can follow my journey, explore real-world projects, and see how my skills evolve over time. I'll be sharing my experiences, lessons learned, and discoveries along the way.",

      "experience.label": "03 / Experience",

      "experience.title": "Learning, building<br />and moving forward.",

      "experience.item1.title": "Front-End Development",

      "experience.item1.description":
        "Building responsive interfaces and experimenting with interaction, animation and modern web design.",

      "experience.item2.title": "UI/UX Design",

      "experience.item2.description":
        "Exploring UI design, personal websites, reusable components and visual systems.",

      "experience.item3.date": "Ongoing",
      "experience.item3.title": "Mechanical Engineering",

      "experience.item3.description":
        "Developing an engineering mindset through technical learning, analysis and problem-solving.<br />Mechanical Engineering Knowledge & Passion for Fluid Mechanics.",

      "projects.label": "Selected work",
      "projects.title": "Things I've<br />been building.",

      "projects.item1.title": "Interactive Web",
      "projects.item1.category": "Front-End Development",
      "projects.item1.aria": "View Interactive Web project",

      "projects.item2.title": "Personal Interface",
      "projects.item2.category": "UI/UX Design",
      "projects.item2.aria": "View Personal Interface project",

      "projects.item3.title": "Creative System",
      "projects.item3.category": "Creative Development",
      "projects.item3.aria": "View Creative System project",

      "articles.label": "Journal",
      "articles.title": "Notes, ideas<br />and observations.",

      "articles.category1": "Design",
      "articles.category2": "Development",
      "articles.category3": "Engineering",

      "articles.item1.title": "Why simple interfaces are harder to design",

      "articles.item2.title": "What I learned from building small web projects",

      "articles.item3.title": "Thinking in systems instead of isolated parts",

      "contact.label": "Get in touch",

      "contact.title": "Have an idea? <em>Let's make it real.</em>",

      "contact.social": "Social media",
      "contact.linkedin": "LinkedIn profile",
      "contact.emailTitle": "Send me an email",

      "footer.description": "Designed & built with intention.",
      "footer.back": "Back to top",
    },

    fa: {
      "page.title": "MMahdi Zakizadeh — توسعه‌دهنده فرانت‌اند، مهندس و طراح",

      "meta.description":
        "محمدمهدی زکی‌زاده — توسعه‌دهنده فرانت‌اند، طراح UI/UX و مهندس مکانیک. با پروژه‌ها، تجربیات، مقالات و ایده‌های من در نقطه تلاقی طراحی، کدنویسی و مهندسی آشنا شوید.",

      "meta.title": "MMahdi Zakizadeh — توسعه‌دهنده فرانت‌اند، مهندس و طراح",

      "meta.ogDescription":
        "پورتفولیو شخصی محمدمهدی زکی‌زاده، توسعه‌دهنده فرانت‌اند، طراح UI/UX و مهندس مکانیک.",

      "nav.about": "درباره من",
      "nav.experience": "سوابق",
      "nav.work": "پروژه‌ها",
      "nav.articles": "مقالات",
      "nav.contact": "ارتباط",
      "nav.primary": "ناوبری اصلی",
      "nav.open": "باز کردن منو",

      "hero.eyebrow": "توسعه‌دهنده · طراح · مهندس",

      "hero.title": "خلق تجربه‌های <em>دیجیتال</em> هدفمند.",

      "hero.description1":
        "من <b>محمدمهدی زکی‌زاده</b> هستم؛ یک <b>توسعه‌دهنده فرانت‌اند</b> که از ترکیب کدنویسی، طراحی و خلاقیت لذت می‌برد. به ساخت رابط‌های کاربری، حل مسئله، بررسی الگوریتم‌ها و تبدیل <b>ایده‌ها به تجربه‌هایی واقعی و جذاب</b> علاقه‌مندم.",

      "hero.description2":
        "اینجا مجموعه‌ای از ایده‌ها، خلاقیت‌ها، <b>تجربه‌ها و علاقه‌مندی‌های من</b> را پیدا می‌کنید؛ چیزهایی که در مسیر یادگیری، ساختن و تجربه‌کردن شکل گرفته‌اند. از <b>طراحی UI/UX</b> و خلق تجربه‌های دیجیتال معنادار تا روبه‌روشدن با چالش‌ها با <b>نگرش مهندسی</b> و تبدیل ایده‌ها به راهکارهای کاربردی.",

      "hero.description3":
        "برای من، کدنویسی فقط نوشتن چند خط دستور نیست؛ بلکه <b>ابزاری برای خلق چیزی است که می‌توان آن را دید</b>، احساس کرد و تجربه کرد.",

      "hero.button.work": "مشاهده پروژه‌ها",
      "hero.button.contact": "ارتباط با من",
      "hero.artLabel": "شخصی / 2026",

      "statement.label": "۰۱ / فلسفه",

      "statement.title":
        "کنجکاوی در نقطه تلاقی <span>طراحی، کدنویسی و مهندسی</span> شکل می‌گیرد.",

      "about.label": "۰۲ / درباره من",
      "about.title": "کمی درباره<br />من.",

      "about.intro1":
        "به <strong>توسعه فرانت‌اند</strong> علاقه‌مند شدم و به دنیای توسعه وب دل بستم.",

      "about.intro2":
        "همیشه مشتاق یادگیری، تلاش و پیشرفت در مسیر توسعه وب و طراحی تجربه‌های دیجیتال هستم.",

      "about.description1":
        "به یادگیری و کشف مفاهیم جدید در این حوزه علاقه دارم. از طراحی و ساخت صفحات وب، شکل‌دادن به چیدمان‌ها و ایجاد رابط‌های کاربری ساده و تجربه‌های کاربری معنادار لذت می‌برم.",

      "about.description2":
        "علاقه‌مندی‌های من در نقطه تلاقی طراحی بصری، توسعه فرانت‌اند، خلاقیت و نگرش مهندسی قرار دارند. به جزئیات دقیق، رابط‌های کاربری منظم و حل مسئله از طریق طراحی و کدنویسی اهمیت می‌دهم.",

      "about.skill1": "توسعه فرانت‌اند",
      "about.skill1.description": "HTML · CSS · JavaScript · React",

      "about.skill2": "طراحی UI / UX",
      "about.skill2.description": "طراحی رابط کاربری · تجربه کاربری",

      "about.skill3": "مهندسی مکانیک",
      "about.skill3.description": "اصول مهندسی · تحلیل",

      "about.skill4": "سیستم‌ها و حل مسئله",
      "about.skill4.description": "تفکر سیستمی · حل مسئله",

      "about.journey.label": "مسیر من",

      "about.journey.description":
        "این وب‌سایت چیزی فراتر از یک پورتفولیو است؛ فضایی است تا مسیر من را دنبال کنید، پروژه‌های واقعی را ببینید و روند رشد مهارت‌هایم را در گذر زمان دنبال کنید. در این مسیر، تجربه‌ها، آموخته‌ها و کشفیاتم را به اشتراک خواهم گذاشت.",

      "experience.label": "۰۳ / سوابق",

      "experience.title": "در حال یادگیری،<br />ساختن و پیشرفت.",

      "experience.item1.title": "توسعه فرانت‌اند",

      "experience.item1.description":
        "ساخت رابط‌های کاربری واکنش‌گرا و تجربه‌کردن تعامل، انیمیشن و طراحی مدرن وب.",

      "experience.item2.title": "طراحی UI/UX",

      "experience.item2.description":
        "بررسی طراحی رابط کاربری، وب‌سایت‌های شخصی، کامپوننت‌های قابل استفاده مجدد و سیستم‌های بصری.",

      "experience.item3.date": "ادامه‌دار",
      "experience.item3.title": "مهندسی مکانیک",

      "experience.item3.description":
        "با یادگیری مباحث فنی، تحلیل و حل مسئله در حال پرورش نگرش مهندسی هستم.<br />دانش مهندسی مکانیک و علاقه‌مندی به مکانیک سیالات.",

      "projects.label": "پروژه‌های منتخب",
      "projects.title": "چیزهایی که<br />در حال ساختشان هستم.",

      "projects.item1.title": "وب تعاملی",
      "projects.item1.category": "توسعه فرانت‌اند",
      "projects.item1.aria": "مشاهده پروژه وب تعاملی",

      "projects.item2.title": "رابط کاربری شخصی",
      "projects.item2.category": "طراحی UI/UX",
      "projects.item2.aria": "مشاهده پروژه رابط کاربری شخصی",

      "projects.item3.title": "سیستم خلاقانه",
      "projects.item3.category": "توسعه خلاقانه",
      "projects.item3.aria": "مشاهده پروژه سیستم خلاقانه",

      "articles.label": "یادداشت‌ها",
      "articles.title": "یادداشت‌ها، ایده‌ها<br />و مشاهدات.",

      "articles.category1": "طراحی",
      "articles.category2": "توسعه",
      "articles.category3": "مهندسی",

      "articles.item1.title": "چرا طراحی رابط‌های ساده دشوارتر است؟",

      "articles.item2.title": "از ساخت پروژه‌های کوچک وب چه آموختم؟",

      "articles.item3.title": "تفکر سیستمی به‌جای نگاه به اجزای جداگانه",

      "contact.label": "ارتباط با من",

      "contact.title": "ایده‌ای داری؟ <em>بیا واقعی‌اش کنیم.</em>",

      "contact.social": "شبکه‌های اجتماعی",
      "contact.linkedin": "پروفایل لینکدین",
      "contact.emailTitle": "ارسال ایمیل",

      "footer.description": "با هدف و دقت طراحی و ساخته شده است.",
      "footer.back": "بازگشت به بالا",
    },
  };

  const STORAGE_KEY = "preferred-language";
  const DEFAULT_LANGUAGE = "en";

  const getText = (key, language) => {
    return translations[language]?.[key] ?? translations.en[key] ?? key;
  };

  function setStoredLanguage(language) {
    try {
      localStorage.setItem(STORAGE_KEY, language);
    } catch {
      return;
    }
  }

  function getStoredLanguage() {
    try {
      return localStorage.getItem(STORAGE_KEY);
    } catch {
      return null;
    }
  }

  function updateLanguageMetadata(language) {
    const locale = language === "fa" ? "fa_IR" : "en_US";

    const ogLocale = document.querySelector('meta[property="og:locale"]');

    if (ogLocale) {
      ogLocale.setAttribute("content", locale);
    }
  }

  function updateLanguageButton(language) {
    const languageButton = document.getElementById("languageToggle");

    if (!languageButton) return;

    languageButton.textContent = language === "en" ? "EN" : "FA";

    languageButton.setAttribute(
      "aria-label",
      language === "en" ? "Switch to Persian" : "Switch to English",
    );

    languageButton.setAttribute(
      "title",
      language === "en" ? "Change language" : "تغییر زبان",
    );
  }

  function applyLanguage(language) {
    if (!translations[language]) return;

    document.documentElement.lang = language;
    document.documentElement.dir = language === "fa" ? "rtl" : "ltr";

    document.title = getText("page.title", language);

    updateLanguageMetadata(language);

    document.querySelectorAll("[data-i18n]").forEach((element) => {
      const key = element.dataset.i18n;
      const value = getText(key, language);

      if (value === key) return;

      const textElement = element.querySelector("[data-i18n-text]");

      if (textElement) {
        textElement.textContent = value;
        return;
      }

      const preservedChildren = Array.from(element.children).filter(
        (child) => child.getAttribute("aria-hidden") === "true",
      );

      const template = document.createElement("template");
      template.innerHTML = value;

      element.replaceChildren(template.content, ...preservedChildren);
    });

    document.querySelectorAll("[data-i18n-content]").forEach((element) => {
      const key = element.dataset.i18nContent;
      const value = getText(key, language);

      if (value !== key) {
        element.setAttribute("content", value);
      }
    });

    document.querySelectorAll("[data-i18n-title]").forEach((element) => {
      const key = element.dataset.i18nTitle;
      const value = getText(key, language);

      if (value !== key) {
        element.setAttribute("title", value);
      }
    });

    document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
      const key = element.dataset.i18nAria;
      const value = getText(key, language);

      if (value !== key) {
        element.setAttribute("aria-label", value);
      }
    });

    updateLanguageButton(language);

    setStoredLanguage(language);

    document.dispatchEvent(new Event("languagechange"));
  }

  function initTranslation() {
    const languageButton = document.getElementById("languageToggle");

    const savedLanguage = getStoredLanguage();

    const initialLanguage = translations[savedLanguage]
      ? savedLanguage
      : DEFAULT_LANGUAGE;

    applyLanguage(initialLanguage);

    if (!languageButton) return;

    languageButton.addEventListener("click", () => {
      const currentLanguage = document.documentElement.lang;

      const nextLanguage = currentLanguage === "en" ? "fa" : "en";

      applyLanguage(nextLanguage);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initTranslation);
  } else {
    initTranslation();
  }
})();
