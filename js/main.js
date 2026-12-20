const COFFEE_CHAT_URL = "https://forms.gle/SojuwxkYhWf5uqBB9"; // 구글 폼 URL

const coffeeChatButtons = document.querySelectorAll("[data-coffee-chat]");

coffeeChatButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const url = COFFEE_CHAT_URL.trim();
    if (!url) return;
    window.open(url, "_blank", "noopener,noreferrer");
  });
});

const hero = document.querySelector(".hero");
const stickyCta = document.querySelector(".sticky-cta");

if (hero && stickyCta) {
  const heroObserver = new IntersectionObserver(
    ([entry]) => {
      const showSticky = !entry.isIntersecting;
      stickyCta.hidden = !showSticky;
      document.body.classList.toggle("has-sticky-cta", showSticky);
    },
    { threshold: 0 }
  );

  heroObserver.observe(hero);
}

const topicCards = document.querySelectorAll(".topic-card");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (reduceMotion) {
  topicCards.forEach((card) => card.classList.add("is-visible"));
} else {
  const cardObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        cardObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.18 }
  );

  topicCards.forEach((card) => cardObserver.observe(card));
}
