const header = document.querySelector('.header');
const menuToggle = document.querySelector('#menuToggle');
const navbar = document.querySelector('#navbar');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('main section[id]');
const progressBar = document.querySelector('#scrollProgress');
const cursorDot = document.querySelector('.cursor-dot');
const cursorRing = document.querySelector('.cursor-ring');
const portraitStage = document.querySelector('#portraitStage');
const heroSection = document.querySelector('#home');
const heroBg = document.querySelector('.hero-bg');
const heroContent = document.querySelector('.hero-content');
const roleWord = document.querySelector('#roleWord');
const yearEl = document.querySelector('#year');
const pageLoader = document.querySelector('#pageLoader');
const mediaImages = document.querySelectorAll('.media-image');
const bgBlobs = Array.from(document.querySelectorAll('.bg-blob'));
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const langToggle = document.querySelector('#langToggle');
const metaDescription = document.querySelector('meta[name="description"]');
const originalTitle = document.title;
const originalDescription = metaDescription ? metaDescription.getAttribute('content') : '';

const roleWords = {
  fa: ['موبایل و وب', 'اپلیکیشن‌های مدرن', 'وب‌سایت‌های سریع'],
  en: ['mobile & web', 'modern apps', 'fast websites']
};

const enStrings = {
  __title: 'Haroon Omar | Mobile & Web Developer',
  __desc: 'Haroon Omar — mobile and web developer building modern, fast and user-friendly apps and websites.',
  'پرش به محتوای اصلی': 'Skip to main content',
  'هارون': 'Haroon',
  'عمر': 'Omar',
  'باز کردن منو': 'Open menu',
  'بستن منو': 'Close menu',
  'ناوبری اصلی': 'Main navigation',
  'هارون عمر — صفحه اصلی': 'Haroon Omar — Home page',
  'خانه': 'Home',
  'درباره من': 'About',
  'خدمات': 'Services',
  'مهارت‌ها': 'Skills',
  'نمونه‌کارها': 'Work',
  'تماس': 'Contact',
  'شروع پروژه': 'Start a project',
  'واتساپ': 'WhatsApp',
  'تلگرام': 'Telegram',
  'فیسبوک': 'Facebook',
  'ایمیل': 'Email',
  'آماده پذیرش پروژه‌های جدید': 'Open to new projects',
  'سلام، من': "Hi, I'm",
  'هارون عمر': 'Haroon Omar',
  'هستم': '',
  'برنامه‌نویس': 'Developer',
  'اپلیکیشن‌های موبایل و وب‌سایت‌های مدرن می‌سازم؛ از ایده و طراحی رابط کاربری تا توسعه، بهینه‌سازی عملکرد و تجربه‌ای روان برای کاربر.': 'I build modern mobile apps and websites — from ideas and UI design to development, performance optimization and smooth user experience.',
  'مشاوره رایگان': 'Free consultation',
  'مشاهده نمونه‌کارها': 'View my work',
  'اسکرول کنید': 'Scroll down',
  'توسعه‌دهنده‌ای که ایده را به': 'Turning ideas into',
  'محصول دیجیتال': 'digital products',
  'تبدیل می‌کند': '',
  'سال تجربه': 'Years of experience',
  'من هارون عمر هستم؛ برنامه‌نویسی که هم در دنیای موبایل کار می‌کند و هم وب‌سایت و وب‌اپلیکیشن می‌سازد.': "I'm Haroon Omar, a developer who builds mobile apps and modern websites.",
  'با حدود چهار سال تجربه، روی ساخت رابط‌های کاربری مدرن، اپلیکیشن‌های موبایل، وب‌سایت‌های واکنش‌گرا و بهینه‌سازی عملکرد تمرکز دارم. هدفم این است که محصول نهایی فقط خوب به نظر نرسد؛ سریع، پایدار و خوش‌ساخت هم باشد.': 'With around four years of experience, I focus on modern interfaces, mobile apps, responsive websites and performance optimization. My goal is for the final product to be fast, stable and well-built — not just good-looking.',
  'از مرحله طراحی UX/UI و معماری اولیه تا پیاده‌سازی، تست و تحویل نهایی، می‌توانم پروژه را از صفر تا انتشار همراهی کنم.': 'From UX/UI design and architecture to implementation, testing and final delivery, I can take a project from zero to launch.',
  'پروژه تحویل‌شده': 'Projects delivered',
  'تکنولوژی': 'Technologies',
  'خدمات من': 'My services',
  'از ایده تا انتشار، همراه': 'From idea to launch, with',
  'پروژه شما': 'your project',
  'خدماتی متمرکز بر کیفیت، سرعت و تجربه کاربری برای کسب‌وکارها و ایده‌های شخصی.': 'Quality-focused services for businesses and personal ideas, with speed and usability in mind.',
  'توسعه اپلیکیشن موبایل': 'Mobile app development',
  'ساخت اپلیکیشن‌های موبایل با Flutter و تجربه کاربری روان، واکنش‌گرا و مناسب Android و iOS.': 'Flutter mobile apps with smooth, responsive UX for Android and iOS.',
  'توسعه وب‌سایت و وب‌اپ': 'Website & web app development',
  'طراحی و پیاده‌سازی وب‌سایت‌های مدرن، سریع و ریسپانسیو با React، JavaScript و CSS.': 'Modern, fast and responsive websites built with React, JavaScript and CSS.',
  'طراحی رابط کاربری': 'UI/UX design',
  'ساخت UI/UX تمیز، مدرن و کاربرمحور که هم زیبا باشد و هم نرخ تبدیل و usability را بالا ببرد.': 'Clean, modern and user-centered UI/UX that looks great and improves conversion.',
  'بک‌اند و API': 'Backend & API',
  'طراحی و توسعه APIها و بخش‌های سمت سرور با Node.js برای اتصال داده‌ها و منطق کسب‌وکار.': 'API design and server-side development with Node.js for data and business logic.',
  'بهینه‌سازی و رفع باگ': 'Optimization & bug fixing',
  'بهبود سرعت، پایداری و تجربه کاربری پروژه‌های موجود، همراه با رفع مشکلات فنی و بازطراحی لازم.': 'Improving speed, stability and UX for existing projects, plus technical fixes and redesigns.',
  'نگهداری و پشتیبانی': 'Maintenance & support',
  'پشتیبانی پس از تحویل، رفع خطا، به‌روزرسانی و توسعه تدریجی پروژه بر اساس بازخورد کاربران.': 'Post-launch support, bug fixes, updates and iterative development based on user feedback.',
  'مهارت‌های فنی': 'Technical skills',
  'ابزارهایی که با آن‌ها': 'Tools I use to',
  'محصول می‌سازم': 'build products',
  'توسعه موبایل': 'Mobile development',
  'توسعه وب': 'Web development',
  'پروژه‌هایی که با': 'Projects built with',
  'علاقه و دقت': 'care and precision',
  'ساخته شده‌اند': '',
  'نمونه‌هایی از وب‌اپلیکیشن‌ها و وب‌سایت‌های دمو که ساخته‌ام؛ برای مشاهده روی هر کارت کلیک کنید.': 'A selection of web apps and demo websites I have built — click any card to view it.',
  'وب‌اپلیکیشن': 'Web app',
  'اپلیکیشن موبایل': 'Mobile app',
  'طراحی UI/UX': 'UI/UX Design',
  'وب‌سایت': 'Website',
  'رابط کاربری مدرن و واکنش‌گرا برای یک محصول دیجیتال.': 'A modern, responsive interface for a digital product.',
  'تجربه کاربری روان برای اپلیکیشن موبایل با Flutter.': 'A smooth mobile app experience built with Flutter.',
  'طراحی رابط کاربری تمیز و مدرن برای ایده‌های خلاقانه.': 'Clean, modern UI design for creative ideas.',
  'وب‌سایت ریسپانسیو با تمرکز بر سرعت و خوانایی محتوا.': 'A responsive website focused on speed and readable content.',
  'ساخت تجربه تعاملی و بصری جذاب برای کاربران موبایل.': 'Building an engaging visual experience for mobile users.',
  'توسعه یک محصول دیجیتال کامل از ایده تا اجرا.': 'Taking a complete digital product from idea to execution.',
  'وب‌اپلیکیشن + PWA': 'Web app + PWA',
  'ترمینال مسافربری جدید هرات': 'New Herat Bus Terminal',
  'سامانه رزرو آنلاین بلیت موتر با پنل مدیریت شرکت‌ها، نوبت موترها، انتخاب چوکی و تبلیغات — ساخته‌شده با JavaScript، Firebase و Tailwind.': 'Online bus ticket booking system with company admin panel, bus scheduling, seat selection and ads — built with JavaScript, Firebase and Tailwind.',
  'وب‌اپلیکیشن مالی': 'Finance web app',
  'ماشین‌حساب ترید': 'Trading Calculator',
  'ماشین‌حساب حرفه‌ای ترید با قیمت زنده، محاسبه لات و لوریج، چارت، ژورنال معاملات و اخبار بازار — فارسی و راست‌چین.': 'Professional trading calculator with live prices, lot & leverage calculation, chart, trade journal and market news — in Persian (RTL).',
  'وب‌اپلیکیشن خصوصی': 'Private web app',
  'حسابداری شرکت ساختمانی': 'Construction Company Accounting',
  'سامانه حسابداری پروژه‌های ساختمانی: حساب اشخاص، مصارف، حاضری هفتگی و چت‌بات صوتی فارسی. برنامه خصوصی است و ورود لازم دارد.': 'Accounting system for construction projects: personal ledgers, expenses, weekly attendance and a Persian voice chatbot. Private app — login required.',
  'وب‌سایت دمو': 'Demo website',
  'شفاخانه سلامت فردا': 'Salamat Farda Hospital',
  'وب‌سایت دمو برای شفاخانه: معرفی بخش‌ها و داکترها، خدمات درمانی و درخواست نوبت — فارسی و انگلیسی.': 'Demo hospital website: departments & doctors, medical services and appointment requests — in Persian and English.',
  'رستورانت رویال فود': 'Royal Food Restaurant',
  'وب‌سایت دمو برای رستورانت: منوی غذا، گالری و رزرو میز با طراحی گرم و اشتهابرانگیز — فارسی و انگلیسی.': 'Demo restaurant website: food menu, gallery and table reservation with a warm, appetizing design — in Persian and English.',
  'تالار زرین': 'Zarrin Hall & Hotel',
  'وب‌سایت دمو برای تالار و هوتل لوکس: سالن‌ها، خدمات مجالس و رزرو با طراحی طلایی و مشکی — فارسی و انگلیسی.': 'Demo luxury hall & hotel website: halls, event services and booking in a gold-and-black design — in Persian and English.',
  'مشاهده پروژه': 'View project',
  'تماس با من': 'Contact me',
  'بیایید پروژه بعدی شما را': "Let's build your next",
  'بسازیم': 'project',
  'چه یک اپلیکیشن موبایل می‌خواهید، چه یک وب‌سایت حرفه‌ای یا بازطراحی محصول فعلی؛ پیام بدهید تا درباره جزئیات و زمان‌بندی صحبت کنیم.': 'Whether you need a mobile app, a professional website or a redesign, send a message to discuss details and timeline.',
  'نام شما': 'Your name',
  'نوع پروژه': 'Project type',
  'پیام شما': 'Your message',
  'نام و نام خانوادگی': 'Full name',
  'درباره پروژه، بودجه تقریبی یا زمان‌بندی دلخواه توضیح دهید...': 'Tell me about your project, rough budget or preferred timeline...',
  'انتخاب کنید': 'Select',
  'وب‌اپلیکیشن': 'Web app',
  'بازطراحی یا بهینه‌سازی': 'Redesign or optimization',
  'سایر': 'Other',
  'ارسال پیام': 'Send message',
  'هارون عمر — تمامی حقوق محفوظ است.': 'Haroon Omar — All rights reserved.',
  'بازگشت به بالا': 'Back to top',
  'پرتره هارون عمر': 'Haroon Omar portrait',
  'لینک این پروژه هنوز تنظیم نشده است': 'This project link is not set yet'
};

