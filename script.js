// ==========================================
// TECHNEWS — JAVASCRIPT
// ==========================================

// ДАННЫЕ НОВОСТЕЙ

const newsData = [
    {
        id: 1,
        title: "Искусственный интеллект меняет современный мир",
        category: "AI",
        description: "Новые технологии искусственного интеллекта постепенно становятся частью нашей повседневной жизни.",
        image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=900",
        homePageImage: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=900",
        newsPageImage: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=900",
        date: "10 декабря 2026",
        content: [
            "Искусственный интеллект развивается очень быстро. Сегодня его используют в образовании, медицине, программировании и многих других сферах.",
            "Современные системы помогают людям обрабатывать информацию, находить решения и выполнять различные задачи быстрее.",
            "При этом технологии ИИ не заменяют полностью человека. Они выступают в качестве инструмента, который помогает работать и учиться."
        ]
    },
    {
        id: 2,
        title: "Почему программирование становится популярнее",
        category: "Программирование",
        description: "Разработка сайтов и приложений остаётся одним из востребованных направлений в IT.",
        image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=900",
        homePageImage: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=900",
        newsPageImage: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=900",
        date: "9 декабря 2026",
        content: [
            "Программирование является важной частью современной цифровой экономики. Практически каждый день появляются новые сайты, приложения и сервисы.",
            "Для начала обучения можно выбрать HTML, CSS и JavaScript. Эти технологии позволяют создавать собственные веб-страницы.",
            "Главное в изучении программирования — регулярная практика и желание разбираться в новых задачах."
        ]
    },
    {
        id: 3,
        title: "Какими станут смартфоны в ближайшие годы",
        category: "Гаджеты",
        description: "Производители продолжают улучшать камеры, экраны и производительность мобильных устройств.",
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=900",
        homePageImage: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=900",
        newsPageImage: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=900",
        date: "8 декабря 2026",
        content: [
            "Смартфоны давно стали важной частью повседневной жизни. С их помощью люди общаются, учатся, работают и получают информацию.",
            "Производители уделяют большое внимание качеству камер, автономности и производительности устройств.",
            "В будущем мобильные устройства могут получить ещё больше интеллектуальных функций и удобных инструментов."
        ]
    },
    {
        id: 4,
        title: "Новые технологии меняют образование",
        category: "Технологии",
        description: "Цифровые платформы помогают ученикам и студентам получать знания в удобном формате.",
        image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=900",
        newsPageImage: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=900",
        date: "7 декабря 2026",
        content: [
            "Цифровые технологии активно используются в образовательных учреждениях.",
            "Онлайн-платформы позволяют смотреть уроки, выполнять задания и общаться с преподавателями через интернет.",
            "Такие инструменты делают обучение более доступным и помогают самостоятельно изучать новые темы."
        ]
    },
    {
        id: 5,
        title: "Как создаются современные веб-сайты",
        category: "Программирование",
        description: "HTML, CSS и JavaScript — три основные технологии для создания интерактивных сайтов.",
        image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=900",
        newsPageImage: "https://images.unsplash.com/photo-1547658719-da2b51169166?w=900",
        date: "6 декабря 2026",
        content: [
            "Создание сайта обычно начинается с планирования его структуры и внешнего вида.",
            "HTML отвечает за содержимое страницы, CSS используется для оформления, а JavaScript добавляет интерактивность.",
            "Совместное использование этих технологий позволяет создавать удобные сайты для компьютеров и смартфонов."
        ]
    },
    {
        id: 6,
        title: "Роботы и автоматизация в нашей жизни",
        category: "Технологии",
        description: "Автоматизированные системы помогают выполнять задачи в промышленности и повседневной жизни.",
        image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=900",
        newsPageImage: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=900",
        date: "5 декабря 2026",
        content: [
            "Робототехника объединяет программирование, инженерию и современные электронные устройства.",
            "Роботы используются на производстве, в научных исследованиях и для выполнения различных технических задач.",
            "Развитие автоматизации открывает новые возможности для инженеров и программистов."
        ]
    }
];

