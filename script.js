
const $ = s => document.querySelector(s);

// ===============================
// 1. SKILLS SECTION
// ===============================

const skills = [
  ["HTML5", 90],
  ["CSS3", 88],
  ["JavaScript", 82],
  ["Tailwind CSS", 85],
  ["React.js", 80],
  ["Node.js", 75],
  ["Express.js", 75],
  ["MongoDB", 75],
  ["MySQL", 65],
  ["Git / GitHub", 78]
];

skills.forEach(([n, v]) => {
  const d = document.createElement("div");
  d.className = "glass sk";

  d.innerHTML = `
    <div class="top">
      <span>${n}</span>
      <em>${v}%</em>
    </div>
    <div class="track">
      <div data-w="${v}"></div>
    </div>
  `;

  $("#skillGrid").appendChild(d);
});


// ===============================
// 2. SCROLL REVEAL ANIMATION
// ===============================

const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;

  e.target.classList.add("show");

  e.target.querySelectorAll("[data-w]").forEach(b => {
    b.style.width = b.dataset.w + "%";
  });

  io.unobserve(e.target);
}), { threshold: 0.15 });

document.querySelectorAll(".reveal").forEach(el => {
  io.observe(el);
});


// ===============================
// 3. ACTIVE NAVIGATION
// ===============================

const links = [
  ...document.querySelectorAll("#links a[href^='#']")
];

const so = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) {
    links.forEach(a => {
      a.classList.toggle(
        "active",
        a.getAttribute("href") === "#" + e.target.id
      );
    });
  }
}), {
  rootMargin: "-45% 0px -50% 0px"
});

document.querySelectorAll("section[id]").forEach(s => {
  so.observe(s);
});


// ===============================
// 4. MOBILE MENU
// ===============================

const ul = $("#links");

$("#menu").onclick = () => {
  ul.classList.toggle("open");
};

ul.addEventListener("click", e => {
  if (e.target.tagName === "A") {
    ul.classList.remove("open");
  }
});


// ===============================
// 5. DARK / LIGHT THEME
// ===============================

$("#theme").onclick = () => {
  const r = document.documentElement;

  const dark = r.dataset.theme
    ? r.dataset.theme === "dark"
    : !matchMedia("(prefers-color-scheme: light)").matches;

  r.dataset.theme = dark ? "light" : "dark";
};


// ===============================
// 6. TYPING ANIMATION
// ===============================

const roles = [
  "Full Stack MERN Developer",
  "React + Node.js Builder",
  "SDE Aspirant",
  "Problem Solver"
];

let ri = 0;
let ci = 0;
let del = false;

(function tick() {
  const w = roles[ri];

  ci += del ? -1 : 1;

  $("#typed").textContent = "> " + w.slice(0, ci);

  let d = del ? 35 : 70;

  if (!del && ci === w.length) {
    del = true;
    d = 1400;
  } else if (del && ci === 0) {
    del = false;
    ri = (ri + 1) % roles.length;
    d = 300;
  }

  setTimeout(tick, d);
})();


// ===============================
// 7. PROJECT CARD GLOW EFFECT
// ===============================

document.querySelectorAll(".proj").forEach(p => {
  p.addEventListener("pointermove", e => {
    const r = p.getBoundingClientRect();

    p.style.setProperty("--mx", (e.clientX - r.left) + "px");
    p.style.setProperty("--my", (e.clientY - r.top) + "px");
  });
});


// ===============================
// 8. AI ASSISTANT (SCRIPTED)
// ===============================

const qa = {
  "Who is Abhishek?":
    "Abhishek Mishra is a Full Stack MERN developer from Mumbai, currently pursuing his M.Sc. IT at Mumbai University.",

  "What is his tech stack?":
    "HTML5, CSS3, JavaScript, Tailwind CSS, React.js, Node.js, Express.js, MongoDB, MySQL and Git/GitHub.",

  "What has he built?":
    "VSMS, a vehicle service management system with auth and admin tools, and DIGI-MARKET, a MERN web app. See the projects section.",

  "Is he available?":
    "Yes, he’s open to internships and job offers. Use the form on the left or email cmabhishek50@gmail.com."
};