let currentLang = 'fa';
try {
  const savedLang = localStorage.getItem('portfolio-lang');
  const browserLang = (navigator.language || 'fa').toLowerCase();
  currentLang = savedLang || (browserLang.startsWith('en') ? 'en' : 'fa');
} catch (error) {
  currentLang = 'fa';
}
if (currentLang !== 'fa' && currentLang !== 'en') {
  currentLang = 'fa';
}

const originalTextNodes = new WeakMap();
const originalAttrs = new WeakMap();
let originalsCaptured = false;

function preserveAffixes(original, replacement) {
  const leading = original.match(/^\s*/)[0];
  const trailing = original.match(/\s*$/)[0];
  return `${leading}${replacement}${trailing}`;
}

function captureOriginals() {
  if (originalsCaptured) return;
  originalsCaptured = true;

  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    originalTextNodes.set(walker.currentNode, walker.currentNode.nodeValue);
  }

  document.querySelectorAll('[aria-label],[placeholder],[alt],[title]').forEach(element => {
    const stored = {};
    ['aria-label', 'placeholder', 'alt', 'title'].forEach(attr => {
      if (element.hasAttribute(attr)) stored[attr] = element.getAttribute(attr);
    });
    originalAttrs.set(element, stored);
  });
}

function translateTextNodes(lang) {
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    const original = originalTextNodes.get(node);
    if (original === undefined) continue;

    const trimmed = original.trim();
    if (!trimmed) continue;
    if (node.parentElement && node.parentElement.hasAttribute('data-counter')) continue;

    if (lang === 'fa') {
      node.nodeValue = original;
      continue;
    }

    const english = enStrings[trimmed];
    node.nodeValue = english === undefined ? original : preserveAffixes(original, english);
  }
}

