/* ===== TES FEST — The Enigma Society ===== */

const REGISTER_URL = "https://www.youtube.com/watch?v=QDia3e12czc";
const EVENT_DATE = new Date(2027, 0, 15, 16, 0, 0);

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Countdown ---------- */
const cd = {
  days: document.getElementById("cd-days"),
  hours: document.getElementById("cd-hours"),
  mins: document.getElementById("cd-mins"),
  secs: document.getElementById("cd-secs"),
};
const countdownEl = document.getElementById("countdown");
const closedNote = document.getElementById("closed-note");

function pad(n) {
  return String(n).padStart(2, "0");
}

function tickPulse(cell) {
  cell.classList.remove("tick");
  void cell.offsetWidth;
  cell.classList.add("tick");
}

function updateCountdown() {
  const diff = EVENT_DATE - new Date();

  if (diff <= 0) {
    countdownEl.hidden = true;
    closedNote.hidden = false;
    document.getElementById("band-register")?.remove();
    document.getElementById("band-label").textContent = "STATUS";
    document.querySelectorAll(".register-link").forEach((btn) => {
      btn.classList.add("is-closed");
      btn.textContent = "Registrations Closed";
    });
    clearInterval(cdTimer);
    return;
  }

  const d = Math.floor(diff / 86400000);
  const h = Math.floor(diff / 3600000) % 24;
  const m = Math.floor(diff / 60000) % 60;
  const s = Math.floor(diff / 1000) % 60;

  cd.days.textContent = pad(d);
  cd.hours.textContent = pad(h);
  cd.mins.textContent = pad(m);
  cd.secs.textContent = pad(s);
  tickPulse(cd.secs);
}

const cdTimer = setInterval(updateCountdown, 1000);
updateCountdown();

/* ---------- Scramble / decode title ---------- */
(function scrambleTitle() {
  const el = document.getElementById("scramble-title");
  const finalText = el.dataset.text;

  if (reduceMotion) {
    el.textContent = finalText;
    return;
  }

  const CHARS = "ABCDEFGHKMNPQRSTUVWXYZ0123456789#%&/<>§";
  const queue = [...finalText].map((ch, i) => ({
    ch,
    start: i * 4 + Math.floor(Math.random() * 12),
    end: i * 4 + 26 + Math.floor(Math.random() * 18),
  }));

  let frame = 0;

  function step() {
    let out = "";
    let settled = 0;

    for (const q of queue) {
      if (frame >= q.end) {
        out += q.ch;
        settled++;
      } else if (frame >= q.start) {
        out += q.ch === " " ? " " : CHARS[Math.floor(Math.random() * CHARS.length)];
      } else {
        out += q.ch === " " ? " " : " ";
      }
    }

    el.textContent = out;
    frame++;

    if (settled < queue.length) requestAnimationFrame(step);
  }

  setTimeout(step, 300);
})();

/* ---------- Scroll reveal ---------- */
(function initReveal() {
  document.querySelectorAll("[data-reveal-group]").forEach((group) => {
    const items = [...group.querySelectorAll(".reveal")];
    items.forEach((el, i) => {
      el.style.transitionDelay = reduceMotion ? "0ms" : `${Math.min(i * 110, 550)}ms`;
    });
  });

  if (reduceMotion) {
    document.querySelectorAll(".reveal").forEach((el) => el.classList.add("in"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
  );

  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
})();

/* ---------- Nav blur on scroll ---------- */
const nav = document.getElementById("nav");

function onScroll() {
  nav.classList.toggle("scrolled", window.scrollY > 24);
}

window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* ---------- Hero cursor glow ---------- */
(function heroGlow() {
  if (reduceMotion || !window.matchMedia("(pointer: fine)").matches) return;

  const hero = document.getElementById("hero");
  const glow = hero.querySelector(".hero-glow");
  let raf = null;

  hero.addEventListener("mousemove", (e) => {
    if (raf) return;
    raf = requestAnimationFrame(() => {
      const r = hero.getBoundingClientRect();
      glow.style.setProperty("--mx", `${e.clientX - r.left}px`);
      glow.style.setProperty("--my", `${e.clientY - r.top}px`);
      raf = null;
    });
  });
})();

/* ---------- Magnetic buttons ---------- */
(function magnetic() {
  if (reduceMotion || !window.matchMedia("(pointer: fine)").matches) return;

  document.querySelectorAll(".magnetic").forEach((btn) => {
    btn.addEventListener("mousemove", (e) => {
      const r = btn.getBoundingClientRect();
      const x = e.clientX - r.left - r.width / 2;
      const y = e.clientY - r.top - r.height / 2;
      btn.style.transform = `translate(${x * 0.16}px, ${y * 0.22}px)`;
    });

    btn.addEventListener("mouseleave", () => {
      btn.style.transform = "";
    });
  });
})();

/* ---------- Register links: keep target/rel in one place ---------- */
document.querySelectorAll(".register-link").forEach((a) => {
  a.href = REGISTER_URL;
  a.target = "_blank";
  a.rel = "noopener";
});
