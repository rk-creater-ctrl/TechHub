function toggleMenu() {
    const nav = document.getElementById("navMenu");
    if (nav) nav.classList.toggle("active");
}

// Close menu on link click (mobile)
document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => {
        const nav = document.getElementById("navMenu");
        if (nav) nav.classList.remove("active");
    });
});

async function loadNews() {
    try {
        const res = await fetch("news.json");
        const data = await res.json();
        renderHomeNews(data);
        renderCategoryNews(data);
        renderArticlePage(data);
    } catch (err) {
        console.error("Error loading news:", err);
    }
}

// Home page cards
function renderHomeNews(newsList) {
    const container = document.getElementById("homeArticles");
    if (!container) return;

    // Show 3 latest, featured first
    const sorted = [...newsList]
        .sort((a, b) => {
            if (a.featured && !b.featured) return -1;
            if (!a.featured && b.featured) return 1;
            return new Date(b.date) - new Date(a.date);
        })
        .slice(0, 3);

    container.innerHTML = sorted
        .map(
            article => `
        <div class="card ${article.featured ? "featured" : ""}">
            <h3>${article.title}</h3>
            <p>${article.summary}</p>
            <a href="article.html?id=${article.id}" class="read-more">Read More →</a>
        </div>
    `
        )
        .join("");
}

// Category page list
function renderCategoryNews(newsList) {
    const container = document.getElementById("categoryArticles");
    if (!container) return;

    container.innerHTML = newsList
        .map(
            article => `
        <div class="card">
            <h3>${article.title}</h3>
            <p><strong>${article.category}</strong> • ${article.date}</p>
            <p>${article.summary}</p>
            <a href="article.html?id=${article.id}" class="read-more">Read More →</a>
        </div>
    `
        )
        .join("");
}

// Article details page
function renderArticlePage(newsList) {
    const container = document.getElementById("articleContainer");
    if (!container) return;

    const params = new URLSearchParams(window.location.search);
    const id = parseInt(params.get("id") || "0", 10);
    const article = newsList.find(a => a.id === id) || newsList[0];

    if (!article) {
        container.innerHTML = "<p>Article not found.</p>";
        return;
    }

    container.innerHTML = `
        <h2>${article.title}</h2>
        <p><em>Published: ${article.date} • Category: ${article.category}</em></p>
        <p>${article.content}</p>
    `;
}

// Contact form validation (optional)
function initContactForm() {
    const form = document.querySelector("form");
    if (!form) return;

    form.addEventListener("submit", function (e) {
        e.preventDefault();
        const name = form.name.value.trim();
        const email = form.email.value.trim();
        const message = form.message.value.trim();
        if (name.length < 2 || message.length < 10) {
            alert("Please fill all fields correctly.");
            return;
        }
        alert("Message sent! (Demo)");
        form.reset();
    });
}

document.addEventListener("DOMContentLoaded", () => {
    loadNews();
    initContactForm();
});

function initScrollAnimation() {
  const elements = document.querySelectorAll(".reveal");

  function check() {
    const triggerBottom = window.innerHeight * 0.85;

    elements.forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < triggerBottom) {
        el.classList.add("show");
      }
    });
  }

  window.addEventListener("scroll", check);
  check(); // run on load
}
