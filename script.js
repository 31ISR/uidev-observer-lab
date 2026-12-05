const animatedSelector =
    ".animate-on-scroll, .slide-left, .slide-right, .scale-up, .fade-in, .stagger-item";

const options = {
    threshold: 0.2,
    rootMargin: "0px 0px -80px 0px"
};

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const el = entry.target;

        if (el.classList.contains("stagger-item")) {
            const group = el.parentElement.querySelectorAll(".stagger-item");
            group.forEach((item, index) => {
                revealObserver.unobserve(item);
                setTimeout(() => {
                    item.classList.add("animate");
                }, index * 200);
            });
        } else {
            el.classList.add("animate");
            revealObserver.unobserve(el);
        }
    });
}, options);

document.querySelectorAll(animatedSelector).forEach((el) => {
    revealObserver.observe(el);
});

const progressBar = document.querySelector(".scroll-progress");
const header = document.querySelector("header");

window.addEventListener("scroll", () => {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const percent = maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0;
    progressBar.style.width = percent + "%";

    if (window.scrollY > 100) {
        header.style.background = "rgba(10, 10, 10, 1)";
    } else {
        header.style.background = "rgba(10, 10, 10, 0.9)";
    }
});

document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
        event.preventDefault();
        const id = link.getAttribute("href");
        if (id === "#") return;

        const target = document.querySelector(id);
        if (!target) return;

        target.style.scrollMarginTop = header.offsetHeight + "px";
        target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
});

const particlesContainer = document.querySelector(".particles");

for (let i = 0; i < 50; i++) {
    const particle = document.createElement("div");
    particle.classList.add("particle");
    particle.style.left = Math.random() * 100 + "%";
    particle.style.animationDelay = Math.random() * 15 + "s";
    particle.style.animationDuration = 10 + Math.random() * 10 + "s";
    particlesContainer.appendChild(particle);
}

function countUp(element, target, duration, decimals, prefix, suffix) {
    let current = 0;
    const step = target / (duration / 16);

    function update() {
        current += step;
        if (current >= target) {
            current = target;
        }
        element.textContent = prefix + current.toFixed(decimals) + suffix;
        if (current < target) {
            requestAnimationFrame(update);
        }
    }

    requestAnimationFrame(update);
}

const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        entry.target.querySelectorAll(".stat-number").forEach((numEl) => {
            const match = numEl.textContent.trim().match(/^(\d+(?:\.\d+)?)(.*)$/);
            if (!match) return;

            const target = parseFloat(match[1]);
            const decimals = (match[1].split(".")[1] || "").length;
            const suffix = match[2];

            countUp(numEl, target, 2000, decimals, "", suffix);
        });

        statsObserver.unobserve(entry.target);
    });
}, { threshold: 0.3 });

const statsBlock = document.querySelector(".stats");
if (statsBlock) statsObserver.observe(statsBlock);