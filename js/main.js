// تفعيل زر التمرير لأعلى
const scrollToTopBtn = document.getElementById('scroll-to-top');
const header = document.querySelector('header');

// إظهار أو إخفاء الزر بناءً على موضع التمرير وتغيير مظهر الهيدر
window.addEventListener('scroll', () => {
    // تفعيل زر التمرير لأعلى
    if (window.scrollY > 300) {
        scrollToTopBtn.classList.add('visible');
    } else {
        scrollToTopBtn.classList.remove('visible');
    }
    
    // تغيير مظهر الهيدر عند التمرير
    if (window.scrollY >= 50) {
        header.classList.add('active');
    } else {
        header.classList.remove('active');
    }
});

// التمرير لأعلى عند النقر على الزر
scrollToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// تحريك العناصر عند التمرير
const animateOnScroll = () => {
    const elements = document.querySelectorAll('.animate-on-scroll');
    
    elements.forEach(element => {
        const elementPosition = element.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        
        if (elementPosition < windowHeight - 100) {
            element.classList.add('animated');
        }
    });
};

// تفعيل التحريك عند التمرير
window.addEventListener('scroll', animateOnScroll);
window.addEventListener('load', animateOnScroll);

// إخفاء شاشة التحميل بعد تحميل الصفحة
window.addEventListener('load', () => {
    const preloader = document.querySelector('.preloader');
    preloader.classList.add('fade-out');
    
    // إضافة فئة التحريك للعناصر
    document.querySelectorAll('.div_text, .div_img, .boxs .box, .top_section, form, .soial_contact').forEach(element => {
        element.classList.add('animate-on-scroll');
    });
    
    // تفعيل التحريك
    animateOnScroll();
});

// فتح وإغلاق القائمة في الجوال
function Open_colose_Menu() {
    const links = document.getElementById('links');
    links.classList.toggle('active');
}