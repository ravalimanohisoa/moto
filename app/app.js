
document.addEventListener("DOMContentLoaded", () => {

    // Année automatique
    const year = document.getElementById("year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }

    // Navigation active
    const navItems = document.querySelectorAll(".nav-item");

    navItems.forEach(item => {
        item.addEventListener("click", () => {
            navItems.forEach(nav => nav.classList.remove("active"));
            item.classList.add("active");
        });
    });

    // Détection de la section visible
    const sections = document.querySelectorAll("main section[id]");

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const currentId = entry.target.id;

                navItems.forEach(item => {
                    item.classList.toggle(
                        "active",
                        item.getAttribute("href") === "#" + currentId
                    );
                });
            }
        });
    }, {
        threshold: 0.25
    });

    sections.forEach(section => observer.observe(section));

    console.log("TRANS TSOA MOTO : application initialisée !");
});