function translateAttributes(lang) {
  document.querySelectorAll('[aria-label],[placeholder],[alt],[title]').forEach(element => {
    const stored = originalAttrs.get(element);
    if (!stored) return;

    Object.keys(stored).forEach(attr => {
      const original = stored[attr];
      const english = lang === 'en' ? enStrings[original] : undefined;
      element.setAttribute(attr, english === undefined ? original : english);
    });
  });
}

function t(key) {
  return currentLang === 'en' && enStrings[key] !== undefined ? enStrings[key] : key;
}

function applyLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'fa' ? 'rtl' : 'ltr';

  captureOriginals();
  translateTextNodes(lang);
  translateAttributes(lang);

  document.title = lang === 'en' ? enStrings.__title : originalTitle;
  if (metaDescription) {
    metaDescription.setAttribute('content', lang === 'en' ? enStrings.__desc : originalDescription);
  }

  if (langToggle) {
    langToggle.textContent = lang === 'en' ? 'فارسی' : 'English';
  }

  if (roleWord) {
    roleWord.textContent = roleWords[lang][currentRoleIndex];
  }

  menuToggle.setAttribute('aria-label', isMenuOpen ? t('بستن منو') : t('باز کردن منو'));

  try {
    localStorage.setItem('portfolio-lang', lang);
  } catch (error) {
    // storage may be unavailable
  }
}

