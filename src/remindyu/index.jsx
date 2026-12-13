import { useEffect, useRef, useState } from "react";
import "./RemindYu.css";

const PLAY_URL =
  "https://play.google.com/store/apps/details?id=au.yuniverse.remindyu&pcampaignid=yuniverse_website";

const BELL =
  "M278.03,221.41l5.83-84.49-41.61-75.24-52.3-21.2V14.97l-14.97-14.97h-35.39l-14.97,14.97v25.52l-52.3,21.2-41.61,75.24,5.83,84.49L0,262.72l15.17,56.86h284.26l15.17-56.86-36.55-41.31ZM166.44,35.59h-18.29v-6.68l3.9-3.9h10.5l3.9,3.9v6.68Z";
const BELL_FOOT = "117.54 329.77 120.02 358.53 140.37 377.53 174.22 377.53 194.57 358.53 197.04 329.77 117.54 329.77";

const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];

const COLOURS = ["#1e1e1e", "#c46e6e", "#b9814f", "#b8a242", "#86a443", "#4d9068", "#3e8a87", "#5884b6", "#6554b5", "#8b4cb6"];

const SHOTS = [
  ["Dashboard", "Your month at a glance"],
  ["RemindersForTheDay", "Today, in order"],
  ["ReminderList", "Every reminder, with its icon"],
  ["TimedReminder", "Once, daily, weekly or yearly"],
  ["LinkedReminder", "Linked to another reminder"],
  ["BeforeBreakfastReminder", "Anchored to a meal"],
  ["PriorityPresetsNagging", "Priority presets"],
  ["AlarmReminder", "Full-screen alarm"],
];

const PRIO_TEXT = {
  High: "Full-screen alarm that requires dismissal, vibration pattern, re-alerts every 15 min.",
  Medium: "Standard notification, short vibration, re-alerts every 30 min.",
  Low: "Set its sound, vibration and nag interval in Priority Presets.",
  Custom: "Set the sound, vibration and nag interval for just this reminder.",
};

const MEALS = { Break: ["Breakfast", "7:00 AM"], Lunch: ["Lunch", "12:30 PM"], Dinner: ["Dinner", "6:30 PM"], Snack: ["Snack", "3:00 PM"] };

const NAG_LINES = ["It's back.", "Still here.", "Back again.", "You can keep going.", "So can it.", "The plants are still thirsty."];

const prefersStill = () =>
  typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function Seg({ options, value, onChange }) {
  return (
    <div className="seg">
      {options.map((o) => (
        <button key={o} type="button" aria-pressed={o === value} onClick={() => onChange(o)}>
          {o}
        </button>
      ))}
    </div>
  );
}

/* The app's opening: dither blooms in, the bell and the wordmark rise.
   About 2.3 seconds, ends early on any tap, key or scroll, and never runs
   under reduced motion. */
function Intro() {
  const [state, setState] = useState(() => (prefersStill() ? "gone" : "in"));
  const ref = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    if (state !== "in") return;
    const html = document.documentElement;
    html.style.overflow = "hidden";
    const dc = canvasRef.current;
    const dx = dc.getContext("2d");
    let W = 0, H = 0, img = null, raf = 0, ended = false, fadeTimer = 0;
    const size = () => {
      W = dc.width = Math.ceil(window.innerWidth / 3);
      H = dc.height = Math.ceil(window.innerHeight / 3);
      img = dx.createImageData(W, H);
    };
    size();
    window.addEventListener("resize", size);
    const t0 = performance.now();
    const frame = (now) => {
      const t = now - t0, k = Math.min(1, t / 1200), s = t / 1000, d = img.data;
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
        const nx = x / W - 0.5, ny = ((y / H - 0.5) * H) / W, r = Math.hypot(nx, ny) * 2;
        let v = 0.5 + 0.25 * Math.sin(x * 0.07 + s * 1.3) + 0.25 * Math.sin(y * 0.06 - s + x * 0.025);
        v *= Math.min(1, Math.max(0, (r - 0.35) / 0.5)) * k;
        const on = v * 16 > BAYER[(y % 4) * 4 + (x % 4)], i = (y * W + x) * 4;
        d[i] = d[i + 1] = d[i + 2] = on ? 141 : 204;
        d[i + 3] = 255;
      }
      dx.putImageData(img, 0, 0);
      if (!ended) raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    let goRaf = requestAnimationFrame(() => {
      goRaf = requestAnimationFrame(() => ref.current && ref.current.classList.add("go"));
    });
    const events = ["pointerdown", "keydown", "wheel", "touchstart"];
    const end = () => {
      if (ended) return;
      ended = true;
      clearTimeout(auto);
      events.forEach((e) => window.removeEventListener(e, end));
      if (ref.current) ref.current.classList.add("out");
      html.style.overflow = "";
      fadeTimer = setTimeout(() => setState("gone"), 500);
    };
    const auto = setTimeout(end, 2300);
    events.forEach((e) => window.addEventListener(e, end, { passive: true }));
    ref.current.querySelector(".skip").addEventListener("click", end);

    return () => {
      ended = true;
      cancelAnimationFrame(raf);
      cancelAnimationFrame(goRaf);
      clearTimeout(auto);
      clearTimeout(fadeTimer);
      window.removeEventListener("resize", size);
      events.forEach((e) => window.removeEventListener(e, end));
      html.style.overflow = "";
    };
  }, [state]);

  if (state === "gone") return null;
  const word = "remind.yu".split("");
  return (
    <div className="intro" ref={ref}>
      <canvas ref={canvasRef} aria-hidden="true" />
      <div className="intro-in" aria-hidden="true">
        <div className="badge">
          <svg viewBox="0 0 314.59 377.53"><path d={BELL} /><polygon points={BELL_FOOT} /></svg>
        </div>
        <p className="intro-mark">
          {word.map((ch, i) => (
            <span key={i} style={{ "--i": i }}>{ch}</span>
          ))}
        </p>
      </div>
      <button type="button" className="skip">Skip</button>
    </div>
  );
}

