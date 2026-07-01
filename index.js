 const form = document.querySelector('form');

  form.addEventListener('submit', function() {
    // This waits a split second for the data to send, then clears the form
    setTimeout(() => {
      form.reset();
    }, 100); 
  });



    // Use querySelectorAll with a dot (.) to grab all elements with that class
const buttons = document.querySelectorAll('.nav-btn');

buttons.forEach(button => {
  button.addEventListener('click', () => {
    // 1. Remove 'active' from all buttons in the list
    buttons.forEach(btn => btn.classList.remove('active'));
    
    // 2. Add 'active' to the button that was just clicked
    button.classList.add('active');
  });
});


  const translations = {
    en: {
        welcome: "Master Your Future With Algoritm",
        subtext: "The most advanced education portal in Turkmenistan for tracking results, managing courses, and accelerating your learning.",
        checkBtn: "Check Your Results",
        feature1: "Fast Results",
        home: "Home",
        about: "About",
        course: "Courses",
        admin: "News",
        titl: "Digital Gradebook",
        courseman: "Course Management",
        smartt: "Smart Analytics",
        titl1: "A seamless way for students to stay informed about their performance in IELTS, Coding, Math and more.",
        titl2: "Stay updated with the latest sessions in Ashgabat and beyond.",
        titl3: "Visualize your progress throughout the semester with us",
        stures: "Student Result Portal",
        entering: "Enter your registered ID to see your status!",
        transs: "Search",
        para: "Helping school students reach their full potential in IELTS, Coding, and Math.",
        foo: "Scan for info",
        insta: "Instagram",
        tt: "Telegram",
        em: "Your Email:",
        tg: "Telegram",
        mess: "Your Message:",
        sen: "Send Message"
    },
    tm: {
        welcome: "Algoritm bilen geljegiňizi guraň",
        subtext: "Netijeleri yzarlamak, okuw meýilnamalaryny dolandyrmak we bilimiňizi çaltlandyrmak üçin Türkmenistandaky iň kämil bilim portaly.",
        checkBtn: "Netijäni barla",
        feature1: "Çalt netijeler",
        home: "Baş sahypa",
        about: "Biz Barada",
        course: "Kurslar",
        admin: "Habarlar",
        titl: "Sanly synp kitaby",
        courseman: "Kurs dolandyryşy",
        smartt: "Akylly analitika",
        titl1: "Okuwçylarynyň IELTS, programmirleme, matematika we beýleki dersler boýunça öz görkezijilerine yzygiderli gözegçilik etmeginiň iň amatly usuly.",
        titl2: "Aşgabatdaky we beýleki ýerlerdäki iň täze okuw maslahatlaryndan habardar boluň.",
        titl3: "Semestr boýunça öz ösüşiňize biziň bilen bilelikde gözegçilik ediň.",
        stures: "Okuwçylaryň netije portaly",
        entering: "Statusyňyzy görmek üçin hasaba alnan ID belgiňizi giriziň.",
        transs: "Gözleg",
        para: "Mekdep okuwçylaryna IELTS, Programmirleme we Matematika boýunça öz mümkinçiliklerini doly açmaga kömek edýäris",
        foo: "Maglumat üçin skanirläň",
        insta: "Instagram",
        tt: "Tiktok",
        tg: "Telegram",
        em: "Siziň e-poçtaňyz:",
        tg: "Telegram",
        mess: "Siziň hatyňyz:",
        sen: "Hat ibermek"
    },
    ru: {
        welcome: "Овладейте своим будущим с Algoritm",
        subtext: "Самый современный образовательный портал в Туркменистане для отслеживания результатов, управления курсами и ускорения вашего обучения.",
        checkBtn: "Проверить результаты",
        feature1: "Быстрые результаты",
        home: "Главная",
        about: "О нас",
        course: "Курсы",
        admin: "Новости",
        titl: "Цифровой журнал успеваемости",
        courseman: "Управление курсом",
        smartt: "Умная аналитика",
        titl1: "Удобный способ для студентов отслеживать свои результаты по IELTS, программированию, математике и другим предметам.",
        titl2: "Будьте в курсе последних занятий в Ашхабаде и за его пределами.",
        titl3: "Визуализируйте свой прогресс в течение семестра вместе с нами.",
        stures: "Портал результатов учаников",
        entering: "Введите ваш зарегистрированный ID, чтобы увидеть статус.",
        transs: "Поиск",
        para: "Помогаем школьникам полностью раскрыть свой потенциал в IELTS, программировании и математике.",
        foo: "Сканируйте для справки",
        insta: "Инстаграм",
        tt: `ТикТок`,
        tg: "Телеграм",
        em: "Ваш e-mail:",
        tg: "Телеграм",
        mess: "Ваше сообщение:",
        sen: "Отправить сообщение"
    }
};