let lastScrollY = window.scrollY;
let isMenuOpen = false;
let currentRoleIndex = 0;

if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

function markMediaLoaded(image) {
  const shell = image.closest('.media-shell');
  if (shell) {
    shell.classList.add('is-loaded');
  }
}

mediaImages.forEach(image => {
  if (image.complete) {
    markMediaLoaded(image);
    return;
  }

  image.addEventListener('load', () => markMediaLoaded(image), { once: true });
  image.addEventListener('error', () => markMediaLoaded(image), { once: true });
});

let loaderHidden = false;
function hidePageLoader() {
  if (loaderHidden) return;
  loaderHidden = true;

  if (pageLoader) {
    pageLoader.classList.add('is-hidden');
    window.setTimeout(() => pageLoader.remove(), 700);
  }

  observeReveals();
}

window.addEventListener('load', () => window.setTimeout(hidePageLoader, 120));
window.setTimeout(hidePageLoader, 2800);

function setMenuOpen(open) {
  isMenuOpen = open;
  menuToggle.classList.toggle('is-open', open);
  navbar.classList.toggle('is-open', open);
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? t('بستن منو') : t('باز کردن منو'));
}

menuToggle.addEventListener('click', () => setMenuOpen(!isMenuOpen));

if (langToggle) {
  langToggle.addEventListener('click', () => {
    applyLanguage(currentLang === 'fa' ? 'en' : 'fa');
  });
}

