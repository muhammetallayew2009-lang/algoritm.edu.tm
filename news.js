const newsData = [
    {
        id: 1,
        featured: true,
        icon: "📢",
        title: "IELTS Registration Open",
        desc: "Final call for April session registrations. Secure your spot by Friday!",
        date: "April 25, 2026",
        category: "Urgent",
        // Replace this URL with any image link from Google
        imageUrl: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=2070" 
    },
    {
        id: 2,
        featured: false,
        icon: "💻",
        title: "New Coding Batch",
        desc: "Our advanced Python course starts next week at 18:00.",
        date: "April 20, 2026",
        category: "Coding"
    },
    {
        id: 4, // Just make sure this number is unique
        featured: false, // Keep this false for the grid
        icon: "🎓", // Put any emoji here
        title: "Your New Title Here",
        desc: "Write your description here. It will show up on the card.",
        date: "May 01, 2026",
        category: "News"
    },
    {
        id: 3,
        featured: false,
        icon: "🏆",
        title: "Math Competition",
        desc: "Join our local math olympiad this Saturday at the main hall.",
        date: "April 28, 2026",
        category: "Events"
    }
];

function renderNews() {
    const featuredCont = document.getElementById('featuredNews');
    const gridCont = document.getElementById('newsGrid');
    
    let featuredHtml = "";
    let gridHtml = "";

    newsData.forEach(item => {
        if (item.featured) {
            featuredHtml += `
                <div class="featured-card" style="background-image: linear-gradient(rgba(0, 34, 68, 0.8), rgba(0, 34, 68, 0.8)), url('${item.imageUrl}');">
                    <div class="featured-info">
                        <span class="important-tag">IMPORTANT</span>
                        <h2>${item.title}</h2>
                        <p>${item.desc}</p>
                        <div class="featured-footer">
                            <span>📅 ${item.date}</span>
                            <button class="action-btn">asdjbashfbjsa</button>
                        </div>
                    </div>
                    <div class="featured-icon-box">
                         <img src="21082024algoritm.webp" alt="icon">
                    </div>
                </div>
            `;
        } else {
            gridHtml += `
                <div class="news-card">
                    <div class="news-image-box">
                        <span>${item.icon}</span>
                    </div>
                    <div class="news-info">
                        <span class="date-tag">📅 ${item.date}</span>
                        <h3>${item.title}</h3>
                        <p>${item.desc}</p>
                        <a href="#" class="card-footer-link">Read More →</a>
                    </div>
                </div>
            `;
        }
    });

    featuredCont.innerHTML = featuredHtml;
    gridCont.innerHTML = gridHtml;
}

document.addEventListener('DOMContentLoaded', renderNews);

 const translations = {
    en: {
        home: "Home",
        about: "About",
        courses: "Courses",
        news: "News"
    },
    tm: {
        home: "Baş Sahypa",
        about: "Biz Barada",
        courses: "Kurslar",
        news: "Habarlar"
    },
    ru: {
        home: "Главная",
        about: "О нас",
        courses: "Курсы",
        news: "Новости"
    }
};
function changeLang(lang) {
    // 1. Update Navigation Text
    if (translations[lang]) {
        document.getElementById('nav-home').innerText = translations[lang].home;
        document.getElementById('nav-about').innerText = translations[lang].about;
        document.getElementById('nav-courses').innerText = translations[lang].courses;
        document.getElementById('nav-news').innerText = translations[lang].news;
    }

    // 2. Clear 'active' class from all buttons
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.remove('active');
    });

    // 3. Highlight the correct button
    const selectedBtn = document.getElementById('btn-' + lang);
    if (selectedBtn) {
        selectedBtn.classList.add('active');
    }

    // 4. Save preference
    localStorage.setItem('prefLang', lang);
}

// SINGLE entry point for the page
document.addEventListener('DOMContentLoaded', () => {
    // First, render the news cards
    renderNews();

    // Then, check for saved language and apply it
    const savedLang = localStorage.getItem('prefLang') || 'en';
    changeLang(savedLang);
});