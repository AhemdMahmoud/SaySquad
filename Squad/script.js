// Theme Toggle Functionality
const themeToggle = document.getElementById('themeToggle');
const body = document.body;

// Booking Modal Functionality
const bookingModal = document.getElementById('bookingModal');

// Language Toggle Functionality
const langToggle = document.getElementById('langToggle');
const htmlEl = document.documentElement;

// Canvas Animation
const canvas = document.getElementById('backgroundCanvas');
const ctx = canvas.getContext('2d');
const particles = [];
const particleCount = 100;

const translations = {
    en: {
        nav_logo: "SaySquad",
        nav_home: "Home",
        nav_why: "Why Learn",
        nav_testimonials: "Testimonials",
        nav_pricing: "Pricing",
        nav_demo: "Demo",
        nav_contact: "Contact",
        nav_courses: "Our Courses",
        hero_title_container: "Master English with SaySquad",
        hero_title_part1: "Master English with ",
        hero_title_part2: "SaySquad",
        hero_subtitle: "Your journey to fluent English starts with one click. Join our community and let's write your success story!",
        hero_button_book: "Book a Free Session to Specify Your English Level",
        hero_button_demo: "Try Free Demo",
        promo_offer_title: "🎉 Limited Time Offer!",
        promo_offer_text: "Get <span class='highlight'>50% off</span> your first month",
        promo_teacher_title: "Teacher of the Month",
        promo_teacher_name: "Sarah Johnson - 4.9⭐",
        promo_button: "Claim Your Discount",
        why_title: "Why Learn English with SaySquad?",
        feature1_title: "Expert Native Tutors",
        feature1_text: "Learn from certified native English speakers with years of teaching experience.",
        feature2_title: "Flexible Scheduling",
        feature2_text: "Book lessons 24/7 with tutors available in all time zones.",
        feature3_title: "Personalized Learning",
        feature3_text: "Customized curriculum based on your goals and current level.",
        feature4_title: "Proven Results",
        feature4_text: "95% of our students improve their English level within 3 months.",
        testimonials_title: "What Our Students Say",
        testimonial1_text: '"SaySquad helped me gain confidence in speaking English. My tutor was amazing and the lessons were always engaging!"',
        testimonial1_name: "Maria Santos",
        testimonial1_detail: "Brazil • Intermediate Level",
        testimonial2_text: '"The personalized approach made all the difference. I went from basic to advanced in just 6 months!"',
        testimonial2_name: "Ahmed Hassan",
        testimonial2_detail: "Egypt • Advanced Level",
        testimonial3_text: '"Best investment I\'ve made for my career. The business English course opened so many opportunities!"',
        testimonial3_name: "Yuki Tanaka",
        testimonial3_detail: "Japan • Business English",
        pricing_title: "Choose Your Plan",
        plan1_title: "Starter",
        plan_period: "/month",
        plan1_feature1: "4 lessons per month",
        plan1_feature2: "Basic materials",
        plan1_feature3: "Email support",
        plan1_feature4: "Progress tracking",
        plan_button: "Get Started",
        plan_badge: "Most Popular",
        plan2_title: "Pro",
        plan2_feature1: "8 lessons per month",
        plan2_feature2: "Premium materials",
        plan2_feature3: "Priority support",
        plan2_feature4: "Advanced tracking",
        plan2_feature5: "Group sessions",
        plan3_title: "Premium",
        plan3_feature1: "12 lessons per month",
        plan3_feature2: "All materials",
        plan3_feature3: "24/7 support",
        plan3_feature4: "Full tracking",
        plan3_feature5: "Private sessions",
        plan3_feature6: "Certificate",
        demo_title: "Try a Free Demo Lesson",
        demo_video_text: "Watch our intro video",
        demo_form_title: "Book Your Free Trial",
        form_name_placeholder: "Your Name",
        form_email_placeholder: "Email Address",
        form_level_placeholder: "Select Your Level",
        form_level_beginner: "Beginner",
        form_level_intermediate: "Intermediate",
        form_level_advanced: "Advanced",
        form_goals_placeholder: "Tell us about your goals (optional)",
        demo_form_button: "Get Free Trial",
        contact_title: "Contact & FAQ",
        contact_info_title: "Get in Touch",
        contact_email_title: "Email",
        contact_phone_title: "Phone",
        contact_hours_title: "Support Hours",
        contact_hours_text: "24/7 Available",
        faq_title: "Frequently Asked Questions",
        faq1_question: "How do I choose the right tutor?",
        faq1_answer: "You can browse tutor profiles, read reviews, and even schedule a free consultation to find the perfect match for your learning style.",
        faq2_question: "What if I need to cancel a lesson?",
        faq2_answer: "You can cancel up to 24 hours before your lesson without any charges. Late cancellations may incur a small fee.",
        faq3_question: "Do you offer group lessons?",
        faq3_answer: "Yes! We offer both individual and group lessons. Group lessons are a great way to practice with other students and reduce costs.",
        footer_logo: "SaySquad",
        footer_tagline: "Empowering students worldwide to speak English with confidence.",
        footer_links_title: "Quick Links",
        footer_support_title: "Support",
        footer_help: "Help Center",
        footer_privacy: "Privacy Policy",
        footer_terms: "Terms of Service",
        footer_newsletter_title: "Newsletter",
        footer_newsletter_text: "Stay updated with our latest offers and tips!",
        footer_subscribe_button: "Subscribe",
        footer_copyright: "&copy; 2024 SaySquad English Learning. All rights reserved.",
        booking_title: "Book Your Lesson",
        booking_tutor_label: "Select Tutor",
        booking_tutor_placeholder: "Choose a tutor",
        booking_date_label: "Select Date",
        booking_time_label: "Select Time",
        booking_time_placeholder: "Choose time",
        booking_type_label: "Lesson Type",
        booking_type_placeholder: "Select lesson type",
        booking_button: "Confirm Booking",
        courses_title: "Our Courses",
        courses_subtitle: "Choose the course that will help you achieve your dream in the right way!",
        course1_title: "3in1 Course",
        course1_desc: "A comprehensive course to master English from scratch.",
        modal3in1_title: "3IN1 Program",
        modal3in1_p1: "The first special private program from SaySquad will help you speak English fluently from zero.",
        modal3in1_p2: "The program is suitable for those who want to practice English every day in different ways, through:",
        modal3in1_feature1_title: "Group Sessions",
        modal3in1_feature1_desc: "Practice with other students to break the fear barrier and speak confidently, with 8 interactive sessions monthly, where each session is interactive and lively.",
        modal3in1_feature2_title: "Private Sessions",
        modal3in1_feature2_desc: "Our goal is practice and more practice. We offer you 30 minutes of private lessons monthly with the coach to talk about any topic you like from your daily life.",
        modal3in1_feature3_title: "American Accent",
        modal3in1_feature3_desc: "The American accent is like a superpower in the job market and will distinguish you. Our goal is to improve your accent clearly through 4 monthly tasks. In each session or task, you will receive detailed feedback on the points you need to work on, presence and attendance.",
        modal3in1_p3: "With SaySquad guarantee, you can assess your level for free now or if you have booked 8 levels.",
        modal_book_button: "Book a Free Assessment",
    },
    ar: {
        nav_logo: "سي سكواد",
        nav_home: "الرئيسية",
        nav_why: "لماذا تتعلم؟",
        nav_testimonials: "الشهادات",
        nav_pricing: "الأسعار",
        nav_demo: "تجربة",
        nav_contact: "اتصل بنا",
        nav_courses: "دوراتنا",
        hero_title_container: "أتقن الإنجليزية مع SaySquad",
        hero_title_part1: "أتقن الإنجليزية مع ",
        hero_title_part2: "SaySquad",
        hero_subtitle: "رحلتك لإتقان اللغة الإنجليزية تبدأ بنقرة واحدة. انضم إلى مجتمعنا ولنكتب قصة نجاحك!",
        hero_button_book: "احجز جلستك المجانية لتحديد مستوى اللغة الإنجليزية اليوم!",
        hero_button_demo: "جرب نسخة تجريبية",
        promo_offer_title: "🎉 عرض لفترة محدودة!",
        promo_offer_text: "احصل على <span class='highlight'>خصم 50٪</span> على شهرك الأول",
        promo_teacher_title: "مدرس الشهر",
        promo_teacher_name: "سارة جونسون - 4.9⭐",
        promo_button: "احصل على الخصم",
        why_title: "لماذا تتعلم الإنجليزية مع سي سكواد؟",
        feature1_title: "مدرسون خبراء لغتهم الأم",
        feature1_text: "تعلم من متحدثين أصليين معتمدين لديهم سنوات من الخبرة في التدريس.",
        feature2_title: "جدولة مرنة",
        feature2_text: "احجز الدروس على مدار الساعة طوال أيام الأسبوع مع مدرسين متاحين في جميع المناطق الزمنية.",
        feature3_title: "تعلم شخصي",
        feature3_text: "منهج مخصص بناءً على أهدافك ومستواك الحالي.",
        feature4_title: "نتائج مثبتة",
        feature4_text: "95٪ من طلابنا يحسنون مستواهم في اللغة الإنجليزية في غضون 3 أشهر.",
        testimonials_title: "ماذا يقول طلابنا",
        testimonial1_text: '"ساعدني سي سكواد على اكتساب الثقة في التحدث باللغة الإنجليزية. كان مدرسي رائعًا وكانت الدروس دائمًا جذابة!"',
        testimonial1_name: "ماريا سانتوس",
        testimonial1_detail: "البرازيل • المستوى المتوسط",
        testimonial2_text: '"النهج المخصص أحدث فرقًا كبيرًا. انتقلت من المستوى الأساسي إلى المتقدم في 6 أشهر فقط!"',
        testimonial2_name: "أحمد حسن",
        testimonial2_detail: "مصر • المستوى المتقدم",
        testimonial3_text: '"أفضل استثمار قمت به في مسيرتي المهنية. دورة اللغة الإنجليزية للأعمال فتحت لي الكثير من الفرص!"',
        testimonial3_name: "يوكي تاناكا",
        testimonial3_detail: "اليابان • اللغة الإنجليزية للأعمال",
        pricing_title: "اختر خطتك",
        plan1_title: "مبتدئ",
        plan_period: "/شهريا",
        plan1_feature1: "4 دروس في الشهر",
        plan1_feature2: "مواد أساسية",
        plan1_feature3: "دعم عبر البريد الإلكتروني",
        plan1_feature4: "تتبع التقدم",
        plan_button: "ابدأ الآن",
        plan_badge: "الأكثر شيوعًا",
        plan2_title: "محترف",
        plan2_feature1: "8 دروس في الشهر",
        plan2_feature2: "مواد مميزة",
        plan2_feature3: "دعم ذو أولوية",
        plan2_feature4: "تتبع متقدم",
        plan2_feature5: "جلسات جماعية",
        plan3_title: "مميز",
        plan3_feature1: "12 درسًا في الشهر",
        plan3_feature2: "جميع المواد",
        plan3_feature3: "دعم على مدار الساعة",
        plan3_feature4: "تتبع كامل",
        plan3_feature5: "جلسات خاصة",
        plan3_feature6: "شهادة",
        demo_title: "جرب درسًا تجريبيًا مجانيًا",
        demo_video_text: "شاهد الفيديو التعريفي",
        demo_form_title: "احجز تجربتك المجانية",
        form_name_placeholder: "اسمك",
        form_email_placeholder: "البريد الإلكتروني",
        form_level_placeholder: "اختر مستواك",
        form_level_beginner: "مبتدئ",
        form_level_intermediate: "متوسط",
        form_level_advanced: "متقدم",
        form_goals_placeholder: "أخبرنا عن أهدافك (اختياري)",
        demo_form_button: "احصل على التجربة المجانية",
        contact_title: "اتصل بنا والأسئلة الشائعة",
        contact_info_title: "ابقى على تواصل",
        contact_email_title: "البريد الإلكتروني",
        contact_phone_title: "الهاتف",
        contact_hours_title: "ساعات الدعم",
        contact_hours_text: "متاح 24/7",
        faq_title: "الأسئلة المتداولة",
        faq1_question: "كيف أختار المدرس المناسب؟",
        faq1_answer: "يمكنك تصفح ملفات المدرسين وقراءة المراجعات وحتى تحديد موعد لاستشارة مجانية للعثور على أفضل تطابق لأسلوب تعلمك.",
        faq2_question: "ماذا لو احتجت إلى إلغاء درس؟",
        faq2_answer: "يمكنك الإلغاء قبل 24 ساعة من الدرس دون أي رسوم. قد تترتب على الإلغاءات المتأخرة رسوم بسيطة.",
        faq3_question: "هل تقدمون دروسًا جماعية؟",
        faq3_answer: "نعم! نحن نقدم دروسًا فردية وجماعية. تعد الدروس الجماعية طريقة رائعة للممارسة مع الطلاب الآخرين وتقليل التكاليف.",
        footer_logo: "سي سكواد",
        footer_tagline: "تمكين الطلاب في جميع أنحاء العالم من التحدث باللغة الإنجليزية بثقة.",
        footer_links_title: "روابط سريعة",
        footer_support_title: "الدعم",
        footer_help: "مركز المساعدة",
        footer_privacy: "سياسة الخصوصية",
        footer_terms: "شروط الخدمة",
        footer_newsletter_title: "النشرة الإخبارية",
        footer_newsletter_text: "ابق على اطلاع بآخر عروضنا ونصائحنا!",
        footer_subscribe_button: "اشترك",
        footer_copyright: "© 2024 سي سكواد لتعلم اللغة الإنجليزية. جميع الحقوق محفوظة.",
        booking_title: "احجز درسك",
        booking_tutor_label: "اختر المدرس",
        booking_tutor_placeholder: "اختر مدرسًا",
        booking_date_label: "اختر التاريخ",
        booking_time_label: "اختر الوقت",
        booking_time_placeholder: "اختر الوقت",
        booking_type_label: "نوع الدرس",
        booking_type_placeholder: "اختر نوع الدرس",
        booking_button: "تأكيد الحجز",
        courses_title: "كورساتنا",
        courses_subtitle: "اختار الكورس اللي يوصلك لحلمك بالطريقة الصح!",
        course1_title: "كورس 3in1",
        course1_desc: "كورس شامل لإتقان اللغة الإنجليزية من الصفر.",
        modal3in1_title: "برنامج 3IN1",
        modal3in1_p1: "أول برنامج حصري خاص من سيسكواد هيساعدك تتكلم English بطلاقة من الصفر.",
        modal3in1_p2: "البرنامج مكون من 16 مستوى بتمارس فيهم الإنجليزي كل يوم بطرق مختلفة، من خلال:",
        modal3in1_feature1_title: "حصص مع Group",
        modal3in1_feature1_desc: "الممارسة مع متدربين من نفس مستواك بيساعدك تكسر حاجز الخوف قدام الناس وتتكلم بكل ثقة، وده من خلال 8 حصص تفاعلي شهريًا، مدة الحصة ساعتين.",
        modal3in1_feature2_title: "حصص Private",
        modal3in1_feature2_desc: "هدفنا نتكلم ونتمرن كتير عشان كده بنقدملك 8 حصص Private شهريًا مدة الحصة 30 دقيقة، بتتكلم فيهم مع المدرب ومتدرب تاني في مواقف يومية من يومك الطبيعي.",
        modal3in1_feature3_title: "إتقان اللهجة الأمريكية (American accent)",
        modal3in1_feature3_desc: "اللهجة الأمريكية والنطق زي الأمريكان هيفتح قدامك فرص كتير جدًا ويميزك في سوق العمل عشان كده مهتمين إنك تتكلم بالطريقة الصح وده من خلال 4 مهام (tasks) شهريًا هدفها تحسن لهجتك وتتكلم بطلاقة. في كل حصة أو تدريب بتاخد تقييم أو Feedback تفصيلي بنقاط قوتك والنقاط اللي محتاج تحسنها، علشان تستمر وتتطور خطوة بخطوة.",
        modal3in1_p3: "مع ضمان SaySquad اللي بيديك حسان تقدر من خلاله تعيد أي مستوى مجانًا لمدة سنة لو حجزت 8 مستويات.",
        modal_book_button: "احجز استشارة فردية",
    }
};