Object.keys(qa).forEach(q => {
  const b = document.createElement("button");

  b.textContent = q;

  b.onclick = () => {
    const log = $("#log");

    log.insertAdjacentHTML(
      "beforeend",
      `<div class="msg me"></div>`
    );

    log.lastChild.textContent = q;

    log.insertAdjacentHTML(
      "beforeend",
      `<div class="msg bot">…</div>`
    );

    const bot = log.lastChild;

    log.scrollTop = log.scrollHeight;

    setTimeout(() => {
      bot.textContent = qa[q];
      log.scrollTop = log.scrollHeight;
    }, 500);
  };

  $("#qs").appendChild(b);
});


// ===============================
// 9. CONTACT FORM
// ===============================

$("#form").addEventListener("submit", e => {
  e.preventDefault();

  const f = new FormData(e.target);

  const body = encodeURIComponent(
    `${f.get("message")}\n\n— ${f.get("name")} (${f.get("email")})`
  );

  location.href =
    `mailto:cmabhishek50@gmail.com?subject=${encodeURIComponent(
      "Portfolio message from " + f.get("name")
    )}&body=${body}`;

  $("#status").textContent = "> opening your email app…";
});


// ===============================
// 10. DYNAMIC COPYRIGHT YEAR
// ===============================

$("#yr").textContent = new Date().getFullYear();


// ===============================
// 11. NEURAL NETWORK BACKGROUND
// ===============================

const cv = $("#net");
const cx = cv.getContext("2d");

let W, H, pts = [];

const mouse = {
  x: -999,
  y: -999
};

function size() {
  W = cv.width = innerWidth;
  H = cv.height = innerHeight;

  pts = Array.from(
    {
      length: Math.min(90, Math.floor(W * H / 16000))
    },
    () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35
    })
  );
}

addEventListener("resize", size);

addEventListener("pointermove", e => {
  mouse.x = e.clientX;
  mouse.y = e.clientY;
});

size();

const still = matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

function draw() {
  const dark =
    getComputedStyle(document.documentElement)
      .getPropertyValue("--bg").trim().length &&
    getComputedStyle(document.body).backgroundColor !==
      "rgb(243, 245, 255)";

  const col = dark
    ? "34,211,238"
    : "109,70,230";

  cx.clearRect(0, 0, W, H);

  pts.forEach((p, i) => {

    if (!still) {
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0 || p.x > W) p.vx *= -1;
      if (p.y < 0 || p.y > H) p.vy *= -1;
    }

    cx.fillStyle = `rgba(${col},.7)`;

    cx.beginPath();
    cx.arc(p.x, p.y, 1.6, 0, 6.3);
    cx.fill();

    for (let j = i + 1; j < pts.length; j++) {
      const q = pts[j];

      const d = Math.hypot(
        p.x - q.x,
        p.y - q.y
      );

      if (d < 130) {
        cx.strokeStyle =
          `rgba(${col},${.16 * (1 - d / 130)})`;

        cx.beginPath();
        cx.moveTo(p.x, p.y);
        cx.lineTo(q.x, q.y);
        cx.stroke();
      }
    }

    const m = Math.hypot(
      p.x - mouse.x,
      p.y - mouse.y
    );

    if (m < 160) {
      cx.strokeStyle =
        `rgba(244,114,182,${.5 * (1 - m / 160)})`;

      cx.beginPath();
      cx.moveTo(p.x, p.y);
      cx.lineTo(mouse.x, mouse.y);
      cx.stroke();
    }
  });

  if (!still) {
    requestAnimationFrame(draw);
  }
}

draw();
