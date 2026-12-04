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