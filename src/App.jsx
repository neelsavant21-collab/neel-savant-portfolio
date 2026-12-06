import { useEffect, useRef, useState } from "react";

/* ===== EDIT YOUR CONTENT HERE ===== */
const EMAIL = "neelsavant.work@gmail.com";
const MAIL = `mailto:${EMAIL}`;
const CAL = "https://cal.com/neel-savant-ugfmz7";
const CALL = { href: CAL, target: "_blank", rel: "noopener noreferrer" }; // every Book a Call button
const INSTAGRAM = "https://www.instagram.com/neelsavant.___?fqnt=MW43OXhuNzhlb2tsMg==";
const IG = { href: INSTAGRAM, target: "_blank", rel: "noopener noreferrer" };
const IgIcon = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none" /></svg>;
const PRICE = "Custom"; // put your price here, e.g. "$499"
const PRICE_NOTE = ""; // e.g. "/month"
const NAV = [["Work", "#top"], ["Services", "#services"], ["Process", "#process"], ["About", "#about"]];
const SERVICES = [
  { v: "motion", a: "Motion Graphics", b: "& 3D Animation", d: "Bringing ideas to life through stunning 3D visuals, dynamic motion graphics, cinematic animation, and creative visual effects." },
  { v: "talking", a: "Talking-head", b: "Edits", d: "Clean, engaging edits with smooth pacing, captions, sound design, and visual enhancements that keep viewers hooked and make every message stand out." },
  { v: "vfx", a: "Basic VFX", b: "& Compositing", d: "Seamless compositing, realistic visual effects, and cinematic enhancements that transform ordinary footage into extraordinary visuals." },
  { v: "short", a: "Short-Form", b: "& Social Media Editing", d: "Engaging reels and short-form videos crafted with dynamic pacing, creative transitions, captions, and sound design to keep audiences watching." },
];
const WHY = [
  ["Psychology-Driven", "I edit based on viewer retention graphs to keep eyes on the screen."],
  ["Creative Versatility", "From cinematic storytelling to fast-paced social content, I adapt my editing style to match the vision, audience, and purpose of every project."],
  ["Detail-Driven Craft", "Precision in every cut, transition, and visual detail."],
  ["Fast Turnaround", "48-72 hour delivery for short-form content. No more missed upload dates."],
];
const ico = (d) => <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">{d}</svg>;
const WHY_ICONS = [
  ico(<><path d="M4 20L15 9" /><path d="M14 4l1 2 2 1-2 1-1 2-1-2-2-1 2-1zM19 11l.7 1.3 1.3.7-1.3.7L19 15l-.7-1.3-1.3-.7 1.3-.7z" /></>),
  ico(<><path d="M20 4c-5 2-9 6-10 10l2 2c4-1 8-5 10-10z" /><path d="M10 14c-3 0-4 2-4 4-1 1-2 1-3 1 3 3 9 2 9-3" /></>),
  ico(<><path d="M4 17a8 8 0 1116 0" /><path d="M12 17l4-5" /><path d="M7 17h.01M17 17h.01M12 9h.01" /></>),
];
const STEPS = [
  ["Content received", "Drop your footage in our shared Google Drive/Dropbox."],
  ["Edit & Flow", "I apply pacing, sound design, and motion graphics."],
  ["Revisions", "You get 2 rounds of revisions."],
  ["Delivery & Reuse", "High-resolution files built for impact and ready to go viral."],
];
const STATS = [[40, "+", "Projects Delivered"], [3, "+", "Years Experience"], [99, "%", "Happy Clients"]];
const INCLUDED = ["3D Animation & Motion Graphics", "Talking-Head Videos", "Cinematic Video Editing", "VFX & Compositing", "Reels & Short-Form Editing", "Revisions included"];
const FAQ = [
  ["What is your typical turnaround time?", "Short-form content is delivered in 48-72 hours. Longer cinematic, VFX or motion projects are scoped together on our intro call."],
  ["Do you offer revisions?", "Yes. Every project includes 2 rounds of revisions so the final cut is exactly what you pictured."],
  ["Can you match my existing editing style?", "Absolutely. Send reference videos and I'll match your pacing, captions, sound design and overall look."],
  ["What do you need from me to start?", "Your raw footage via Google Drive or Dropbox, plus any references, brand assets and a short brief."],
];
/* ================================== */

const B = import.meta.env.BASE_URL;

function LazyVideo({ name, className }) {
  const r = useRef(null);
  useEffect(() => {
    const v = r.current;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { if (!v.getAttribute("src")) v.src = `${B}videos/${name}.mp4`; v.play().catch(() => {}); }
      else v.pause();
    }, { rootMargin: "250px" });
    io.observe(v);
    return () => io.disconnect();
  }, [name]);
  return <video ref={r} className={className} poster={`${B}posters/${name}.webp`} muted loop playsInline preload="none" />;
}