function updateThemeIcon() {
    const icon = themeToggle.querySelector('i');
    if (body.classList.contains('dark-theme')) {
        icon.className = 'fas fa-moon';
    } else {
        icon.className = 'fas fa-sun';
    }
}

function openBookingModal() {
    openModal('bookingModal');
}

function scrollToDemo() {
    const demoSection = document.getElementById('demo');
    demoSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function openCourseModal(courseId) {
    switchCourseTab(courseId);
    openModal('courseDetailsModal');
}

function switchCourseTab(courseId) {
    // Hide all tab contents and remove active class from tabs
    document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.remove('active');
    });
    document.querySelectorAll('.tab-link').forEach(tab => {
        tab.classList.remove('active');
    });

    // Show the selected tab content and set the corresponding tab to active
    document.getElementById(`tab-${courseId}`).classList.add('active');
    document.querySelector(`.tab-link[onclick="switchCourseTab('${courseId}')"]`).classList.add('active');
}

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 1;
        this.speedX = Math.random() * 1 - 0.5;
        this.speedY = Math.random() * 1 - 0.5;
        this.opacity = Math.random() * 0.5 + 0.1;
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x > canvas.width || this.x < 0) {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
        }
        if (this.y > canvas.height || this.y < 0) {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
        }
    }

    draw() {
        ctx.save();
        ctx.globalAlpha = this.opacity;
        ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--primary-color');
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }
}