function changeLang(lang) {
    //////////
    // 1. Find the elements by their ID and swap the text
    document.getElementById('hero-title').innerText = translations[lang].welcome;
    document.getElementById('hero-desc').innerText = translations[lang].subtext;
    document.getElementById('search-btn').innerText = translations[lang].checkBtn;
    document.getElementById('nav-home').innerText = translations[lang].home;
    document.getElementById('nav-about').innerText = translations[lang].about;
    document.getElementById('nav-courses').innerText = translations[lang].course;
    document.getElementById('nav-admin').innerText = translations[lang].admin;
    document.getElementById('digital-grade-book').innerText = translations[lang].titl;
    document.getElementById('course-management').innerText = translations[lang].courseman;
    document.getElementById('smart-analytics').innerText = translations[lang].smartt;
    document.getElementById('A-first-way').innerText = translations[lang].titl1;
    document.getElementById('A-second-way').innerText = translations[lang].titl2;
    document.getElementById('A-third-way').innerText = translations[lang].titl3;
    document.getElementById('student-result').innerText = translations[lang].stures;
    document.getElementById('enterii').innerText = translations[lang].entering;
    document.getElementById('serch').innerText = translations[lang].transs;
    document.getElementById('help').innerText = translations[lang].para;
    document.getElementById('footer-scan').innerText = translations[lang].foo;
    document.getElementById('insta').innerText = translations[lang].insta;
    document.getElementById('tt').innerText = translations[lang].tt;
    document.getElementById('youem').innerText = translations[lang].em;
    document.getElementById('tg').innerText = translations[lang].tg;
    document.getElementById('messa').innerText = translations[lang].mess;
    document.getElementById('send').innerText = translations[lang].sen;

    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
        document.getElementById('btn-' + lang).classList.add('active');

        localStorage.setItem('prefLang', lang);
}




    // Replace your old "Logic for Ability: Result Searching" with this:

async function findMyScore() {
    const val = document.getElementById('phoneInput').value.trim();
    const display = document.getElementById('resultDisplay');
    
    if (!val) {
        alert("Please enter a phone number");
        return;
    }

    display.style.display = "block";
    display.innerHTML = "Searching..."; // Feedback while loading

    try {
        // 1. Fetch the CSV file
        const response = await fetch('students.csv');
        if (!response.ok) throw new Error("CSV file not found");
        
        const data = await response.text();
        
        // 2. Parse the CSV (splitting by lines and then by commas)
        const rows = data.split('\n').map(row => row.split(','));
        
        // Find the student (phone is column 0)
        let student = null;
        for (let i = 1; i < rows.length; i++) {
            if (rows[i][0] && rows[i][0].trim() === val) {
                student = {
                    ID: rows[i][0].trim(),
                    name: rows[i][1].trim(),
                    score: rows[i][3].trim(),
                    course: rows[i][2].trim(),
                    status: rows[i][4].trim()
                };
                break;
            }
        }

        // 3. Display results
        if (student) {
            display.innerHTML = `
                <h3 style="color:#4ade80">Welcome, ${student.name}!</h3>
                <p>Your Score: ${student.score}%  |  Course: ${student.course} | Status: ${student.status}</p>
            `;
        } else {
            display.innerHTML = `
                <p id="pppp" style="color:#f87171">Record not found. Contact to administration.
                <a id="ppp" href="javascript:void(0)" style="color: white;text-decoration: none; margin-left: 10px;">--->📱</a></p>
                <div id="numberDisplay" style="margin-top: 10px; font-weight: bold; color: #fbbf24;"></div>
            `;
            
            // Re-attach the admin number click event
            document.getElementById('ppp').onclick = function() {
                document.getElementById('numberDisplay').textContent = `🧍🏼‍♂️Admin: +99371726227`;
            };
        }
    } catch (error) {
        console.error(error);
        display.innerHTML = `<p style="color:orange">Error connecting to database. Please use a local server (Live Server).</p>`;
    }
}

// Added: Trigger search when pressing "Enter" in the input field
document.getElementById('phoneInput').addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        findMyScore();
    }
});
   