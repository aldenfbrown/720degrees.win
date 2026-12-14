"use client";
import { useEffect, useState } from "react";
const events = [
  {
    name: "Ramp",
    num: "01",
    icon: "↗",
    tag: "AIR CONTROL",
    tip: "Build speed before leaving the ramp. Practice controlled rotations and prioritize clean landings over risky extra tricks.",
    drill: "Repeat consistent airs before attempting larger spins.",
  },
  {
    name: "Downhill",
    num: "02",
    icon: "↘",
    tag: "SPEED & LINE",
    tip: "Look ahead, choose a smooth route and avoid collisions. A clean run is more valuable than reckless speed.",
    drill: "Learn the course hazards and improve your line each attempt.",
  },
  {
    name: "Slalom",
    num: "03",
    icon: "≋",
    tag: "PRECISION",
    tip: "Plan your approach to each gate early. Make small steering corrections rather than sharp last-second turns.",
    drill: "Aim for a clean gate sequence before increasing speed.",
  },
  {
    name: "Jump",
    num: "04",
    icon: "⤴",
    tag: "TIMING",
    tip: "Carry momentum into the jumps and line up your approach. Learn the takeoff timing and avoid obstacles on landing.",
    drill: "Practice the same approach until your jumps are repeatable.",
  },
];
const steps = [
  "Learn the rotary joystick and kick/jump controls.",
  "Locate event entrances before exploring for points.",
  "Earn points and watch your available event tickets.",
  "Spend cash on equipment that addresses your weakest event.",
  "Enter an event before the Skate or Die timer expires.",
  "Repeat the event cycle and improve your medal results.",
];
export default function Home() {
  const [done, setDone] = useState<boolean[]>(steps.map(() => false));
  const [medals, setMedals] = useState<string[]>(events.map(() => "Not yet"));
  const [ready, setReady] = useState(false);
  useEffect(() => {
    try {
      const s = JSON.parse(localStorage.getItem("720-progress") || "null");
      if (
        s &&
        Array.isArray(s.done) &&
        s.done.length === steps.length &&
        Array.isArray(s.medals) &&
        s.medals.length === events.length
      ) {
        setDone(s.done);
        setMedals(s.medals);
      }
    } catch {}
    setReady(true);
  }, []);
  useEffect(() => {
    if (ready)
      try {
        localStorage.setItem("720-progress", JSON.stringify({ done, medals }));
      } catch {}
  }, [done, medals, ready]);
  const count = done.filter(Boolean).length;
  return (
    <>
      <header>
        <a className="brand" href="#top">
          720°<small> / By Face Plant</small>
        </a>
        <nav>
          <a href="#game-plan">Game Plan</a>
          <a href="#parks">Parks</a>
          <a href="#sessions">Sessions</a>
        </nav>
      </header>
      <main id="top">
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow">INSERT COIN • ATARI ARCADE / 1986</p>
            <h1>SKATE OR ...?</h1>
            <p className="intro">
              Master all four skate parks. Survive Skate City and chase the high
              score!
            </p>
            <a className="cta" href="#game-plan">
              THE GAME PLAN ↗
            </a>
          </div>
          <div className="art" aria-hidden="true">
            <div className="board">
              <span className="board-truck" />
              <span className="board-truck" />
            </div>
            <div className="logo720">720°</div>
            <span>SKATE CITY // 01</span>
          </div>
        </section>
        <div className="ticker">
          4 EVENTS <b>✦</b> 1 CITY <b>✦</b> NO TIME TO WASTE <b>✦</b> KEEP
          MOVING
        </div>
        <section id="game-plan">
          <p className="eyebrow">01 / THE GAME PLAN</p>
          <h2>Beat the streets.</h2>
          <p className="muted">
            720° is a score-driven arcade game. Treat a successful run as
            progressing through the event cycles, earning medals and surviving
            as long as possible—not a conventional final boss.
          </p>
          <div className="route">
            {steps.map((s, i) => (
              <article key={s}>
                <span className="number">0{i + 1}</span>
                <p>{s}</p>
              </article>
            ))}
          </div>
        </section>
        <section id="parks">
          <p className="eyebrow">02 / PARKS</p>
          <h2>Four skate parks to master.</h2>
          <div className="cards">
            {events.map((e) => (
              <article className="event" key={e.name}>
                <div className="eventtop">
                  <span>
                    {e.num} / {e.tag}
                  </span>
                  <strong>{e.icon}</strong>
                </div>
                <h3>{e.name}</h3>
                <p>{e.tip}</p>
                <div className="drill">
                  <b>PRACTICE DRILL</b>
                  <p>{e.drill}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
        <section className="split">
          <article>
            <p className="eyebrow">03 / GEAR SHOP</p>
            <h2>Spend smart.</h2>
            <p>
              Equipment includes boards, shoes, helmets and pads. Learn what
              each upgrade changes in your run rather than buying blindly.
              Prioritize control and survival when you are learning; invest in
              speed and trick potential as your consistency improves.
            </p>
            <p>Do not spend so long shopping that you miss your next event.</p>
          </article>
          <article className="danger">
            <p className="eyebrow">04 / SURVIVAL WARNING</p>
            <h2>Skate or die!</h2>
            <p>
              The killer bees are your punishment for lingering in Skate City.
              Keep track of the timer and your next event entrance. When the
              warning arrives, stop chasing optional points and head toward an
              available event.
            </p>
            <p>
              <strong>Survival first. Score second.</strong>
            </p>
          </article>
        </section>
        <section id="sessions">
          <p className="eyebrow">05 / PRACTICE SESSIONS</p>
          <h2>Track your sessions.</h2>
          <div className="tracker">
            <div>
              <div className="progresshead">
                <strong>
                  {count} / {steps.length} complete
                </strong>
                <button
                  onClick={() => {
                    setDone(steps.map(() => false));
                    setMedals(events.map(() => "Not yet"));
                  }}
                >
                  Reset
                </button>
              </div>
              <progress value={count} max={steps.length} />
              {steps.map((s, i) => (
                <label className="check" key={s}>
                  <input
                    type="checkbox"
                    checked={done[i]}
                    onChange={(e) =>
                      setDone((old) =>
                        old.map((v, j) => (j === i ? e.target.checked : v)),
                      )
                    }
                  />
                  <span>{s}</span>
                </label>
              ))}
            </div>
            <div>
              <h3>Personal best medals</h3>
              {events.map((e, i) => (
                <label className="medal" key={e.name}>
                  {e.name}
                  <select
                    value={medals[i]}
                    onChange={(ev) =>
                      setMedals((old) =>
                        old.map((v, j) => (j === i ? ev.target.value : v)),
                      )
                    }
                  >
                    {["Not yet", "Bronze", "Silver", "Gold"].map((m) => (
                      <option key={m}>{m}</option>
                    ))}
                  </select>
                </label>
              ))}
              <p className="muted">
                Progress is saved locally in this browser.
              </p>
            </div>
          </div>
        </section>
        <section>
          <p className="eyebrow">06 / HIGH SCORE</p>
          <h2>Make every run count.</h2>
          <p className="muted">
            Practice one event at a time, learn safe routes through the city,
            and compare your medal results across runs. Once you can reliably
            survive, add more scoring opportunities without sacrificing event
            access.
          </p>
        </section>
      </main>
      <footer>
        720° FIELD GUIDE • UNOFFICIAL FAN PROJECT
        <br />
        <small>
          Atari and 720° belong to their respective rights holders. Original
          artwork and general strategy guidance; no game ROMs included.
        </small>
      </footer>
    </>
  );
}
