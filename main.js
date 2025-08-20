// إضافة وإزالة الكلاس active من الهيدر عند التمرير
let header = document.querySelector("header");
window.addEventListener("scroll", function () {
    if (window.scrollY > 0) {
        header.classList.add("active");
    } else {
        header.classList.remove("active");
    }
});

// فتح وإغلاق القائمة
function Open_colose_Menu() {
    let links = document.querySelector(".links");
    links.classList.toggle("active");
}

// تحريك العناصر عند التمرير
function animateOnScroll() {
    const elements = document.querySelectorAll('.animate-on-scroll');
    
    elements.forEach(element => {
        const elementPosition = element.getBoundingClientRect().top;
        const screenPosition = window.innerHeight / 1.2;
        
        if (elementPosition < screenPosition) {
            element.classList.add('animated');
        }
    });
}

// تطبيق تأثيرات التمرير على العناصر
window.addEventListener('DOMContentLoaded', function() {
    // إضافة الكلاس للعناصر التي سيتم تحريكها
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        section.querySelectorAll('.top_section, .boxs, .box, .project_box, .div_text, .div_img, form, .soial_contact').forEach(element => {
            element.classList.add('animate-on-scroll');
        });
    });
    
    // تشغيل التحريك عند التمرير
    window.addEventListener('scroll', animateOnScroll);
    animateOnScroll(); // تشغيل مرة واحدة عند تحميل الصفحة
    
    // إخفاء شاشة التحميل بعد اكتمال تحميل الصفحة
    setTimeout(function() {
        document.querySelector('.preloader').classList.add('fade-out');
    }, 1000);
});

// تأثير السلس عند النقر على روابط التنقل
document.querySelectorAll('header nav .links a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        // إغلاق القائمة في الهواتف
        document.querySelector('.links').classList.remove('active');
        
        // التمرير السلس إلى القسم
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            window.scrollTo({
                top: targetSection.offsetTop - 100,
                behavior: 'smooth'
            });
        }
    });
});

// تأثير الكتابة في قسم البطل
function typeEffect() {
    const text = document.querySelector('.hero .div_Text h2 span');
    if (!text) return;
    
    const originalText = text.textContent;
    text.textContent = '';
    
    let i = 0;
    const typing = setInterval(() => {
        if (i < originalText.length) {
            text.textContent += originalText.charAt(i);
            i++;
        } else {
            clearInterval(typing);
            setTimeout(() => {
                text.textContent = '';
                i = 0;
                setTimeout(typeEffect, 500);
            }, 2000);
        }
    }, 100);
}

// تشغيل تأثير الكتابة عند تحميل الصفحة
window.addEventListener('DOMContentLoaded', function() {
    setTimeout(typeEffect, 1500);
    
    // إضافة السنة الحالية في الفوتر
    document.getElementById('year').textContent = new Date().getFullYear();
});

// زر العودة للأعلى
const scrollTopBtn = document.querySelector('.scroll-top');

// إظهار أو إخفاء الزر بناءً على موضع التمرير
window.addEventListener('scroll', function() {
    if (window.scrollY > 300) {
        scrollTopBtn.classList.add('active');
    } else {
        scrollTopBtn.classList.remove('active');
    }
});

// التمرير إلى الأعلى عند النقر على الزر
scrollTopBtn.addEventListener('click', function() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});