navLinks.forEach(link => {
  link.addEventListener('click', () => setMenuOpen(false));
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && isMenuOpen) {
    setMenuOpen(false);
    menuToggle.focus();
  }
});

document.addEventListener('click', event => {
  if (!isMenuOpen) return;
  if (!header.contains(event.target)) {
    setMenuOpen(false);
  }
});

function updateHeaderAndProgress() {
  const scrollY = window.scrollY;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const progress = maxScroll > 0 ? (scrollY / maxScroll) * 100 : 0;

  if (progressBar) {
    progressBar.style.width = `${progress}%`;
  }

  header.classList.toggle('is-scrolled', scrollY > 40);

  if (!prefersReducedMotion) {
    const scrollingDown = scrollY > lastScrollY && scrollY > 180;
    const scrollingUp = scrollY < lastScrollY;

    if (scrollingDown && !isMenuOpen) {
      header.classList.add('is-hidden');
    } else if (scrollingUp || scrollY <= 120 || isMenuOpen) {
      header.classList.remove('is-hidden');
    }
  }

  lastScrollY = scrollY;
}

window.addEventListener('scroll', updateHeaderAndProgress, { passive: true });
window.addEventListener('resize', updateHeaderAndProgress);
updateHeaderAndProgress();

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;

    const delay = entry.target.dataset.delay || 0;
    entry.target.style.setProperty('--reveal-delay', `${delay}ms`);
    entry.target.classList.add('is-visible');
    revealObserver.unobserve(entry.target);
  });
}, {
  root: null,
  rootMargin: '0px 0px -8% 0px',
  threshold: 0
});

let revealsObserved = false;
function observeReveals() {
  if (revealsObserved) return;
  revealsObserved = true;
  document.querySelectorAll('.reveal').forEach(element => revealObserver.observe(element));
}

const activeSectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;

    const id = entry.target.getAttribute('id');
    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
    });
  });
}, {
  root: null,
  rootMargin: '-42% 0px -52% 0px',
  threshold: 0
});

sections.forEach(section => activeSectionObserver.observe(section));

function animateCounter(counter) {
  const target = Number(counter.dataset.counter || 0);
  const duration = 1400;
  const start = performance.now();
  let frameId;

  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    counter.textContent = Math.round(target * eased);

    if (progress < 1) {
      frameId = requestAnimationFrame(tick);
    }
  }

  frameId = requestAnimationFrame(tick);
  counter.dataset.animationId = frameId;
}

const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    const counter = entry.target;
    const existingAnimation = counter.dataset.animationId;

    if (existingAnimation) {
      cancelAnimationFrame(Number(existingAnimation));
      delete counter.dataset.animationId;
    }

    if (entry.isIntersecting) {
      animateCounter(counter);
    } else {
      counter.textContent = '0';
    }
  });
}, {
  threshold: 0.5
});

document.querySelectorAll('[data-counter]').forEach(counter => counterObserver.observe(counter));

const skillObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    entry.target.classList.toggle('is-visible', entry.isIntersecting);
  });
}, {
  threshold: 0.25
});

document.querySelectorAll('.skill-item').forEach(item => skillObserver.observe(item));

document.querySelectorAll('.project-link').forEach(button => {
  const link = button.dataset.link;

  if (!link || link.includes('YOUR_PROJECT_LINK')) {
    button.disabled = true;
    button.classList.add('is-disabled');
    button.title = 'لینک این پروژه هنوز تنظیم نشده است';
    return;
  }

  button.addEventListener('click', () => {
    window.open(link, '_blank', 'noopener,noreferrer');
  });
});

