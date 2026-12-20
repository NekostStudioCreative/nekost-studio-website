document.getElementById("year").textContent = new Date().getFullYear();

const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
toggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(isOpen));
});
nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  });
});

// Reveal sections gently as they enter the viewport.
const revealTargets = document.querySelectorAll(
  ".intro-strip, .about .section-heading, .about-content, .section-topline, .game-card, .approach > *, .contact-inner > *"
);
revealTargets.forEach((element, index) => {
  element.classList.add("reveal");
  if (element.classList.contains("game-card")) {
    element.style.transitionDelay = `${(index % 3) * 100}ms`;
  }
});

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealTargets.forEach(element => observer.observe(element));
} else {
  revealTargets.forEach(element => element.classList.add("is-visible"));
}
const teamCarousel = document.querySelector(".team-carousel");
const teamTrack = document.querySelector(".team-track");
if (teamCarousel && teamTrack) {
  const originalCards = [...teamTrack.children];
  originalCards.forEach(card => teamTrack.append(card.cloneNode(true)));
  let offset = 0;
  let loopWidth = 0;
  let dragging = false;
  let pointerX = 0;
  let lastTime = 0;
  const speed = 18; // pixels per second, moving right
  const normalize = () => {
    if (!loopWidth) return;
    while (offset >= 0) offset -= loopWidth;
    while (offset < -loopWidth) offset += loopWidth;
  };
  const measure = () => {
    loopWidth = teamTrack.scrollWidth / 2;
    offset = -loopWidth;
    teamTrack.style.transform = `translate3d(${offset}px, 0, 0)`;
  };
  const animate = time => {
    if (lastTime && !dragging && loopWidth) {
      offset += speed * Math.min((time - lastTime) / 1000, 0.05);
      normalize();
      teamTrack.style.transform = `translate3d(${offset}px, 0, 0)`;
    }
    lastTime = time;
    requestAnimationFrame(animate);
  };
  requestAnimationFrame(animate);
  requestAnimationFrame(() => { measure(); });
  window.addEventListener("resize", measure);
  document.fonts?.ready.then(measure);

  document.querySelectorAll("[data-team-direction]").forEach(button => {
    button.addEventListener("click", () => {
      offset += Number(button.dataset.teamDirection) * 150;
      normalize();
      teamTrack.style.transform = `translate3d(${offset}px, 0, 0)`;
    });
  });
  teamCarousel.addEventListener("pointerdown", event => {
    if (event.target.closest("button")) return;
    dragging = true;
    pointerX = event.clientX;
    teamCarousel.classList.add("is-dragging");
    teamCarousel.setPointerCapture(event.pointerId);
  });
  teamCarousel.addEventListener("pointermove", event => {
    if (!dragging) return;
    offset += event.clientX - pointerX;
    pointerX = event.clientX;
    normalize();
    teamTrack.style.transform = `translate3d(${offset}px, 0, 0)`;
  });
  const stopDragging = () => {
    dragging = false;
    teamCarousel.classList.remove("is-dragging");
  };
  teamCarousel.addEventListener("pointerup", stopDragging);
  teamCarousel.addEventListener("pointercancel", stopDragging);
}
