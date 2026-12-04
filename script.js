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
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const field = document.createElement("div");
  field.className = "petal-field";
  field.setAttribute("aria-hidden", "true");
  const colors = ["#ffc2dc", "#ffa8cc", "#ffd9e8", "#ff9dc4"];
  const count = window.innerWidth < 700 ? 22 : 42;

  for (let i = 0; i < count; i++) {
    const p = document.createElement("i");
    const size = 7 + Math.random() * 10;               // bigger = closer
    p.className = "fp";
    p.style.setProperty("--x", Math.random() * 100 + "vw");
    p.style.setProperty("--s", size.toFixed(1) + "px");
    p.style.setProperty("--t", (11 + Math.random() * 12).toFixed(1) + "s");
    p.style.setProperty("--d", "-" + (Math.random() * 22).toFixed(1) + "s");
    p.style.setProperty("--dx", (Math.random() * 40 - 28).toFixed(1) + "vw");
    p.style.setProperty("--c", colors[i % colors.length]);
    p.style.setProperty("--o", (0.45 + (size - 7) / 17 * 0.5).toFixed(2));
    if (size < 9) p.style.filter = "blur(.6px)";
    field.appendChild(p);
  }
  document.body.prepend(field);
}
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const av = document.querySelector(".avatar");
  const fx = av && av.querySelector(".avatar-fx");
  const photo = av && av.querySelector(".avatar-photo");
  if (fx && photo) {
    window.addEventListener("pointermove", (e) => {
      const r = av.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) / (window.innerWidth / 2);
      const dy = (e.clientY - (r.top + r.height / 2)) / (window.innerHeight / 2);
      const cl = (v) => Math.max(-1, Math.min(1, v));
      fx.style.setProperty("--ay", `${cl(dx) * 22}deg`);
      fx.style.setProperty("--ax", `${-cl(dy) * 22}deg`);
      photo.style.setProperty("--gx", `${50 + cl(dx) * 40}%`);
      photo.style.setProperty("--gy", `${50 + cl(dy) * 40}%`);
    });
    document.documentElement.addEventListener("pointerleave", () => {
      fx.style.setProperty("--ax", "0deg");
      fx.style.setProperty("--ay", "0deg");
    });
  }
}