if (roleWord && !prefersReducedMotion) {
  setInterval(() => {
    roleWord.classList.add('is-swapping');

    setTimeout(() => {
      const words = roleWords[currentLang];
      currentRoleIndex = (currentRoleIndex + 1) % words.length;
      roleWord.textContent = words[currentRoleIndex];
      roleWord.classList.remove('is-swapping');
    }, 280);
  }, 3000);
}

function lerp(start, end, amount) {
  return start + (end - start) * amount;
}

let mouseX = window.innerWidth / 2;
let mouseY = window.innerHeight / 2;
let ringX = mouseX;
let ringY = mouseY;
let cursorAnimating = false;

if (finePointer && !prefersReducedMotion) {
  document.body.classList.add('has-custom-cursor');

  function animateCursor() {
    ringX = lerp(ringX, mouseX, 0.16);
    ringY = lerp(ringY, mouseY, 0.16);
    cursorRing.style.left = `${ringX}px`;
    cursorRing.style.top = `${ringY}px`;

    if (Math.abs(mouseX - ringX) > 0.1 || Math.abs(mouseY - ringY) > 0.1) {
      requestAnimationFrame(animateCursor);
    } else {
      cursorAnimating = false;
    }
  }

  function scheduleCursor() {
    if (!cursorAnimating) {
      cursorAnimating = true;
      requestAnimationFrame(animateCursor);
    }
  }

  document.addEventListener('mousemove', event => {
    mouseX = event.clientX;
    mouseY = event.clientY;
    cursorDot.style.left = `${mouseX}px`;
    cursorDot.style.top = `${mouseY}px`;
    scheduleCursor();
  }, { passive: true });

  document.querySelectorAll('a, button, input, select, textarea, .service-card, .project-card').forEach(element => {
    element.addEventListener('mouseenter', () => cursorRing.classList.add('is-hover'));
    element.addEventListener('mouseleave', () => cursorRing.classList.remove('is-hover'));
  });
}

function attachTilt(element, maxRotate = 8) {
  if (!finePointer || prefersReducedMotion) return;

  element.addEventListener('mousemove', event => {
    if (element.classList.contains('reveal') && !element.classList.contains('is-visible')) return;

    const rect = element.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    element.style.transition = 'transform .12s ease-out';
    element.style.transform = `perspective(1000px) rotateX(${(-y * maxRotate).toFixed(2)}deg) rotateY(${(x * maxRotate).toFixed(2)}deg) translateY(-4px)`;
  });

  element.addEventListener('mouseleave', () => {
    if (element.classList.contains('reveal') && !element.classList.contains('is-visible')) return;

    element.style.transition = 'transform .6s cubic-bezier(.22,1,.36,1)';
    element.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)';
  });
}

document.querySelectorAll('.tilt-card').forEach(card => attachTilt(card, 7));
document.querySelectorAll('.project-card').forEach(card => attachTilt(card, 6));

if (portraitStage && finePointer && !prefersReducedMotion) {
  portraitStage.addEventListener('mousemove', event => {
    const rect = portraitStage.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    portraitStage.style.transition = 'transform .18s ease-out';
    portraitStage.style.transform = `rotateX(${(-y * 10).toFixed(2)}deg) rotateY(${(x * 12).toFixed(2)}deg)`;
  });

  portraitStage.addEventListener('mouseleave', () => {
    portraitStage.style.transition = 'transform .8s cubic-bezier(.22,1,.36,1)';
    portraitStage.style.transform = 'rotateX(0deg) rotateY(0deg)';
  });
}

