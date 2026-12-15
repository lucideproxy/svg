const e=`<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Tidykeys | Typing Practice and Study Skills</title>
    <meta name="description" content="Free keyboarding lessons, printable practice lines, and simple study skills for students." />
    <link rel="icon" href="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2064%2064%22%3E%0A%20%20%3Crect%20width%3D%2264%22%20height%3D%2264%22%20rx%3D%2214%22%20fill%3D%22%233b4a6b%22%20%2F%3E%0A%20%20%3Crect%20x%3D%2213%22%20y%3D%2216%22%20width%3D%2238%22%20height%3D%2236%22%20rx%3D%228%22%20fill%3D%22%23d9dee8%22%20%2F%3E%0A%20%20%3Crect%20x%3D%2213%22%20y%3D%2213%22%20width%3D%2238%22%20height%3D%2232%22%20rx%3D%228%22%20fill%3D%22%23ffffff%22%20%2F%3E%0A%20%20%3Cpath%20d%3D%22M23%2023h18M23%2029h11%22%20stroke%3D%22%233b4a6b%22%20stroke-width%3D%223%22%20stroke-linecap%3D%22round%22%20%2F%3E%0A%20%20%3Crect%20x%3D%2226%22%20y%3D%2237%22%20width%3D%2212%22%20height%3D%223%22%20rx%3D%221.5%22%20fill%3D%22%23e8664a%22%20%2F%3E%0A%3C%2Fsvg%3E" type="image/svg+xml" />
    <style>:root {
  --ground: #eef1f6;
  --card: #ffffff;
  --ink: #1d2433;
  --muted: #5d6678;
  --line: #d9dee8;
  --slate: #3b4a6b;
  --slate-deep: #2b3753;
  --coral: #e8664a;
  --coral-soft: #fde4dd;
  --key: #f8f9fb;
  --font: Verdana, Geneva, Tahoma, sans-serif;
  --mono: ui-monospace, Menlo, Consolas, "Courier New", monospace;
}

* { box-sizing: border-box; }

body {
  margin: 0;
  background: var(--ground);
  color: var(--ink);
  font-family: var(--font);
  font-size: 0.95rem;
  line-height: 1.65;
}

a { color: var(--slate); }

.shell { display: grid; grid-template-columns: 250px minmax(0, 1fr); min-height: 100vh; }

.side { background: var(--slate); color: #dfe4ee; padding: 1.6rem 1.3rem; }
.side-in { position: sticky; top: 1.6rem; }
.mark { display: flex; align-items: center; gap: 0.6rem; color: var(--card); text-decoration: none; font-weight: 700; font-size: 1.15rem; margin-bottom: 2rem; }
.mark img { width: 36px; height: 36px; }
.side h2 { font-size: 0.72rem; letter-spacing: 0.14em; text-transform: uppercase; color: #aab4c8; margin: 1.4rem 0 0.5rem; }
.side ul { list-style: none; margin: 0; padding: 0; }
.side li a { display: block; padding: 0.35rem 0.6rem; border-radius: 6px; color: #dfe4ee; text-decoration: none; }
.side li a:hover { background: var(--slate-deep); color: var(--card); }

.content { padding: 2.4rem clamp(1.2rem, 4vw, 3.2rem) 0; max-width: 980px; }

.intro { background: var(--card); border-radius: 16px; padding: clamp(1.6rem, 4vw, 2.6rem); border: 1px solid var(--line); }
.intro h1 { font-size: clamp(1.8rem, 4vw, 2.6rem); line-height: 1.15; margin: 0 0 0.8rem; color: var(--slate-deep); }
.intro p { color: var(--muted); max-width: 60ch; margin: 0 0 1.6rem; }

.keys { display: grid; gap: 0.35rem; font-family: var(--mono); font-size: 0.85rem; user-select: none; overflow: hidden; }
.row { display: flex; gap: 0.35rem; }
.row:nth-child(2) { padding-left: 1.1rem; }
.row:nth-child(3) { padding-left: 2.2rem; }
.row span { width: 2.4rem; height: 2.4rem; display: grid; place-items: center; background: var(--key); border: 1px solid var(--line); border-bottom-width: 3px; border-radius: 6px; }
.row .home { background: var(--coral-soft); border-color: var(--coral); font-weight: 700; }

.part { margin: 2.6rem 0; }
.part > h2 { font-size: 1.45rem; margin: 0 0 0.3rem; color: var(--slate-deep); }
.part > p { color: var(--muted); margin: 0 0 1.3rem; max-width: 64ch; }

.lessons { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(2, 1fr); gap: 0.8rem; }
.lessons li { background: var(--card); border: 1px solid var(--line); border-radius: 12px; padding: 1rem 1.1rem; display: grid; grid-template-columns: auto 1fr; gap: 0.2rem 0.9rem; }
.lessons b { grid-row: span 2; font-family: var(--mono); color: var(--coral); font-size: 1.3rem; }
.lessons strong { font-size: 1rem; }
.lessons span { color: var(--muted); font-size: 0.88rem; }

.drill { background: var(--slate-deep); color: #f2f4f8; font-family: var(--mono); font-size: 0.95rem; border-radius: 12px; padding: 1.1rem 1.3rem; margin: 0 0 0.8rem; white-space: pre-wrap; line-height: 1.9; }
.drill-tag { display: inline-block; font-size: 0.75rem; font-weight: 700; color: var(--coral); background: var(--coral-soft); border-radius: 4px; padding: 0.1rem 0.5rem; margin-bottom: 0.4rem; }

.cards { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 1rem; }
.card { background: var(--card); border-radius: 12px; border-left: 4px solid var(--coral); padding: 1.2rem 1.3rem; }
.card h3 { margin: 0 0 0.4rem; font-size: 1.05rem; }
.card p { margin: 0; color: var(--muted); }

.check { background: var(--card); border-radius: 12px; padding: 1.2rem 1.4rem; border: 1px solid var(--line); }
.check ul { margin: 0; padding: 0; list-style: none; columns: 2; column-gap: 2rem; }
.check li { margin: 0 0 0.5rem; break-inside: avoid; }
.check li::before { content: "✓ "; color: var(--coral); font-weight: 700; }

.bottom { border-top: 1px solid var(--line); margin-top: 3rem; padding: 1.6rem 0 2.4rem; color: var(--muted); font-size: 0.85rem; display: flex; justify-content: space-between; flex-wrap: wrap; gap: 1rem; }
.bottom nav { display: flex; gap: 1.2rem; }

.policy { background: var(--card); border-radius: 16px; border: 1px solid var(--line); padding: clamp(1.6rem, 4vw, 2.6rem); max-width: 780px; }
.policy h1 { margin: 0 0 0.3rem; font-size: 2rem; color: var(--slate-deep); }
.policy h2 { font-size: 1.1rem; margin: 1.8rem 0 0.4rem; }
.policy .when { color: var(--muted); font-size: 0.88rem; margin: 0 0 1.6rem; }
.policy li { margin: 0.3rem 0; }

@media (max-width: 880px) {
  .shell { grid-template-columns: minmax(0, 1fr); }
  .side { padding: 1rem 1.2rem; }
  .side-in { position: static; }
  .side h2, .side ul { display: none; }
  .mark { margin: 0; }
  .lessons { grid-template-columns: 1fr; }
  .check ul { columns: 1; }
  .row { gap: 0.2rem; }
  .row:nth-child(2) { padding-left: 0.6rem; }
  .row:nth-child(3) { padding-left: 1.2rem; }
  .row span { width: 1.5rem; height: 1.9rem; font-size: 0.75rem; }
}
</style>
  </head>
  <body>
    <div class="shell">
      <header class="side">
        <div class="side-in">
          <a class="mark" href="#">
            <img src="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2064%2064%22%3E%0A%20%20%3Crect%20width%3D%2264%22%20height%3D%2264%22%20rx%3D%2214%22%20fill%3D%22%233b4a6b%22%20%2F%3E%0A%20%20%3Crect%20x%3D%2213%22%20y%3D%2216%22%20width%3D%2238%22%20height%3D%2236%22%20rx%3D%228%22%20fill%3D%22%23d9dee8%22%20%2F%3E%0A%20%20%3Crect%20x%3D%2213%22%20y%3D%2213%22%20width%3D%2238%22%20height%3D%2232%22%20rx%3D%228%22%20fill%3D%22%23ffffff%22%20%2F%3E%0A%20%20%3Cpath%20d%3D%22M23%2023h18M23%2029h11%22%20stroke%3D%22%233b4a6b%22%20stroke-width%3D%223%22%20stroke-linecap%3D%22round%22%20%2F%3E%0A%20%20%3Crect%20x%3D%2226%22%20y%3D%2237%22%20width%3D%2212%22%20height%3D%223%22%20rx%3D%221.5%22%20fill%3D%22%23e8664a%22%20%2F%3E%0A%3C%2Fsvg%3E" alt="" width="36" height="36" />
            Tidykeys
          </a>
          <h2>Keyboarding</h2>
          <ul>
            <li><a href="#lessons">Lesson path</a></li>
            <li><a href="#practice">Practice lines</a></li>
            <li><a href="#comfort">Posture &amp; comfort</a></li>
          </ul>
          <h2>Study skills</h2>
          <ul>
            <li><a href="#skills">Notes &amp; planning</a></li>
            <li><a href="#skills">Reviewing for tests</a></li>
          </ul>
          <h2>About</h2>
          <ul>
            <li><a href="#">Terms</a></li>
            <li><a href="#">Privacy</a></li>
          </ul>
        </div>
      </header>

      <main class="content">
        <section class="intro">
          <h1>Type calmly. Study steadily.</h1>
          <p>
            Tidykeys is a free set of keyboarding lessons and study habits for students. Learn where your fingers
            rest, build accuracy before speed, and pick up a few routines that make homework feel lighter.
          </p>
          <div class="keys" aria-hidden="true">
            <div class="row"><span>Q</span><span>W</span><span>E</span><span>R</span><span>T</span><span>Y</span><span>U</span><span>I</span><span>O</span><span>P</span></div>
            <div class="row"><span class="home">A</span><span class="home">S</span><span class="home">D</span><span class="home">F</span><span>G</span><span>H</span><span class="home">J</span><span class="home">K</span><span class="home">L</span><span class="home">;</span></div>
            <div class="row"><span>Z</span><span>X</span><span>C</span><span>V</span><span>B</span><span>N</span><span>M</span><span>,</span><span>.</span><span>/</span></div>
          </div>
        </section>

        <section class="part" id="lessons">
          <h2>The lesson path</h2>
          <p>Eight short lessons, about fifteen minutes each. Repeat a lesson until you can type its lines with fewer than two mistakes.</p>
          <ol class="lessons">
            <li><b>01</b><strong>The home row</strong><span>A S D F and J K L ; with the thumbs resting on the space bar.</span></li>
            <li><b>02</b><strong>Reaching for G and H</strong><span>Index fingers stretch to the middle and come straight back.</span></li>
            <li><b>03</b><strong>The top row</strong><span>E, I, R, and U first, then the rest of the row.</span></li>
            <li><b>04</b><strong>The bottom row</strong><span>Small, quiet reaches down without lifting the wrists.</span></li>
            <li><b>05</b><strong>Shift and capitals</strong><span>Use the shift key on the opposite hand from the letter.</span></li>
            <li><b>06</b><strong>Punctuation</strong><span>Periods, commas, question marks, and quotation marks.</span></li>
            <li><b>07</b><strong>Numbers</strong><span>The number row, one finger per column, eyes on the screen.</span></li>
            <li><b>08</b><strong>Full paragraphs</strong><span>Steady rhythm across real sentences, then a gentle speed check.</span></li>
          </ol>
        </section>

        <section class="part" id="practice">
          <h2>Practice lines</h2>
          <p>Type these into any plain text editor. Keep your eyes on the screen and say each letter quietly in your head.</p>
          <span class="drill-tag">Lesson 01</span>
          <pre class="drill">asdf jkl; asdf jkl; fdsa ;lkj
a sad lad; all fall; ask a lass; dad asks</pre>
          <span class="drill-tag">Lesson 03</span>
          <pre class="drill">fur jug rest true; the red tree is tall;
a quiet river flows past our street</pre>
          <span class="drill-tag">Lesson 08</span>
          <pre class="drill">Practice a little every day. Accuracy comes first, and speed follows on its own.</pre>
        </section>

        <section class="part" id="skills">
          <h2>Study skills that stick</h2>
          <p>Short guides written by teachers and tutors. Each one fits on a single printed page.</p>
          <div class="cards">
            <article class="card"><h3>Notes you will actually reread</h3><p>Leave a wide margin, write questions in it after class, and answer them the same evening.</p></article>
            <article class="card"><h3>Planning a school week</h3><p>List every due date on Sunday, break big tasks into small pieces, and give each piece a day.</p></article>
            <article class="card"><h3>Short, focused study blocks</h3><p>Twenty-five minutes of work, a five-minute break, and a phone in another room.</p></article>
            <article class="card"><h3>Reviewing before a test</h3><p>Quiz yourself instead of rereading. Write answers from memory, then check and correct them.</p></article>
          </div>
        </section>

        <section class="part" id="comfort">
          <h2>Posture &amp; comfort checklist</h2>
          <p>Comfortable typists make fewer mistakes and can practice longer without strain.</p>
          <div class="check">
            <ul>
              <li>Feet flat on the floor</li>
              <li>Screen at about eye level</li>
              <li>Elbows bent near a right angle</li>
              <li>Wrists floating, not resting</li>
              <li>Light touches on the keys</li>
              <li>A short stretch every half hour</li>
            </ul>
          </div>
        </section>

        <footer class="bottom">
          <span>© 2026 Tidykeys · Free typing and study help, made by volunteers.</span>
          <nav>
            <a href="#">Terms</a>
            <a href="#">Privacy</a>
          </nav>
        </footer>
      </main>
    </div>
  </body>
</html>
`;export{e as default};
