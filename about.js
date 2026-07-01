const aboutLang = {
        en: {
            home: "Home", about: "About", courses: "Courses", admin: "News",
            title: "Our Mission",
            mission: "Algoritm was founded to bridge the gap between education and technology.",
            why: "Why we built Algoritm",
            desc: "Before this portal, tracking results was manual. We automated it.",
            students: "Students",
            tech: "The Tech Behind Algoritm",
            newe: "New courses",
            chall: "Challenges",
            interes: "Interesting Events",
            inpiri: "Inspiring Atmosphere"
        },
        tm: {
            home: "Baş Sahypa", about: "Biz Barada", courses: "Kurslar", admin: "Habarlar",
            title: "Biziň Maksadymyz",
            mission: "Algoritm bilim we tehnologiýa arasyndaky boşlugy doldurmak üçin döredildi.",
            why: "Näme üçin Algoritmi gurdyk?",
            desc: "Bu portaldan öň netijeleri yzarlamak kyn we haýaldy. Biz ony awtomatlaşdyrdyk.",
            students: "Okayanlar",
            tech: "Algoritmiň Tehnologiýasy",
            newe: "Täze kurslar",
            chall: "Ýaryşlar",
            interes: "Gyzykly wakalar",
            inpiri: "Ruhi galkyndyryjy gurşaw"
        },
        ru: {
            home: "Главная", about: "О нас", courses: "Курсы", admin: "Новости",
            title: "Наша Миссия",
            mission: "Algoritm был создан, чтобы сократить разрыв между образованием и технологиями.",
            why: "Почему мы создали Algoritm",
            desc: "До этого портала отслеживание результатов было ручным. Мы это автоматизировали.",
            students: "Студентов",
            tech: "Технологии Algoritm",
            newe: "Новые курсы",
            chall: "Челленджи/Испытания",
            interes: "Интересные события",
            inpiri: "Вдохновляющая атмосфера"
        }
    };

    function changeLang(lang) {
        // Nav Links
        document.getElementById('nav-home').innerText = aboutLang[lang].home;
        document.getElementById('nav-about').innerText = aboutLang[lang].about;
        document.getElementById('nav-courses').innerText = aboutLang[lang].courses;
        document.getElementById('nav-admin').innerText = aboutLang[lang].admin;

        // Content
        document.getElementById('about-title').innerText = aboutLang[lang].title;
        document.getElementById('about-mission-text').innerText = aboutLang[lang].mission;
        document.getElementById('why-title').innerText = aboutLang[lang].why;
        document.getElementById('about-desc').innerText = aboutLang[lang].desc;
        document.getElementById('stat-students').innerText = aboutLang[lang].students;
        document.getElementById('tech-title').innerText = aboutLang[lang].tech;
        document.getElementById('new').innerText = aboutLang[lang].newe;
        document.getElementById('challenge').innerText = aboutLang[lang].chall;
        document.getElementById('interesting').innerText = aboutLang[lang].interes;
        document.getElementById('inspiriring').innerText = aboutLang[lang].inpiri;
        
        // Active Button Logic
        document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
        document.getElementById('btn-' + lang).classList.add('active');

        localStorage.setItem('prefLang', lang);
    }

    window.onload = () => {
        const saved = localStorage.getItem('prefLang') || 'en';
        changeLang(saved);
    };