function applyScrollEffects() {
  if (prefersReducedMotion || !heroSection) return;

  const rect = heroSection.getBoundingClientRect();
  const heroProgress = Math.min(Math.max(-rect.top / window.innerHeight, 0), 1);

  if (heroBg) {
    heroBg.style.transform = `translate3d(0, ${heroProgress * 90}px, 0)`;
  }

  if (heroContent) {
    heroContent.style.opacity = String(1 - heroProgress * 0.32);
    heroContent.style.transform = `translate3d(0, ${heroProgress * -28}px, 0)`;
  }

  if (portraitStage && !portraitStage.matches(':hover')) {
    portraitStage.style.transform = `rotateX(${heroProgress * 5}deg) rotateY(${heroProgress * -5}deg)`;
  }
}

window.addEventListener('scroll', applyScrollEffects, { passive: true });
window.addEventListener('resize', applyScrollEffects);
applyScrollEffects();

const bgState = bgBlobs.map(() => ({ x: 0, y: 0, s: 1, o: 0 }));
let bgTarget = bgBlobs.map(() => ({ x: 0, y: 0, s: 1, o: 0 }));
let bgAnimating = false;

function getBgSectionFocus() {
  const viewportCenter = window.scrollY + window.innerHeight * 0.5;
  let bestIndex = 0;
  let bestDistance = Infinity;

  sections.forEach((section, index) => {
    const rect = section.getBoundingClientRect();
    const sectionCenter = window.scrollY + rect.top + rect.height * 0.5;
    const distance = Math.abs(sectionCenter - viewportCenter);
    if (distance < bestDistance) {
      bestDistance = distance;
      bestIndex = index;
    }
  });

  return (bestIndex - 2.5) / 2.5;
}

function computeBgTargets() {
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const progress = maxScroll > 0 ? window.scrollY / maxScroll : 0;
  const focus = getBgSectionFocus();

  return [
    { x: -14 + progress * 30 + focus * 7, y: -22 + progress * 18, s: 1 + progress * 0.14, o: 0.5 + focus * 0.05 },
    { x: 14 - progress * 28 - focus * 7, y: 24 - progress * 16, s: 1.1 - progress * 0.1, o: 0.44 - focus * 0.04 },
    { x: -8 + progress * 10, y: 66 - progress * 42 - focus * 4, s: 1 + progress * 0.2, o: 0.3 + focus * 0.06 }
  ];
}

function applyBgFrame() {
  let settled = true;

  bgBlobs.forEach((blob, index) => {
    const current = bgState[index];
    const target = bgTarget[index] || { x: 0, y: 0, s: 1, o: 0 };

    ['x', 'y', 's', 'o'].forEach(key => {
      current[key] += (target[key] - current[key]) * 0.09;
      if (Math.abs(target[key] - current[key]) > 0.03) settled = false;
    });

    blob.style.transform = `translate3d(${current.x}vw, ${current.y}vh, 0) scale(${current.s})`;
    blob.style.opacity = current.o;
  });

  if (settled) {
    bgBlobs.forEach((blob, index) => {
      const target = bgTarget[index] || { x: 0, y: 0, s: 1, o: 0 };
      bgState[index] = { ...target };
      blob.style.transform = `translate3d(${target.x}vw, ${target.y}vh, 0) scale(${target.s})`;
      blob.style.opacity = target.o;
    });
    bgAnimating = false;
  } else {
    requestAnimationFrame(applyBgFrame);
  }
}

function updateBgTargets() {
  if (prefersReducedMotion) {
    bgBlobs.forEach(blob => { blob.style.opacity = '0.16'; });
    return;
  }

  bgTarget = computeBgTargets();
  if (!bgAnimating) {
    bgAnimating = true;
    requestAnimationFrame(applyBgFrame);
  }
}

function resetBg() {
  const targets = computeBgTargets();
  bgTarget = targets;

  bgBlobs.forEach((blob, index) => {
    const target = targets[index] || { x: 0, y: 0, s: 1, o: 0 };
    bgState[index] = { ...target };
    blob.style.transform = `translate3d(${target.x}vw, ${target.y}vh, 0) scale(${target.s})`;
    blob.style.opacity = target.o;
  });
}

resetBg();
window.addEventListener('scroll', updateBgTargets, { passive: true });
window.addEventListener('resize', () => { resetBg(); updateBgTargets(); });

applyLanguage(currentLang);
