const io = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("show"); io.unobserve(e.target); }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".block").forEach(el => io.observe(el));

// Skills: tabs drive the square's pose; the pointer tilts it in 3D
const skills = document.querySelector(".skills");
const tabs = [...document.querySelectorAll(".tab")];
const label = document.getElementById("sqLabel");

tabs.forEach((tab, i) => {
  tab.querySelector("button").addEventListener("click", () => {
    tabs.forEach((t, k) => {
      const on = k === i;
      t.classList.toggle("active", on);
      t.querySelector("button").setAttribute("aria-selected", on);
    });
    skills.dataset.state = i;
    label.textContent = String(i + 1).padStart(2, "0");
  });
});

if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const box = document.querySelector(".sq-box");
  const wrap = document.querySelector(".sq-wrap");
  window.addEventListener("pointermove", (e) => {
    const r = wrap.getBoundingClientRect();
    const x = (e.clientX - (r.left + r.width / 2)) / window.innerWidth;
    const y = (e.clientY - (r.top + r.height / 2)) / window.innerHeight;
    box.classList.add("live");
    box.style.setProperty("--ry", `${x * 40}deg`);
    box.style.setProperty("--rx", `${-y * 40}deg`);
  });
}