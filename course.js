 const translations = {
        en: {
            home: "Home", about: "About", courses: "Courses", admin: "News",
            title: "Our Courses", subtitle: "Choose the right track for your future career.",
            all: "All", lang: "Languages", code: "Coding", math: "Math"
        },
        tm: {
            home: "Baş Sahypa", about: "Biz Barada", courses: "Kurslar", admin: "Habarlar",
            title: "Biziň Kurslarymyz", subtitle: "Geljegiňiz üçin dogry ýoly saýlaň.",
            all: "Ählisi", lang: "Diller", code: "Programmirleme", math: "Matematika"
        },
        ru: {
            home: "Главная", about: "О нас", courses: "Курсы", admin: "Новости",
            title: "Наши Курсы", subtitle: "Выберите правильный путь для вашей карьеры.",
            all: "Все", lang: "Языки", code: "Кодинг", math: "Математика"
        }
    };

    const courses = [
        { 
            category: "language", icon: "🇬🇧", price: "400 TMT",
            tm: { title: "IELTS Intensive", desc: "Tejribeli mugallymlarymyz bilen IELTS synagyny üstünlikli tabşyryň.", tag: "Diller" },
            ru: { title: "IELTS Intensive", desc: "Сдайте экзамен IELTS с нашими экспертами-инструкторами.", tag: "Языки" },
            en: { title: "IELTS Intensive", desc: "Master the IELTS exam with our expert instructors.", tag: "Languages" }
        },
        { 
            category: "coding", icon: "💻", price: "600 TMT",
            tm: { title: "Web Programmirleme", desc: "HTML, CSS we JavaScript-i noldan öwreniň.", tag: "Programmirleme" },
            ru: { title: "Web Разработка", desc: "Изучите HTML, CSS и JavaScript с нуля.", tag: "Кодинг" },
            en: { title: "Web Development", desc: "Learn HTML, CSS, and JavaScript from scratch.", tag: "Coding" }
        },
        { 
            category: "language", icon: "📚", price: "350 TMT",
            tm: { title: "Umumy Iňlis Dili", desc: "Gepleşik we ýazuw ukyplaryňyzy ösdüriň.", tag: "Diller" },
            ru: { title: "Общий Английский", desc: "Улучшите свои навыки речи и письма.", tag: "Языки" },
            en: { title: "General English", desc: "Improve your speaking and writing skills.", tag: "Languages" }
        },
        { 
            category: "Math", icon: "📐", price: "650 TMT",
            tm: { title: "Matematika Elite", desc: "Ýokary derejeli matematika çuňňur aralaşyň.", tag: "Matematika" },
            ru: { title: "Математика Элит", desc: "Глубокое погружение в высшую математику.", tag: "Математика" },
            en: { title: "Math Elite", desc: "Deep dive into advanced mathematics.", tag: "Math" }
        },
        {
            category: "language", icon: "✨", price: "900TMT",
            tm: {title: "Koreý dili", desc: "Koreý dilini öwren we düýşleriň hakykata öwrülsin."},
            ru: {title: "Корейский язык", desc: "Учи корейский, и мечты станут реальностью."},
            en: {title: "Korean language", desc: "Learn Korean and dreams become real."}
        }
        // You can add the rest of the courses following this same pattern!
    ];

    function renderCourses(filter = 'all') {
        const grid = document.getElementById('courseGrid');
        const currentLang = localStorage.getItem('prefLang') || 'en';
        grid.innerHTML = '';
        
        const filtered = filter === 'all' ? courses : courses.filter(c => c.category === filter);

        filtered.forEach(course => {
            const data = course[currentLang]; // Get data for current language
            grid.innerHTML += `
                <div class="course-card">
                    <div class="course-image">${course.icon}</div>
                    <div class="course-info">
                        <span class="course-tag">${data.tag}</span>
                        <h3>${data.title}</h3>
                        <p>${data.desc}</p>
                        <div class="price">${course.price}</div>
                    </div>
                </div>`;
        });
    }

    function filterCourses(cat) {
        document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
        if(event) event.target.classList.add('active');
        renderCourses(cat);
    }

    function changeLang(lang) {
        // Update Static Text
        Object.keys(translations[lang]).forEach(key => {
            const el = document.getElementById('nav-' + key) || 
                       document.getElementById('course-' + key) || 
                       document.getElementById('f-' + key);
            if (el) el.innerText = translations[lang][key];
        });

        document.querySelectorAll('.lang-btn').forEach(btn => btn.classList.remove('active'));
        document.getElementById('btn-' + lang).classList.add('active');
        
        localStorage.setItem('prefLang', lang);
        renderCourses(); // Re-render the cards in the new language
    }

    window.onload = () => {
        const saved = localStorage.getItem('prefLang') || 'en';
        changeLang(saved);
    };