// ==========================================
// ГЛАВНЫЙ МАТЕРИАЛ ДЛЯ СТРАНИЦЫ СТАТЬИ
// ==========================================

const featuredArticle = {
    id: 1,
    title: "Цифровая революция: технологии, которые создают будущее",
    category: "ЦИФРОВОЕ БУДУЩЕЕ",
    description: "Откройте мир инноваций, современных технологий и удивительных цифровых решений.",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1400",
    date: "17 декабря 2026",
    content: [
        "Мир стремительно меняется под влиянием современных технологий. Искусственный интеллект, облачные платформы и интеллектуальные системы становятся важной частью нашей жизни.",
        "Сегодня цифровые технологии помогают создавать новые проекты, развивать науку, совершенствовать образование и находить решения сложных задач.",
        "Особое место занимает цифровая инфраструктура. Она объединяет устройства, программы и сети, позволяя людям обмениваться информацией практически мгновенно.",
        "Технологии будущего открывают новые возможности для каждого человека. Главное — изучать их, развивать свои навыки и использовать инновации для создания полезных проектов."
    ]
};

// ==========================================
// СОЗДАНИЕ КАРТОЧКИ НОВОСТИ
// ==========================================

function createNewsCard(news, imageType = "default") {

    let cardImage = news.image;

    if (imageType === "home" && news.homePageImage) {
        cardImage = news.homePageImage;
    }

    if (imageType === true && news.newsPageImage) {
        cardImage = news.newsPageImage;
    }

    return `
        <div class="news-card">

            <img src="${cardImage}" alt="${news.title}">

            <div class="news-info">

                <span class="news-category">
                    ${news.category}
                </span>

                <h3>${news.title}</h3>

                <p>${news.description}</p>

                <div class="card-bottom">

                    <span>${news.date}</span>

                    <a href="article.html?id=${news.id}"
                       class="read-link">
                       Читать →
                    </a>

                </div>
            </div>
        </div>
    `;
}

// ==========================================
// ГЛАВНАЯ СТРАНИЦА
// ==========================================

const homeNews = document.querySelector("#homeNews");

if (homeNews) {
    homeNews.innerHTML = newsData
        .slice(0, 3)
        .map(news => createNewsCard(news, "home"))
        .join("");
}

// ==========================================
// СТРАНИЦА НОВОСТЕЙ
// ==========================================

const newsList = document.querySelector("#newsList");
const searchInput = document.querySelector("#searchInput");
const categoryFilter = document.querySelector("#categoryFilter");