function Count({ to, suffix, run }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!run) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setN(to); return; }
    let raf;
    const t0 = performance.now();
    const tick = (t) => {
      const p = Math.min((t - t0) / 1800, 1);
      setN(Math.round(to * (1 - Math.pow(1 - p, 3)))); // ease-out
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [run, to]);
  return <span>{n}{suffix}</span>;
}

function Stats() {
  const r = useRef(null);
  const [run, setRun] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setRun(true); io.disconnect(); } }, { threshold: 0.35 });
    io.observe(r.current);
    return () => io.disconnect();
  }, []);
  return (
    <div className="stats" ref={r}>
      {STATS.map(([n, s, l]) => <div key={l} className="card"><strong><Count to={n} suffix={s} run={run} /></strong><span>{l}</span></div>)}
    </div>
  );
}

function Faq({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`faq ${open ? "open" : ""}`}>
      <button onClick={() => setOpen(!open)} aria-expanded={open}>{q}<i /></button>
      <div className="faq-a"><p>{a}</p></div>
    </div>
  );
}

export default function App() {
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dot = useRef(null);

  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add("in"), io.unobserve(e.target))), { threshold: 0.15 });
    document.querySelectorAll(".rv").forEach((el) => io.observe(el));
    const onScroll = () => setScrolled(window.scrollY > 30);
    const onMove = (e) => dot.current && (dot.current.style.transform = `translate(${e.clientX}px,${e.clientY}px)`);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onMove);
    return () => { io.disconnect(); window.removeEventListener("scroll", onScroll); window.removeEventListener("pointermove", onMove); };
  }, []);

  // Stacked service cards: each card sticks, the next slides over it; the covered card scales back and dims.
  useEffect(() => {
    const cards = [...document.querySelectorAll(".svc")];
    if (!cards.length || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let tops = [], raf = 0;
    const measure = () => {
      const vh = window.innerHeight;
      tops = cards.map((c) => parseFloat(getComputedStyle(c).top) || 0);
      // only stack a card if it fits on screen, so nothing is ever clipped
      cards.forEach((c, i) => c.classList.toggle("fit", c.offsetHeight + tops[i] + 12 <= vh));
      update();
    };
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      cards.forEach((c, i) => {
        const n = cards[i + 1];
        let p = 0;
        if (n && c.classList.contains("fit")) p = Math.min(1, Math.max(0, (vh - n.getBoundingClientRect().top) / (vh - tops[i + 1])));
        c.style.setProperty("--p", p.toFixed(3));
      });
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", measure); };
  }, []);

  const go = () => setMenu(false);
  return (
    <>
      <div className="cursor" ref={dot} />
      <header className={`nav ${scrolled ? "scrolled" : ""} ${menu ? "open" : ""}`}>
        <a href="#top" className="brand" onClick={go}><span className="logo"><svg viewBox="0 0 24 24" width="22" height="22" fill="#fff"><path d="M4 3h16a1 1 0 011 1v16a1 1 0 01-1 1H4a1 1 0 01-1-1V4a1 1 0 011-1zm1 2v2h2V5zm0 4v2h2V9zm0 4v2h2v-2zm0 4v2h2v-2zm12-12v2h2V5zm0 4v2h2V9zm0 4v2h2v-2zm0 4v2h2v-2zM10 8v8l5-4z" /></svg></span>NEEL SAVANT</a>
        <nav>{NAV.map(([l, h]) => <a key={l} href={h} onClick={go}>{l}</a>)}</nav>
        <a {...CALL} className="btn red sm" onClick={go}>Book Call</a>
        <button className="burger" aria-label="Menu" onClick={() => setMenu(!menu)}><span /><span /><span /></button>
      </header>

      <main>
        <section id="top" className="hero">
          <div className="silk" />
          <div className="hero-copy">
            <h1 className="rv up">I Make Videos <em>Impossible</em> to Ignore</h1>
            <p className="rv up d1">Motion graphics, basic vfx and cinematic editing that turn raw footage into powerful visual experiences.</p>
            <div className="row rv up d2"><a href="#services" className="btn red">View Work</a><a href="#pricing" className="btn ghost">See Pricing</a></div>
            <div className="proof rv up d3">
              <div className="avatars"><img src={`${B}img/avatars.png`} alt="Happy clients" width="144" height="56" /><b>+30</b></div>
              <div><div className="stars">★★★★★</div><p>40+ Projects. Multiple Styles.</p><p>One Creative Vision.</p></div>
            </div>
          </div>
          <div className="hero-card rv scale d2"><LazyVideo name="hero" /></div>
        </section>

        <section id="services" className="sec">
          <div className="head rv"><span className="tag">Services</span><h2>Our best <em>Services</em></h2><p>Everything you need to scale your content</p></div>
          {SERVICES.map((s, i) => (
            <article key={s.v} className={`svc ${i % 2 ? "flip" : ""}`} style={{ "--i": i }}>
              <div className="svc-v rv scale"><LazyVideo name={s.v} /></div>
              <div className="svc-t rv up">
                <h3>{s.a} <em>{s.b}</em></h3><p>{s.d}</p>
                <a {...CALL} className="btn red">Book Edit</a>
              </div>
            </article>
          ))}
        </section>

        <section id="why" className="sec why">
          <div className="head rv"><span className="tag">Why Me</span><h2>More Than Just Editing. I Create <em>Experiences</em></h2><p>Every cut, effect, and frame is crafted with purpose — blending creativity, technical skill, and storytelling to make visuals stand out.</p></div>
          <div className="why-grid">
            <div className="why-v rv scale"><LazyVideo name="hero" /><div className="why-cap"><h4>{WHY[0][0]}</h4><p>{WHY[0][1]}</p></div></div>
            <div className="why-l">{WHY.slice(1).map(([t, d], i) => <div key={t} className={`card rv up d${i}`}><span className="ico">{WHY_ICONS[i]}</span><h4>{t}</h4><p>{d}</p></div>)}</div>
          </div>
        </section>

        <section id="process" className="sec">
          <div className="head rv"><span className="tag">Process</span><h2>From Raw File to <em>Render.</em></h2><p>From raw footage to final render, here's exactly how we'll work together.</p></div>
          <div className="steps">{STEPS.map(([t, d], i) => <div key={t} className={`card step rv up d${i}`}><div className="step-top"><span className="dots">{[0, 1, 2, 3].map((k) => <i key={k} className={k <= i ? "on" : ""} />)}</span><span>0{i + 1}</span></div><div><h4>{t}</h4><p>{d}</p></div></div>)}</div>
          <div className="center rv up"><a {...CALL} className="btn red">Book A 15-min Call</a></div>
        </section>

        <section id="about" className="sec about">
          <div className="about-l rv up">
            <span className="tag">About Me</span><h2>NEEL <em>SAVANT</em></h2>
            <p>I'm a Video Editor and VFX Artist passionate about turning creative ideas into compelling visual experiences. With experience working on creator content, events, and diverse video projects, I bring storytelling, technical skill, and creativity to every edit.</p>
            <p>My approach combines cinematic visuals, intentional pacing, motion graphics, and visual effects to create work that looks polished, feels engaging, and leaves an impact.</p>
          </div>
          <div className="about-r rv up d1"><h4>Numbers that speak volumes</h4>
            <Stats />
          </div>
        </section>

        <section id="pricing" className="sec">
          <div className="head rv"><span className="tag">Pricing</span><h2>Simple <em>Pricing.</em></h2><p>A streamlined editing package designed for creators who want consistent, high-quality content without managing multiple freelancers.</p></div>
          <div className="price rv scale">
            <div className="price-h"><span>Project-Based Pricing</span><h3>Creative Work. Flexible Pricing</h3></div>
            <div className="price-b">
              <ul>{INCLUDED.map((x) => <li key={x}><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"><path d="M12 2c.7 5 3 7.3 8.500 8-5.500.7-7.800 3-8.500 8-.7-5-3-7.300-8.500-8C9 9.300 11.300 7 12 2z" /></svg>{x}</li>)}</ul>
              <div className="price-f"><div className="amt">{PRICE}<small>{PRICE_NOTE}</small></div><a {...CALL} className="btn red">Get Started</a></div>
            </div>
          </div>
        </section>

        <section id="contact" className="sec contact">
          <div className="rv up"><span className="tag">Contact Us</span><h2>Book a <em>Call</em></h2>
            <p>Schedule a quick call to discuss your content, editing needs, and workflow. We'll go over your goals and how we can support your channel.</p></div>
          <div className="card rv up d1">
            <h4>Email</h4><a className="mail" href={MAIL}>{EMAIL}</a>
            <h4>Follow Me On</h4><div className="soc"><a {...IG} className="btn ghost sm"><IgIcon />Instagram</a></div>
            <a {...CALL} className="btn red">Book a Call</a>
          </div>
        </section>

        <section id="faq" className="sec">
          <div className="head rv"><span className="tag">FAQ</span><h2>Frequently Asked <em>Questions.</em></h2><p>Common questions about our editing process, turnaround, and collaboration.</p></div>
          <div className="faqs rv up">{FAQ.map(([q, a]) => <Faq key={q} q={q} a={a} />)}</div>
        </section>
      </main>

      <footer>
        <div><a href="#top" className="brand">NEEL SAVANT</a><p>Professional video editing for brands, creators and short-form content.</p></div>
        <nav>{NAV.map(([l, h]) => <a key={l} href={h}>{l}</a>)}</nav>
        <nav><a {...IG}>Instagram</a></nav>
        <small>© 2026 Neel Savant</small>
      </footer>
    </>
  );
}
