const e=`<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Fernhill Community Library — Books, Programs &amp; Study Space in Larchmere</title>
    <meta name="description" content="Fernhill Community Library offers books, study rooms, homework help, and free programs for every age in Larchmere." />
    <link rel="icon" href="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2064%2064%22%3E%0A%20%20%3Crect%20x%3D%222%22%20y%3D%222%22%20width%3D%2260%22%20height%3D%2260%22%20rx%3D%2214%22%20fill%3D%22%233f5a46%22%20%2F%3E%0A%20%20%3Cpath%20d%3D%22M14%2018c6-2%2012-1%2018%203v27c-6-4-12-5-18-3Z%22%20fill%3D%22%23fbf8f3%22%20%2F%3E%0A%20%20%3Cpath%20d%3D%22M50%2018c-6-2-12-1-18%203v27c6-4%2012-5%2018-3Z%22%20fill%3D%22%23f1e8dc%22%20%2F%3E%0A%20%20%3Cpath%20d%3D%22M32%2021v27%22%20stroke%3D%22%23b5502f%22%20stroke-width%3D%222%22%20%2F%3E%0A%3C%2Fsvg%3E" type="image/svg+xml" />
    <style>:root {
  --paper: #fbf8f3;
  --ink: #2a2522;
  --soft: #6d625a;
  --rule: #e6ddd2;
  --clay: #b5502f;
  --clay-deep: #8f3d22;
  --moss: #3f5a46;
  --sand: #f1e8dc;
  --sky: #e7eef0;
  --card: #ffffff;
  --on-dark: #fdf6ee;
  --on-dark-soft: #e3d6c8;
  --lift: 0 10px 28px rgba(42, 37, 34, 0.08);
  --sans: "Avenir Next", "Segoe UI", "Helvetica Neue", Arial, sans-serif;
}

* { box-sizing: border-box; }

body {
  margin: 0;
  background: var(--paper);
  color: var(--ink);
  font-family: var(--sans);
  line-height: 1.65;
}

a { color: inherit; }

.frame { width: min(1080px, 90vw); margin: 0 auto; }

.notice-bar {
  background: var(--moss);
  color: var(--on-dark);
  font-size: 0.85rem;
}
.notice-bar .frame { display: flex; justify-content: space-between; gap: 1rem; padding: 0.45rem 0; flex-wrap: wrap; }

.masthead { background: var(--card); border-bottom: 1px solid var(--rule); }
.masthead .frame { display: flex; align-items: center; gap: 2rem; min-height: 84px; }
.logo { display: flex; align-items: center; gap: 0.75rem; text-decoration: none; }
.logo-glyph { width: 40px; height: 40px; }
.logo-text { display: grid; line-height: 1.15; }
.logo-text strong { font-size: 1.12rem; letter-spacing: 0.01em; }
.logo-text small { color: var(--soft); font-size: 0.78rem; text-transform: uppercase; letter-spacing: 0.12em; }
.menu { display: flex; gap: 1.6rem; margin-left: auto; font-size: 0.95rem; }
.menu a { text-decoration: none; color: var(--soft); }
.menu a:hover { color: var(--clay); }

.pill {
  display: inline-block;
  padding: 0.7rem 1.35rem;
  border-radius: 999px;
  border: 2px solid var(--clay);
  font-weight: 600;
  font-size: 0.95rem;
  text-decoration: none;
  cursor: pointer;
  font-family: inherit;
}
.pill-solid { background: var(--clay); color: var(--on-dark); }
.pill-solid:hover { background: var(--clay-deep); border-color: var(--clay-deep); }
.pill-line { background: transparent; color: var(--clay); }
.pill-line:hover { background: var(--sand); }

.welcome { padding: clamp(3.5rem, 8vw, 6rem) 0; background: var(--sand); }
.welcome .frame { display: grid; grid-template-columns: 1.5fr 1fr; gap: 3rem; align-items: center; }
.kicker { color: var(--moss); font-weight: 700; font-size: 0.82rem; text-transform: uppercase; letter-spacing: 0.14em; margin: 0 0 0.7rem; }
.welcome h1 { font-size: clamp(2.3rem, 5.5vw, 3.8rem); line-height: 1.05; margin: 0 0 1.1rem; letter-spacing: -0.02em; }
.intro { font-size: 1.15rem; color: var(--soft); max-width: 52ch; margin: 0 0 1.8rem; }
.welcome-links { display: flex; gap: 0.8rem; flex-wrap: wrap; }

.hours-card { background: var(--card); border-radius: 18px; padding: 1.8rem; box-shadow: var(--lift); }
.hours-card h2 { margin: 0 0 1rem; font-size: 1.15rem; }
.hours { margin: 0; display: grid; grid-template-columns: auto 1fr; gap: 0.45rem 1.2rem; }
.hours dt { font-weight: 600; }
.hours dd { margin: 0; color: var(--soft); text-align: right; }
.hours-note { margin: 1.1rem 0 0; font-size: 0.88rem; color: var(--moss); }

.band { padding: clamp(3rem, 7vw, 4.8rem) 0; }
.band-tint { background: var(--sky); }
.band h2 { font-size: clamp(1.6rem, 3.2vw, 2.3rem); margin: 0 0 0.35rem; letter-spacing: -0.01em; }
.band-lead { color: var(--soft); margin: 0 0 2rem; max-width: 60ch; }

.shelves { display: grid; grid-template-columns: repeat(auto-fit, minmax(230px, 1fr)); gap: 1.1rem; }
.shelf { background: var(--card); border-radius: 14px; padding: 1.4rem 1.5rem; border-left: 5px solid var(--moss); }
.shelf h3 { margin: 0 0 0.4rem; font-size: 1.08rem; }
.shelf p { margin: 0; color: var(--soft); font-size: 0.95rem; }

.events { list-style: none; margin: 0; padding: 0; display: grid; gap: 0.8rem; }
.event { display: grid; grid-template-columns: 88px 1fr auto; gap: 1.2rem; align-items: center; background: var(--card); border: 1px solid var(--rule); border-radius: 14px; padding: 1rem 1.2rem; }
.event-date { text-align: center; border-right: 1px solid var(--rule); padding-right: 1rem; }
.event-date b { display: block; font-size: 1.6rem; line-height: 1; color: var(--clay); }
.event-date span { font-size: 0.75rem; text-transform: uppercase; letter-spacing: 0.12em; color: var(--soft); }
.event h3 { margin: 0 0 0.15rem; font-size: 1.02rem; }
.event p { margin: 0; color: var(--soft); font-size: 0.92rem; }
.event-tag { font-size: 0.78rem; font-weight: 600; color: var(--moss); background: var(--sky); border-radius: 999px; padding: 0.25rem 0.7rem; white-space: nowrap; }

.split { display: grid; grid-template-columns: 1fr 1fr; gap: 3rem; align-items: start; }
.faq details { border-bottom: 1px solid var(--rule); padding: 0.9rem 0; }
.faq summary { font-weight: 600; cursor: pointer; }
.faq details p { margin: 0.6rem 0 0; color: var(--soft); }

.card-form { display: grid; gap: 1rem; background: var(--card); border-radius: 18px; padding: 1.9rem; box-shadow: var(--lift); }
.card-form h3 { margin: 0; font-size: 1.2rem; }
.card-form label { display: grid; gap: 0.3rem; font-size: 0.9rem; font-weight: 600; color: var(--soft); }
.card-form input, .card-form select {
  font: inherit;
  padding: 0.65rem 0.8rem;
  border: 1px solid var(--rule);
  border-radius: 10px;
  background: var(--paper);
  color: var(--ink);
}
.card-form input:focus, .card-form select:focus { outline: 2px solid var(--moss); outline-offset: 1px; }

.visit-list { list-style: none; margin: 1.4rem 0 0; padding: 0; display: grid; gap: 0.6rem; }
.visit-list li { display: grid; grid-template-columns: 7rem 1fr; gap: 1rem; }
.visit-list strong { color: var(--moss); }

.base { background: var(--ink); color: var(--on-dark-soft); padding: 2.4rem 0; font-size: 0.92rem; }
.base .frame { display: flex; justify-content: space-between; gap: 1.2rem; flex-wrap: wrap; align-items: center; }
.base nav { display: flex; gap: 1.3rem; flex-wrap: wrap; }
.base a { text-decoration: none; }
.base a:hover { color: var(--on-dark); }

.policy { width: min(740px, 90vw); margin: 0 auto; padding: 3rem 0 4.5rem; }
.policy h1 { font-size: 2rem; margin: 0 0 0.2rem; letter-spacing: -0.01em; }
.policy h2 { font-size: 1.12rem; margin: 2.1rem 0 0.4rem; color: var(--moss); }
.policy p { margin: 0.55rem 0; }
.policy ul { margin: 0.4rem 0 0.8rem; padding-left: 1.3rem; }
.policy li { margin: 0.3rem 0; }
.policy-date { color: var(--soft); font-size: 0.9rem; margin: 0 0 1.8rem; }

@media (max-width: 800px) {
  .menu { display: none; }
  .welcome .frame, .split { grid-template-columns: 1fr; }
  .event { grid-template-columns: 70px 1fr; }
  .event-tag { display: none; }
}
</style>
  </head>
  <body>
    <div class="notice-bar">
      <div class="frame">
        <span>Open today 9 AM – 8 PM</span>
        <span>Free Wi-Fi and study rooms for card holders</span>
      </div>
    </div>

    <header class="masthead">
      <div class="frame">
        <a class="logo" href="#">
          <img class="logo-glyph" src="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2064%2064%22%3E%0A%20%20%3Crect%20x%3D%222%22%20y%3D%222%22%20width%3D%2260%22%20height%3D%2260%22%20rx%3D%2214%22%20fill%3D%22%233f5a46%22%20%2F%3E%0A%20%20%3Cpath%20d%3D%22M14%2018c6-2%2012-1%2018%203v27c-6-4-12-5-18-3Z%22%20fill%3D%22%23fbf8f3%22%20%2F%3E%0A%20%20%3Cpath%20d%3D%22M50%2018c-6-2-12-1-18%203v27c6-4%2012-5%2018-3Z%22%20fill%3D%22%23f1e8dc%22%20%2F%3E%0A%20%20%3Cpath%20d%3D%22M32%2021v27%22%20stroke%3D%22%23b5502f%22%20stroke-width%3D%222%22%20%2F%3E%0A%3C%2Fsvg%3E" alt="" />
          <span class="logo-text">
            <strong>Fernhill Community Library</strong>
            <small>Larchmere Public Libraries</small>
          </span>
        </a>
        <nav class="menu">
          <a href="#collections">Collections</a>
          <a href="#events">Events</a>
          <a href="#card">Library Card</a>
          <a href="#visit">Visit</a>
        </nav>
      </div>
    </header>

    <main>
      <section class="welcome">
        <div class="frame">
          <div>
            <p class="kicker">Your neighborhood library</p>
            <h1>A place to read, study, and gather.</h1>
            <p class="intro">
              Borrow books and audiobooks, reserve a quiet study room, get homework help after school,
              or join a free class. Everyone in Larchmere is welcome.
            </p>
            <div class="welcome-links">
              <a class="pill pill-solid" href="#card">Get a Library Card</a>
              <a class="pill pill-line" href="#events">See What's On</a>
            </div>
          </div>
          <aside class="hours-card">
            <h2>Hours</h2>
            <dl class="hours">
              <dt>Monday – Thursday</dt><dd>9 AM – 8 PM</dd>
              <dt>Friday</dt><dd>9 AM – 6 PM</dd>
              <dt>Saturday</dt><dd>10 AM – 5 PM</dd>
              <dt>Sunday</dt><dd>1 PM – 5 PM</dd>
            </dl>
            <p class="hours-note">Book drop open around the clock.</p>
          </aside>
        </div>
      </section>

      <section id="collections" class="band">
        <div class="frame">
          <h2>Find something good</h2>
          <p class="band-lead">Our shelves are chosen with the community, and anything we don't have can be requested from partner libraries.</p>
          <div class="shelves">
            <article class="shelf">
              <h3>Children's Room</h3>
              <p>Picture books, early readers, chapter series, and a weekly story corner.</p>
            </article>
            <article class="shelf">
              <h3>Teen Zone</h3>
              <p>Graphic novels, test prep guides, and a homework table staffed every weekday.</p>
            </article>
            <article class="shelf">
              <h3>Fiction &amp; Nonfiction</h3>
              <p>New releases, book club sets, local history, and large-print editions.</p>
            </article>
            <article class="shelf">
              <h3>Digital Library</h3>
              <p>E-books, audiobooks, and research databases you can use from home with your card.</p>
            </article>
            <article class="shelf">
              <h3>Study Rooms</h3>
              <p>Four quiet rooms with whiteboards, bookable for up to two hours a day.</p>
            </article>
            <article class="shelf">
              <h3>Makerspace</h3>
              <p>A 3D printer, sewing machines, and craft supplies during supervised open hours.</p>
            </article>
          </div>
        </div>
      </section>

      <section id="events" class="band band-tint">
        <div class="frame">
          <h2>Coming up this month</h2>
          <p class="band-lead">All programs are free. Some have limited seats, so sign up at the front desk.</p>
          <ul class="events">
            <li class="event">
              <div class="event-date"><b>04</b><span>Tue</span></div>
              <div><h3>Homework Help Hour</h3><p>Volunteer tutors for grades 3–8, 3:30–4:30 PM.</p></div>
              <span class="event-tag">Students</span>
            </li>
            <li class="event">
              <div class="event-date"><b>07</b><span>Fri</span></div>
              <div><h3>Toddler Story Time</h3><p>Songs, rhymes, and picture books, 10:30 AM.</p></div>
              <span class="event-tag">Ages 1–4</span>
            </li>
            <li class="event">
              <div class="event-date"><b>12</b><span>Wed</span></div>
              <div><h3>Intro to Spreadsheets</h3><p>A hands-on computer lab class, 6:00 PM.</p></div>
              <span class="event-tag">Adults</span>
            </li>
            <li class="event">
              <div class="event-date"><b>15</b><span>Sat</span></div>
              <div><h3>Board Game Afternoon</h3><p>Classic and new games for families, 1:00–4:00 PM.</p></div>
              <span class="event-tag">All ages</span>
            </li>
            <li class="event">
              <div class="event-date"><b>20</b><span>Thu</span></div>
              <div><h3>Teen Writing Circle</h3><p>Share drafts and trade feedback, 4:00 PM.</p></div>
              <span class="event-tag">Teens</span>
            </li>
          </ul>
        </div>
      </section>

      <section id="card" class="band">
        <div class="frame split">
          <div class="faq">
            <h2>Library card questions</h2>
            <p class="band-lead">A card is free for anyone who lives, works, or goes to school in Larchmere.</p>
            <details>
              <summary>What do I need to sign up?</summary>
              <p>A photo ID and something showing a local address. Students can use a school ID with a parent or guardian present.</p>
            </details>
            <details>
              <summary>How many items can I borrow?</summary>
              <p>Up to 25 items at a time, with three renewals unless someone else is waiting.</p>
            </details>
            <details>
              <summary>Are there late fees?</summary>
              <p>No. We stopped charging overdue fines, though lost items still need to be replaced.</p>
            </details>
            <details>
              <summary>Can I use the digital library right away?</summary>
              <p>Yes. Your card number and PIN work for e-books and databases as soon as your card is issued.</p>
            </details>
          </div>
          <form class="card-form" onsubmit="return false">
            <h3>Start a card application</h3>
            <label>Full name<input type="text" name="name" autocomplete="name" /></label>
            <label>Email<input type="email" name="email" autocomplete="email" /></label>
            <label>Card type
              <select name="card">
                <option>Adult</option>
                <option>Student</option>
                <option>Child (with guardian)</option>
              </select>
            </label>
            <button class="pill pill-solid" type="submit">Continue at the Desk</button>
          </form>
        </div>
      </section>

      <section id="visit" class="band band-tint">
        <div class="frame">
          <h2>Visit Fernhill</h2>
          <p class="band-lead">Step-free entrance, bike racks out front, and parking behind the building.</p>
          <ul class="visit-list">
            <li><strong>Address</strong><span>212 Alder Row, Larchmere, LM 00000</span></li>
            <li><strong>Phone</strong><span>(555) 014-2290</span></li>
            <li><strong>Email</strong><span>hello@fernhilllibrary.example</span></li>
          </ul>
        </div>
      </section>
    </main>

    <footer class="base">
      <div class="frame">
        <span>© 2026 Fernhill Community Library</span>
        <nav>
          <a href="#collections">Collections</a>
          <a href="#events">Events</a>
          <a href="#">Terms</a>
          <a href="#">Privacy</a>
        </nav>
      </div>
    </footer>
  </body>
</html>
`;export{e as default};
