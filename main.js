// این فایل قبلاً کاملاً خالی بود، یعنی هیچ‌کدام از موارد زیر (منوی موبایل،
// هایلایت لینک فعال، افکت هدر و دکمه‌های پروژه) کار نمی‌کردند.

// ==========================================================================
// ۱) گرفتن رفرنس عناصر مورد نیاز از HTML
// ==========================================================================
const menuIcon = document.getElementById('menu-icon');
const navbar = document.querySelector('.navbar');
const header = document.querySelector('.header');
const navLinks = document.querySelectorAll('.navbar a');
const sections = document.querySelectorAll('section[id]');

// ==========================================================================
// ۲) باز و بسته کردن منوی موبایل (همبرگری)
//    با کلیک روی آیکون، کلاس "active" روی navbar toggle می‌شود.
//    در style.css همین کلاس active باعث نمایش/مخفی شدن منو می‌شود.
// ==========================================================================
menuIcon.addEventListener('click', () => {
    navbar.classList.toggle('active');
});

// دسترسی‌پذیری: چون menu-icon یک <i> است نه <button>،
// با کیبورد (کلید Enter) هم باید قابل استفاده باشد.
menuIcon.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        navbar.classList.toggle('active');
    }
});

// وقتی کاربر روی یکی از لینک‌های منو در حالت موبایل کلیک می‌کند،
// منو باید خودش بسته شود (تجربه کاربری بهتر، وگرنه باز می‌ماند).
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navbar.classList.remove('active');
    });
});

// ==========================================================================
// ۳) افکت هدر هنگام اسکرول
//    وقتی صفحه بیش از ۵۰ پیکسل اسکرول شد، کلاس "sticky" اضافه می‌شود
//    که در CSS پس‌زمینه هدر را تیره‌تر و با سایه می‌کند.
// ==========================================================================
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('sticky');
    } else {
        header.classList.remove('sticky');
    }
});

// ==========================================================================
// ۴) هایلایت خودکار لینک بخشی که کاربر الان در آن اسکرول کرده
//    از IntersectionObserver استفاده شده چون نسبت به گوش‌دادن دستی به رویداد
//    scroll و محاسبه offsetTop هر بخش، هم بهینه‌تر است و هم کد تمیزتری دارد.
// ==========================================================================
const observerOptions = {
    root: null,
    // -50% از بالا یعنی وقتی وسط بخش از وسط صفحه رد شد آن را «فعال» در نظر بگیر
    rootMargin: '-50% 0px -50% 0px',
    threshold: 0
};

const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach(link => {
                link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
            });
        }
    });
}, observerOptions);

sections.forEach(section => sectionObserver.observe(section));

// ==========================================================================
// ۵) دکمه‌های "Review Project"
//    هر کارت پروژه یک data-link دارد (در index.html تعریف شده).
//    با کلیک روی دکمه، همان لینک در تب جدید باز می‌شود.
//    فقط کافیست مقدار data-link هر کارت را در HTML با آدرس واقعی دمو یا گیت‌هاب پروژه عوض کنی.
// ==========================================================================
document.querySelectorAll('.review-btn').forEach(button => {
    button.addEventListener('click', () => {
        const card = button.closest('.project-card');
        const link = card?.dataset.link;
        if (link) {
            window.open(link, '_blank', 'noopener,noreferrer');
        }
    });
});

// ==========================================================================
// ۶) سال جاری در فوتر
//    به‌جای نوشتن دستی سال در HTML (که هر سال باید دستی آپدیت شود)،
//    جاوااسکریپت خودش سال فعلی سیستم کاربر را می‌گذارد.
// ==========================================================================
const yearEl = document.getElementById('year');
if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
}
