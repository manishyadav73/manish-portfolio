import { useRef, useState, useLayoutEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Sun, Moon } from "lucide-react";
import {
  profile,
  education,
  skillGroups,
  experience,
  ferrywala as ferry,
  prognosai,
  supportingProjects,
} from "./data/site";
gsap.registerPlugin(ScrollTrigger);

function Cart() {
  return (
    <svg
      className="cart"
      aria-hidden="true"
      viewBox="0 0 360 150"
      stroke="#241c13"
      strokeWidth="2.5"
      fill="none"
    >
      <ellipse cx="174" cy="144" rx="164" ry="4" fill="#503319" opacity=".2" />
      {[74, 255].map((x) => (
        <g key={x} transform={"translate(" + x + " 103)"}>
          <g className="wheel">
            <circle r="41" strokeWidth="6" />
            <circle r="37" />
            {Array.from({ length: 12 }, (_, i) => (
              <path
                key={i}
                transform={"rotate(" + i * 15 + ")"}
                strokeWidth="1.2"
                d="M0 -37L1 37"
              />
            ))}
            <circle r="7" fill="#c42f16" />
          </g>
        </g>
      ))}
      <path
        d="M74 103L255 102L291 57H36Z M111 57L74 103M222 57L255 102"
        strokeWidth="4"
      />
      {["#d83518", "#71933c", "#e8b94b", "#7c9032"].map((color, i) => (
        <g key={color} transform={"translate(" + (12 + i * 75) + " 0)"}>
          {Array.from({ length: 12 }, (_, j) => (
            <g
              key={j}
              transform={
                "translate(" +
                (31 + ((j % 5) - 2) * 12 + 5 * Math.sin(j)) +
                " " +
                (18 + Math.floor(j / 5) * 11 + 4 * Math.cos(j)) +
                ")"
              }
            >
              <circle r="10" fill={color} strokeWidth="1.5" />
              <path d="M-5 -9l6 3 3 -6" stroke="#244129" />
              <path d="M-6 -3l2 -2" stroke="#fff2ce" />
            </g>
          ))}
          <path fill="#ce9252" d="M-4 36L68 35L60 54H4Z" />
          <path
            strokeWidth="1.4"
            d="M0 42L64 41M3 47L62 46M11 36L15 53M49 36L46 53"
          />
        </g>
      ))}
      <path d="M4 52L315 50V66L4 69Z" fill="#236749" />
      <path d="M315 55L355 54" strokeWidth="7" />
      <path fill="#fff1d1" d="M92 49L122 48L114 90L79 82Z" />
      <path stroke="#ae2518" d="M99 50L88 82M104 50L93 83" />
    </svg>
  );
}
function Links() {
  return (
    <nav>
      <a href={ferry.live}>Live site ↗</a> <a href={ferry.github}>GitHub ↗</a>
    </nav>
  );
}
function Summary({ dialog }) {
  return (
    <dialog ref={dialog} aria-label="Quick view">
      <div className="tools">
        <button onClick={() => window.print()}>Print / Save résumé</button>
        <button onClick={() => dialog.current.close()}>Close ×</button>
      </div>
      <h2>Manish Kumar</h2>Full-stack developer · {profile.location}
      <nav>
        {["github", "linkedin", "instagram"].map((k, i) => (
          <a key={k} href={profile[k]}>
            {["GitHub", "LinkedIn", "Instagram"][i]}
          </a>
        ))}
      </nav>
      <h3>Education & experience</h3>
      {education.map((e) => (
        <p key={e.id}>
          {e.title} · {e.place} · {e.period} · {e.metricLabel} {e.metric}
        </p>
      ))}
      <p>
        {experience.role} · {experience.org} — {experience.summary}
      </p>
      <a href="/codevita-certificate.jpg">
        TCS CodeVita XIII · Global rank 5606
      </a>
      <h3>Projects</h3>
      {[
        ferry,
        {
          name: "DJ-NOVA (in development)",
          summary:
            "I’m building an autonomous DJ that transitions between tracks.",
        },
        prognosai,
        ...supportingProjects,
      ].map((p) => (
        <div key={p.name}>
          <p>
            <b>{p.name}</b> — {p.summary}
          </p>
          {p === ferry && <Links />}
        </div>
      ))}
      <h3>Skills</h3>
      {skillGroups.map((g) => (
        <div key={g.title}>
          {g.title} — {g.skills.join(", ")}
        </div>
      ))}
    </dialog>
  );
}
export default function App() {
  const dialog = useRef(null);
  const [night, setNight] = useState(false);
  const [accepted, setAccepted] = useState(false);
  useLayoutEffect(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from("h1", {
        rotation: -4,
        transformOrigin: "50% -30%",
        ease: "elastic.out(1,.45)",
        duration: 1.45,
      });
      gsap.fromTo(
        ".paint",
        { strokeDashoffset: 1 },
        { strokeDashoffset: 0, duration: 0.72, stagger: 0.57, ease: "none" },
      );
      const scrollTrigger = {
        trigger: ".hero",
        start: "top top",
        end: "bottom top",
        scrub: true,
        invalidateOnRefresh: true,
      };
      const travel = () => innerWidth * 0.49;
      gsap.to(".cart", { x: travel, ease: "none", scrollTrigger });
      gsap.to(".wheel", {
        rotation: () =>
          (travel() * 360) /
          (Math.PI *
            document.querySelector(".wheel").getBoundingClientRect().width),
        svgOrigin: "0 0",
        ease: "none",
        scrollTrigger,
      });
      gsap.to(".shutter", {
        scaleY: 0,
        transformOrigin: "top",
        ease: "none",
        scrollTrigger: {
          trigger: ".stall",
          start: "top 95%",
          end: "top 44%",
          scrub: true,
        },
      });
    });
    return () => media.revert();
  }, []);
  return (
    <main className={night ? "night" : ""}>
      <header>
        <strong>The Gali</strong>
        <span />
        <button
          className="toggle"
          aria-label="Night mode"
          aria-pressed={night}
          onClick={() => setNight(!night)}
        >
          <Sun />
          <i />
          <Moon />
        </button>
        <button onClick={() => dialog.current.showModal()}>Quick view</button>
      </header>
      <section className="hero">
        <div className="lane" />
        <h1 aria-label="Manish Kumar">
          <svg viewBox="0 0 600 140" aria-hidden="true">
            <mask id="ink">
              <g
                stroke="white"
                strokeWidth="44"
                fill="none"
                strokeLinejoin="round"
              >
                {[0, 300].map((x) => (
                  <path
                    key={x}
                    transform={"translate(" + x + " 0)"}
                    className="paint"
                    pathLength="1"
                    d="M0 121L36 10 38 125 78 13 78 123 117 12 118 123 156 12 157 123 195 12 195 123 232 12 232 123 270 12 270 123 300 16 300 126"
                  />
                ))}
              </g>
            </mask>
            <g mask="url(#ink)" fill="#b72312">
              <text
                x="22"
                y="102"
                fontSize="103"
                textLength="556"
                lengthAdjust="spacingAndGlyphs"
              >
                Manish Kumar
              </text>
              <path d="M80 121Q170 100 252 118Q180 114 80 126" />
            </g>
          </svg>
        </h1>
        <div className="intro">
          Full-stack developer · B.Tech CSE
          <br />I build with Java, Spring Boot and React.
          <a href="#ferry">Explore projects ↓</a>
        </div>
        <Cart />
      </section>
      <section id="ferry">
        <div className="stall">
          <img
            src="/shop.webp"
            loading="lazy"
            width="900"
            height="900"
            alt="Vegetable shop with a hanging scale"
          />
          <div className="shutter" />
          <div className="lights">
            {[0, 1, 2, 3, 4].map((i) => (
              <i
                key={i}
                style={{ transitionDelay: night ? i * 150 + "ms" : "0s" }}
              />
            ))}
          </div>
        </div>
        <article>
          <h2>FerryWala</h2>
          <p>
            I built a marketplace where people can find nearby street vendors
            and order from their carts.
          </p>
          <div className="receipt">
            <strong>Order demo</strong>
            <br />
            Tomatoes · 1 kg
            <div role="status">
              Customer sees{" "}
              <b>{accepted ? "Order accepted" : "Waiting for vendor"}</b>
            </div>
            <button onClick={() => setAccepted(!accepted)}>
              {accepted ? "Reset demo" : "Accept as vendor"}
            </button>
          </div>
          <details>
            <summary>How it works</summary>
            {ferry.detail}
            <p>{ferry.tech.join(" · ")}</p>
          </details>
          <Links />
        </article>
      </section>
      <Summary dialog={dialog} />
    </main>
  );
}