function hexToRgb(hex) {
    let r = 0,
        g = 0,
        b = 0;
    if (hex.length == 4) {
        r = "0x" + hex[1] + hex[1];
        g = "0x" + hex[2] + hex[2];
        b = "0x" + hex[3] + hex[3];
    } else if (hex.length == 7) {
        r = "0x" + hex[1] + hex[2];
        g = "0x" + hex[3] + hex[4];
        b = "0x" + hex[5] + hex[6];
    }
    return `${+r},${+g},${+b}`;
}

function connectParticles() {
    let opacityValue = 1;
    for (let a = 0; a < particles.length; a++) {
        for (let b = a; b < particles.length; b++) {
            let distance = Math.sqrt(
                Math.pow(particles[a].x - particles[b].x, 2) +
                Math.pow(particles[a].y - particles[b].y, 2)
            );

            if (distance < 150) {
                opacityValue = 1 - (distance / 150);
                let primaryColor = getComputedStyle(document.documentElement).getPropertyValue('--primary-color').trim();
                ctx.strokeStyle = `rgba(${hexToRgb(primaryColor)}, ${opacityValue})`;
                ctx.lineWidth = 1;
                ctx.beginPath();
                ctx.moveTo(particles[a].x, particles[a].y);
                ctx.lineTo(particles[b].x, particles[b].y);
                ctx.stroke();
            }
        }
    }
}