/* Dithered circle from the app: the ring's edge drifts on slow random waves. */
function Ring() {
  const ref = useRef(null);

  useEffect(() => {
    const cv = ref.current;
    const ctx = cv.getContext("2d");
    const bell = new Path2D(BELL + "M117.54,329.77l2.48,28.76,20.35,19h33.85l20.35-19,2.47-28.76Z");
    let p = 0.72, raf = 0;
    const draw = () => {
      const s = cv.clientWidth, dpr = window.devicePixelRatio || 1;
      if (!s) return;
      const px = Math.round(s * dpr);
      if (cv.width !== px || cv.height !== px) { cv.width = px; cv.height = px; }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, s, s);
      const c = s / 2, R = s * 0.48, r = R * 0.8, g = Math.max(2, Math.round(s / 110));
      ctx.fillStyle = "#171717";
      ctx.beginPath();
      ctx.arc(c, c, r, 0, 7);
      ctx.fill();
      for (let y = 0; y < s; y += g) for (let x = 0; x < s; x += g) {
        const dx = x + g / 2 - c, dy = y + g / 2 - c, d = Math.hypot(dx, dy);
        if (d < r - 1 || d > R) continue;
        const a = Math.atan2(dy, dx), u = (d - r) / (R - r);
        const w = 0.55 + 0.3 * Math.sin(a * 2 + p * 6.283) + 0.25 * Math.sin(a * 5 - p * 4.1 + u * 4) + 0.15 * Math.sin(a * 9 + p * 2.7);
        const k = Math.max(0, Math.min(1, w * (1.2 - u)));
        if (k * 16 > BAYER[((y / g) % 4) * 4 + ((x / g) % 4)]) ctx.fillRect(x, y, g, g);
      }
      const bw = r * 0.62, sc = bw / 314.59;
      ctx.save();
      ctx.translate(c - bw / 2, c - (377.53 * sc) / 2);
      ctx.scale(sc, sc);
      ctx.fillStyle = "#d3d3d3";
      ctx.fill(bell);
      ctx.restore();
    };
    const ro = new ResizeObserver(draw);
    ro.observe(cv);
    if (!prefersStill()) {
      const t0 = performance.now();
      const tick = (now) => {
        p = (now - t0) / 9000;
        draw();
        raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }
    return () => {
      ro.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  return <canvas ref={ref} className="ring" aria-hidden="true" />;
}

/* A reminder you can try to dismiss. It keeps coming back until Complete. */
function IgnoreDemo() {
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);
  const [phase, setPhase] = useState("idle"); // idle | away | nudge
  const timer = useRef(0);

  useEffect(() => () => clearTimeout(timer.current), []);

  const dismiss = () => {
    if (phase === "away" || done) return;
    setPhase("away");
    const still = prefersStill();
    timer.current = setTimeout(() => {
      setCount((n) => n + 1);
      setPhase(still ? "idle" : "nudge");
    }, still ? 150 : 900);
  };

  const state = done
    ? "Completed"
    : count
      ? `Dismissed ${count === 1 ? "once" : count + " times"} · nagging again`
      : "6:00 PM · Medium";

  return (
    <div className="card day" aria-live="polite">
      <h2>Try to ignore it</h2>
      <p className="sub">This one is set to medium, so in the app it comes back every 30 minutes. Here it comes back straight away.</p>
      <div
        className={`item${phase === "away" ? " away" : ""}${phase === "nudge" ? " nudge" : ""}`}
        onAnimationEnd={() => setPhase("idle")}
      >
        <div className="tile" style={{ color: "#4d9068" }}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22c-4 0-7-3-7-7 0-4.5 7-13 7-13s7 8.5 7 13c0 4-3 7-7 7zm-3.5-7.5c0 2 1.4 3.6 3.3 4l.3-1.5c-1.2-.3-2.1-1.3-2.1-2.5z" /></svg>
        </div>
        <div>
          <b>Water the Plants</b>
          <small className={!done && count ? "miss" : ""}>{state}</small>
        </div>
      </div>
      <div className="acts">
        <button type="button" className="btn out" onClick={dismiss}>Dismiss</button>
        <button type="button" className="btn dark" onClick={() => setDone(true)}>Complete</button>
      </div>
      <p className="log">
        {done
          ? count
            ? "Done. That's the only thing that stopped it."
            : "Done. That's the only button that stops it."
          : count
            ? NAG_LINES[Math.min(count - 1, NAG_LINES.length - 1)]
            : ""}
        {done && (
          <button type="button" onClick={() => { setDone(false); setCount(0); }}>Undo</button>
        )}
      </p>
    </div>
  );
}

function Screens() {
  const box = useRef(null);
  const step = (d) => {
    const el = box.current;
    if (!el || !el.firstElementChild) return;
    el.scrollBy({ left: d * (el.firstElementChild.offsetWidth + 16), behavior: prefersStill() ? "auto" : "smooth" });
  };
  return (
    <section className="card shots-card">
      <h2>Have a look around</h2>
      <div
        className="shots"
        ref={box}
        tabIndex={0}
        aria-label="App screenshots"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
      >
        {SHOTS.map(([f, c]) => (
          <figure key={f}>
            <img src={`/images/remindyu/${f}.png`} alt={c} loading="lazy" width="1280" height="2856" />
            <figcaption>{c}</figcaption>
          </figure>
        ))}
      </div>
      <div className="nav">
        <button type="button" aria-label="Previous screen" onClick={() => step(-1)}>‹</button>
        <button type="button" aria-label="Next screen" onClick={() => step(1)}>›</button>
      </div>
    </section>
  );
}

export default function RemindYu() {
  const [prio, setPrio] = useState("High");
  const [when, setWhen] = useState("During");
  const [meal, setMeal] = useState("Break");
  const [colour, setColour] = useState(4);

  useEffect(() => {
    document.title = "remind.yu";

    const favicon = document.querySelector("link[rel~='icon']");
    const originalHref = favicon?.getAttribute("href");
    if (favicon) favicon.href = "/images/remindyu/remindyu-icon.svg";

    window.scrollTo(0, 0);

    const root = document.getElementById("root");
    const body = document.body;
    const html = document.documentElement;

    if (root) root.style.overflow = "visible";
    if (body) body.style.overflow = "visible";
    if (html) html.style.overflow = "visible";
    if (body) body.style.background = "#cccccc";
    if (html) html.style.background = "#cccccc";

    return () => {
      document.title = "The Yuniverse.";
      if (favicon && originalHref) favicon.href = originalHref;
      if (root) root.style.overflow = "";
      if (body) body.style.overflow = "";
      if (html) html.style.overflow = "";
      if (body) body.style.background = "";
      if (html) html.style.background = "";
    };
  }, []);

  const [mealName, mealTime] = MEALS[meal];
  const mealHelp = when === "During"
    ? `Reminding daily during ${mealName} at ${mealTime}.`
    : `Reminding daily 30 mins ${when.toLowerCase()} ${mealName}.`;

  return (
    <div className="rmy2">
      <Intro />

      <div className="wrap">
        <header className="bar">
          <a className="name" href="/remind.yu/">remind.yu</a>
          <nav>
            <a href="/">Yuniverse</a>
            <a href="/remind.yu/privacy/">Privacy</a>
            <a className="get" href={PLAY_URL}>Get the app</a>
          </nav>
        </header>

        <section className="hero">
          <div className="card count">
            <Ring />
            <h1>remind.yu</h1>
            <p>keeps reminding you until you tap Done</p>
            <a className="btn dark" href={PLAY_URL}>Get it on Google Play</a>
          </div>
          <IgnoreDemo />
        </section>

        <section className="grid">
          <div className="card feat">
            <h2>Choose how pushy it gets</h2>
            <p className="lead">Each priority has its own sound, vibration and nag interval.</p>
            <p className="label">Priority</p>
            <Seg options={["High", "Medium", "Low", "Custom"]} value={prio} onChange={setPrio} />
            <p className="help">{PRIO_TEXT[prio]}</p>
          </div>

          <div className="card feat">
            <h2>Link it to a meal</h2>
            <p className="lead">Set your mealtimes once. Reminders can follow them instead of a clock.</p>
            <p className="label">Reminder Type</p>
            <Seg options={["Before", "During", "After"]} value={when} onChange={setWhen} />
            <p className="label">Select Meal</p>
            <Seg options={["Break", "Lunch", "Dinner", "Snack"]} value={meal} onChange={setMeal} />
            <p className="help">{mealHelp}</p>
          </div>

          <div className="card feat">
            <h2>Chain one to the next</h2>
            <p className="lead">A linked reminder fires a set time before, during or after another one is done.</p>
            <div className="chain">
              <div className="row">
                <div className="tile" style={{ color: "#b9814f" }}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 19h14v2H4zM18 8h-1V5H3v8a5 5 0 0 0 5 5h4a5 5 0 0 0 5-5v-1h1a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2zm0 4h-1V9h1z" /></svg></div>
                <div><b>Morning Coffee</b><small>7:00 AM · Mon to Fri</small></div>
              </div>
              <div className="link" />
              <div className="row">
                <div className="tile" style={{ color: "#3e8a87" }}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 2h2v6H7zm4 0h2v6h-2zm4 0h2v6h-2zM5 9h14v3a7 7 0 0 1-6 6.9V22h-2v-3.1A7 7 0 0 1 5 12z" /></svg></div>
                <div><b>Brush Teeth</b><small>15 mins after Morning Coffee</small></div>
              </div>
              <div className="link" />
              <div className="row">
                <div className="tile" style={{ color: "#5884b6" }}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4-8 5-8-5V6l8 5 8-5z" /></svg></div>
                <div><b>Check Emails</b><small>10 mins after Brush Teeth</small></div>
              </div>
            </div>
          </div>

          <div className="card feat">
            <h2>Give it a colour</h2>
            <p className="lead">Every reminder gets its own icon and colour, so a full day still reads at a glance.</p>
            <div className="sw">
              {COLOURS.map((c, i) => (
                <button
                  key={c}
                  type="button"
                  style={{ "--c": c }}
                  aria-label={`Colour ${i + 1}`}
                  aria-pressed={i === colour}
                  onClick={() => setColour(i)}
                />
              ))}
            </div>
            <div className="preview" style={{ "--c": COLOURS[colour] }}>
              <div className="tile"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 5.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM9.8 8.9 7 23h2.1l1.8-8 2.1 2v6h2v-7.5l-2.1-2 .6-3A7.3 7.3 0 0 0 19 13v-2c-1.9 0-3.5-1-4.3-2.4l-1-1.6a2 2 0 0 0-1.7-1c-.3 0-.5.1-.8.1L6 8.3V13h2V9.6z" /></svg></div>
              <div><b>Morning Jog</b><small>6:00 AM · Weekly on Mon to Sat</small></div>
            </div>
          </div>

          <div className="card priv wide-card">
            <h2>Your reminders stay on your phone</h2>
            <div>
              <p>remind.yu doesn't ask for internet access, so it has no way to send your reminders anywhere. No account, no ads, no analytics.</p>
              <a href="/remind.yu/privacy/">Read the privacy policy</a>
            </div>
          </div>
        </section>

        <Screens />

        <section className="end">
          <h2>This is your reminder to get it.</h2>
          <a className="btn dark" href={PLAY_URL}>Get it on Google Play</a>
        </section>

        <footer className="foot">
          <a href="/remind.yu/privacy/">Privacy</a>
          <a href="/remind.yu/terms/">Terms</a>
          <span>&copy; 2026 Yuniverse Australia</span>
        </footer>
      </div>
    </div>
  );
}