function showNews() {

    if (!newsList || !searchInput || !categoryFilter) return;

    const searchText = searchInput.value.toLowerCase().trim();
    const selectedCategory = categoryFilter.value;

    const filteredNews = newsData.filter(news => {

        const matchesSearch =
            news.title.toLowerCase().includes(searchText) ||
            news.description.toLowerCase().includes(searchText);

        const matchesCategory =
            selectedCategory === "Все" ||
            news.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    newsList.innerHTML = filteredNews
        .map(news => createNewsCard(news, true))
        .join("");

    const newsCount = document.querySelector("#newsCount");
    const emptyMessage = document.querySelector("#emptyMessage");

    if (newsCount) {
        newsCount.textContent =
            "Найдено новостей: " + filteredNews.length;
    }

    if (emptyMessage) {
        emptyMessage.style.display =
            filteredNews.length === 0 ? "block" : "none";
    }
}

if (newsList && searchInput && categoryFilter) {

    searchInput.addEventListener("input", showNews);

    categoryFilter.addEventListener("change", showNews);

    const params = new URLSearchParams(window.location.search);

    const categoryFromUrl = params.get("category");

    if (categoryFromUrl) {
        categoryFilter.value = categoryFromUrl;
    }

    showNews();
}

// ==========================================
// СТРАНИЦА СТАТЬИ
// ==========================================

const articleContent = document.querySelector("#articleContent");

if (articleContent) {

    const params = new URLSearchParams(window.location.search);

    const articleId = Number(params.get("id")) || 1;

    const article = articleId === 1
        ? featuredArticle
        : newsData.find(news => news.id === articleId);

    if (article) {

        articleContent.innerHTML = `
            <span class="news-category">${article.category}</span>

            <h1>${article.title}</h1>

            <div class="article-meta">
                Дата публикации: ${article.date}
            </div>

            <img
                src="${article.image}"
                class="article-image"
                alt="${article.title}"
            >

            <div class="article-body">
                ${article.content.map(paragraph =>
                    `<p>${paragraph}</p>`
                ).join("")}
            </div>

            <div class="article-actions">
                <button class="favorite-btn" id="favoriteBtn">
                    ♡ Добавить в избранное
                </button>
            </div>
        `;

        const favoriteBtn = document.querySelector("#favoriteBtn");

        let favorites = JSON.parse(
            localStorage.getItem("favorites") || "[]"
        );

        function updateFavoriteButton() {

            const isFavorite = favorites.includes(article.id);

            favoriteBtn.classList.toggle("selected", isFavorite);

            favoriteBtn.textContent = isFavorite
                ? "♥ В избранном"
                : "♡ Добавить в избранное";
        }

        updateFavoriteButton();

        favoriteBtn.addEventListener("click", () => {

            if (favorites.includes(article.id)) {

                favorites = favorites.filter(
                    id => id !== article.id
                );

            } else {

                favorites.push(article.id);

            }

            localStorage.setItem(
                "favorites",
                JSON.stringify(favorites)
            );

            updateFavoriteButton();
        });

    } else {

        articleContent.innerHTML = `
            <h2>Статья не найдена</h2>
            <p>Выбранной новости не существует.</p>
            <a href="news.html" class="main-btn">К новостям</a>
        `;
    }
}

// ==========================================
// ДРУГИЕ МАТЕРИАЛЫ
// ==========================================

const relatedNews = document.querySelector("#relatedNews");

if (relatedNews) {

    relatedNews.innerHTML = newsData
        .slice(0, 3)
        .map(news => createNewsCard(news))
        .join("");
}

// ==========================================
// ПЕРЕКЛЮЧЕНИЕ ТЕМЫ
// ==========================================

const themeBtn = document.querySelector("#themeBtn");

// При загрузке восстанавливаем сохранённую тему

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "light") {
    document.body.classList.add("light-theme");
    document.body.classList.remove("dark");
} else {
    document.body.classList.remove("light-theme");
    document.body.classList.add("dark");
}

// Обновляем значок кнопки

function updateThemeButton() {

    if (themeBtn) {

        themeBtn.textContent =
            document.body.classList.contains("light-theme")
                ? "☀"
                : "☾";

    }
}

updateThemeButton();

// Переключение темы по нажатию

if (themeBtn) {

    themeBtn.addEventListener("click", () => {

        document.body.classList.toggle("light-theme");
        document.body.classList.toggle("dark");

        const currentTheme =
            document.body.classList.contains("light-theme")
                ? "light"
                : "dark";

        localStorage.setItem("theme", currentTheme);

        updateThemeButton();

    });
}

// ==========================================
// ФОРМА ОБРАТНОЙ СВЯЗИ
// ==========================================

const contactForm = document.querySelector("#contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.querySelector("#userName").value.trim();

        const email = document.querySelector("#userEmail").value.trim();

        const message = document.querySelector("#userMessage").value.trim();

        const formMessage = document.querySelector("#formMessage");

        if (name.length < 2) {

            formMessage.style.color = "#dc3545";

            formMessage.textContent =
                "Введите имя (не менее 2 символов).";

            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {

            formMessage.style.color = "#dc3545";

            formMessage.textContent =
                "Введите правильный адрес электронной почты.";

            return;
        }

        if (message.length < 5) {

            formMessage.style.color = "#dc3545";

            formMessage.textContent =
                "Сообщение должно содержать минимум 5 символов.";

            return;
        }

        formMessage.style.color = "#15965a";

        formMessage.textContent =
            "Спасибо! Форма успешно проверена.";

        contactForm.reset();
    });
}