function animateCanvas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
        p.update();
        p.draw();
    });
    connectParticles();
    requestAnimationFrame(animateCanvas);
}

const setLanguage = (lang) => {
    htmlEl.dir = lang === 'ar' ? 'rtl' : 'ltr';
    langToggle.textContent = lang === 'ar' ? 'EN' : 'AR';

    document.querySelectorAll('[data-key]').forEach(element => {
        const key = element.getAttribute('data-key');
        const translation = translations[lang][key];
        if (translation) {
            if (element.hasAttribute('placeholder')) {
                element.placeholder = translation;
            } else {
                element.innerHTML = translation;
            }
        }
    });
    localStorage.setItem('language', lang);
};

// Main Initialization on DOMContentLoaded
document.addEventListener('DOMContentLoaded', () => {
    // ---- Theme Setup ----
    const savedTheme = localStorage.getItem('theme') || 'dark';
    body.className = savedTheme === 'dark' ? 'dark-theme' : 'light-theme';
    updateThemeIcon();

    themeToggle.addEventListener('click', () => {
        body.classList.toggle('dark-theme');
        body.classList.toggle('light-theme');
        localStorage.setItem('theme', body.classList.contains('dark-theme') ? 'dark' : 'light');
        updateThemeIcon();
    });

    // ---- Language Setup ----
    const savedLang = localStorage.getItem('language') || 'en';
    setLanguage(savedLang);

    langToggle.addEventListener('click', () => {
        const currentLang = htmlEl.dir === 'rtl' ? 'en' : 'ar';
        setLanguage(currentLang);
    });

    // ---- Mobile Navigation ----
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    navToggle.addEventListener('click', () => navMenu.classList.toggle('active'));

    // Close menu when a link is clicked
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });

    // ---- Smooth Scrolling ----
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // ---- Modal Setup ----
    document.querySelectorAll('.modal .close').forEach(btn => {
        btn.addEventListener('click', () => {
            const modal = btn.closest('.modal');
            if (modal) {
                closeModal(modal.id);
            }
        });
    });
    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal')) {
            closeModal(e.target.id);
        }
    });

    // ---- Form Submissions ----
    document.getElementById('courseBookingForm').addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Booking confirmed! You\'ll receive a confirmation email shortly.');
        closeModal('courseDetailsModal');
        e.target.reset();
    });
    document.getElementById('demoForm').addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Thank you! We\'ll contact you soon to schedule your free trial lesson.');
        e.target.reset();
    });
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const emailInput = newsletterForm.querySelector('input');
            if (emailInput.value) {
                alert('Thank you for subscribing to our newsletter!');
                emailInput.value = '';
            }
        });
    }

    // ---- Button-specific scroll actions ----
    const openAssessmentModalBtn = document.getElementById('openAssessmentModalBtn');
    if (openAssessmentModalBtn) {
        openAssessmentModalBtn.addEventListener('click', (e) => {
            e.preventDefault();
            document.getElementById('demo').scrollIntoView({ behavior: 'smooth' });
        });
    }

    const scrollToDemoBtn = document.getElementById('scrollToDemoBtn');
    if (scrollToDemoBtn) {
        scrollToDemoBtn.addEventListener('click', (e) => {
            e.preventDefault();
            document.getElementById('demo').scrollIntoView({ behavior: 'smooth' });
        });
    }

    // ---- FAQ Accordion ----
    document.querySelectorAll('.faq-question').forEach(question => {
        question.addEventListener('click', () => {
            const answer = question.nextElementSibling;
            const icon = question.querySelector('i');
            const isActive = answer.classList.contains('active');

            document.querySelectorAll('.faq-answer.active').forEach(openAnswer => {
                openAnswer.classList.remove('active');
                openAnswer.previousElementSibling.querySelector('i').style.transform = 'rotate(0deg)';
            });

            if (!isActive) {
                answer.classList.add('active');
                icon.style.transform = 'rotate(180deg)';
            }
        });
    });

    // ---- Canvas Initialization ----
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }
    animateCanvas();

    // ---- Intersection Observer for Animations ----
    const observerOptions = { threshold: 0.1, rootMargin: '0px 0px -50px 0px' };
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    document.querySelectorAll('.feature-card, .testimonial-card, .pricing-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // ---- Video Placeholder ----
    const videoPlaceholder = document.querySelector('.video-placeholder');
    if (videoPlaceholder) {
        videoPlaceholder.addEventListener('click', () => {
            alert('Video player would open here. This is a demo version.');
        });
    }
});

// Window-level event listeners
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(15, 23, 42, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.background = 'rgba(15, 23, 42, 0.95)';
        navbar.style.boxShadow = 'none';
    }
});

window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    setTimeout(() => { document.body.style.opacity = '1'; }, 100);
});

function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}