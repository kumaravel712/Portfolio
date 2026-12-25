// script.js - Advanced animations, interactions, and dynamic effects

document.addEventListener("DOMContentLoaded", () => {
  // ----- COLOR THEME TOGGLE -----
  const themeToggle = document.getElementById("themeToggle");
  const themeColor = document.querySelector('meta[name="theme-color"]');

  function setTheme(isDark) {
    document.documentElement.classList.toggle("dark-mode", isDark);
    themeToggle.innerHTML = isDark
      ? '<i class="fas fa-sun" aria-hidden="true"></i>'
      : '<i class="fas fa-moon" aria-hidden="true"></i>';
    themeToggle.setAttribute(
      "aria-label",
      isDark ? "Switch to light mode" : "Switch to dark mode",
    );
    themeColor.setAttribute("content", isDark ? "#0c0c0c" : "#f4f1ee");
  }

  setTheme(localStorage.getItem("portfolioTheme") === "dark");
  themeToggle.addEventListener("click", () => {
    const isDark = !document.documentElement.classList.contains("dark-mode");
    setTheme(isDark);
    localStorage.setItem("portfolioTheme", isDark ? "dark" : "light");
  });

  // ----- LOADER -----
  const loader = document.getElementById("loader");
  window.addEventListener("load", () => {
    setTimeout(() => loader.classList.add("hidden"), 1200);
  });

  // ----- CURSOR GLOW ----
  /*const cursorGlow = document.getElementById("cursorGlow");
  document.addEventListener("mousemove", (e) => {
    cursorGlow.style.left = e.clientX + "px";
    cursorGlow.style.top = e.clientY + "px";
  });*/

  // ----- SCROLL PROGRESS -----
  window.addEventListener("scroll", () => {
    const scrollTop = window.scrollY;
    const docHeight = document.body.scrollHeight - window.innerHeight;
    const scrolled = (scrollTop / docHeight) * 100;
    document.getElementById("scrollProgress").style.width = scrolled + "%";
  });

  // ----- PARTICLES (Canvas) -----
  const canvas = document.getElementById("particleCanvas");
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  let particles = [];
  class Particle {
    constructor() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 2 + 1;
      this.speedX = Math.random() * 0.5 - 0.25;
      this.speedY = Math.random() * 0.5 - 0.25;
    }
    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
      if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
    }
    draw() {
      ctx.fillStyle = "rgba(195, 50, 12, 0.55)";
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  function drawLines() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        if (distance < 120) {
          ctx.strokeStyle = `rgba(195, 50, 12, ${0.7 * (1 - distance / 120)})`;
          ctx.lineWidth = 0.5;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }
  }
  function initParticles() {
    particles = [];
    for (let i = 0; i < 80; i++) particles.push(new Particle());
  }
  function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach((p) => {
      p.update();
      p.draw();
    });
    drawLines();
    requestAnimationFrame(animateParticles);
  }
  initParticles();
  animateParticles();
  window.addEventListener("resize", () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    initParticles();
  });

  // ----- TYPING EFFECT -----
  const roles = [
    "Data Science Enthusiast",
    "AI & Data Science Student",
    "Engineering Student",
    "Data Scientist",
  "Machine Learning Engineer",
  "Artificial Intelligence Engineer",
  "Data Analytics Specialist",
  "Business Intelligence Developer",
  "Python & SQL Developer",
    "Problem Solver",
    "Tech Enthusiast",
    "Data Analyst in Training",
  ];
  let roleIndex = 0,
    charIndex = 0,
    isDeleting = false;
  const typingEl = document.getElementById("typing-text");
  function type() {
    const current = roles[roleIndex];
    typingEl.textContent = current.substring(0, charIndex);
    if (!isDeleting && charIndex < current.length) {
      charIndex++;
      setTimeout(type, 100);
    } else if (isDeleting && charIndex > 0) {
      charIndex--;
      setTimeout(type, 50);
    } else {
      isDeleting = !isDeleting;
      if (!isDeleting) roleIndex = (roleIndex + 1) % roles.length;
      setTimeout(type, 1200);
    }
  }
  type();

  // ----- MOBILE NAV TOGGLE -----
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("navLinks");
  hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("active");
    hamburger.classList.toggle("active");
    const isOpen = navLinks.classList.contains("active");
    hamburger.setAttribute("aria-expanded", isOpen);
    hamburger.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu",
    );
  });

  // Close mobile menu when link is clicked
  document.querySelectorAll(".nav-item").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("active");
      hamburger.classList.remove("active");
      hamburger.setAttribute("aria-expanded", "false");
      hamburger.setAttribute("aria-label", "Open navigation menu");
    });
  });

  // ----- ACTIVE NAV LINK ON SCROLL (Intersection Observer) -----
  const sections = document.querySelectorAll(".section");
  const navItems = document.querySelectorAll(".nav-item");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navItems.forEach((link) => link.classList.remove("active"));
          const active = document.querySelector(
            `.nav-item[data-section="${entry.target.id}"]`,
          );
          if (active) active.classList.add("active");
        }
      });
    },
    { threshold: 0.5 },
  );
  sections.forEach((sec) => observer.observe(sec));

  // ----- SCROLL REVEAL ANIMATION -----
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
        }
      });
    },
    { threshold: 0.1 },
  );
  document
    .querySelectorAll(".reveal")
    .forEach((el) => revealObserver.observe(el));

  // ----- SKILL BARS ANIMATION -----
  const skillObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const skills = entry.target.querySelectorAll(".skill");
          skills.forEach((skill) => {
            const percent = skill.dataset.percent;
            skill.querySelector(".fill").style.width = percent + "%";
          });
        }
      });
    },
    { threshold: 0.3 },
  );
  document
    .querySelectorAll(".skill-category")
    .forEach((cat) => skillObserver.observe(cat));

  // ----- COUNTER ANIMATION -----
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const counters = entry.target.querySelectorAll(".counter");
        counters.forEach((counter) => {
          const target = +counter.dataset.target;
          let count = 0;
          const update = () => {
            if (count < target) {
              count += Math.ceil(target / 30);
              counter.textContent = count;
              requestAnimationFrame(update);
            } else counter.textContent = target;
          };
          update();
        });
      }
    });
  });
  document
    .querySelectorAll(".achievement-counters")
    .forEach((el) => counterObserver.observe(el));

  // ----- PROJECT FILTERING -----
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const filter = btn.dataset.filter;
      projectCards.forEach((card) => {
        const categories = (card.dataset.category || "").split(" ");
        if (filter === "all" || categories.includes(filter)) {
          card.style.display = "block";
        } else {
          card.style.display = "none";
        }
      });
    });
  });

  // ----- MODAL -----
  window.openProjectModal = (btn) => {
    const card = btn.closest(".project-card");
    const title = card.querySelector("h3").textContent;
    const description = card.querySelector("p").textContent;
    const imgSrc = card.querySelector("img") ? card.querySelector("img").src : "";
    const tech = card.querySelectorAll(".project-tech span");
    const viewUrl = card.querySelector(".btn-view").getAttribute("href");

    document.getElementById("modalTitle").textContent = title;
    document.getElementById("modalDescription").textContent =
      description +
      " This project showcases advanced implementation of " +
      Array.from(tech)
        .map((t) => t.textContent)
        .join(", ") +
      ".";
    document.getElementById("modalImage").src = imgSrc;
    if (document.getElementById("modalViewBtn")) {
      document.getElementById("modalViewBtn").href = viewUrl;
    }

    const techList = document.getElementById("modalTech");
    techList.innerHTML = "";
    tech.forEach((t) => {
      const span = document.createElement("span");
      span.textContent = t.textContent;
      techList.appendChild(span);
    });

    document.getElementById("projectModal").style.display = "flex";
  };

  window.closeModal = () => {
    document.getElementById("projectModal").style.display = "none";
  };

  window.onclick = (e) => {
    if (e.target === document.getElementById("projectModal")) closeModal();
  };

  // ----- CONTACT FORM VALIDATION -----
  document.getElementById("contactForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    if (!name || !email) {
      alert("Please fill all required fields.");
      return;
    }
    alert("Message sent successfully! (demo)");
    e.target.reset();
  });

});
const achievementBtns = document.querySelectorAll(".achievement-btn");
const achievementCards = document.querySelectorAll(".achievement-card");

achievementBtns.forEach(btn => {
    btn.addEventListener("click", () => {

        achievementBtns.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

        const filter = btn.getAttribute("data-filter");

        achievementCards.forEach(card => {

            if (filter === "all" || card.dataset.category === filter) {
                card.style.display = "";
            } else {
                card.style.display = "none";
            }

        });

    });
});