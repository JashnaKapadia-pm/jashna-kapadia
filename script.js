const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", (e) => {
    const target = document.querySelector(anchor.getAttribute("href"));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

const tiltCards = document.querySelectorAll(".tilt-card");

tiltCards.forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -4;
    const rotateY = ((x - centerX) / centerX) * 4;

    card.style.transform = `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "perspective(1200px) rotateX(0deg) rotateY(0deg) translateY(0)";
  });
});

function activateFlowDiagrams() {
  const diagrams = document.querySelectorAll(".diagram-stage");
  if (!diagrams.length) return;

  const diagramObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const nodes = entry.target.querySelectorAll(".flow-node");
        const arrows = entry.target.querySelectorAll(".flow-arrow");

        nodes.forEach((node, index) => {
          setTimeout(() => node.classList.add("visible"), index * 220);
        });

        arrows.forEach((arrow, index) => {
          setTimeout(() => arrow.classList.add("visible"), 120 + index * 220);
        });

        diagramObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.28 }
  );

  diagrams.forEach((diagram) => diagramObserver.observe(diagram));
}

activateFlowDiagrams();
