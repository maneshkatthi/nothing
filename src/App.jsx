const interests = [
  {
    number: '01',
    title: 'The web',
    description: 'Making the everyday internet feel a little more human.',
  },
  {
    number: '02',
    title: 'Thoughtful design',
    description: 'Finding clarity in the details, from first sketch to final pixel.',
  },
  {
    number: '03',
    title: 'What’s next',
    description: 'Learning new things and following good questions wherever they lead.',
  },
];

const technologies = ['React', 'JavaScript', 'CSS', 'Vite', 'Git'];

function Navigation() {
  return (
    <header className="site-header">
      <a className="wordmark" href="#home" aria-label="Manesh home">
        MANESH<span>.</span>
      </a>
      <nav aria-label="Main navigation">
        <a href="#about">About</a>
        <a href="#interests">Interests</a>
        <a className="nav-contact" href="#contact">
          Contact <span aria-hidden="true">↗</span>
        </a>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero section-shell" id="home">
      <div className="hero-copy">
        <p className="eyebrow"><span className="eyebrow-dot" /> A LITTLE INTRODUCTION</p>
        <h1>
          Hello,
          <br />
          <span>World!</span>
        </h1>
        <p className="hero-intro">
          I’m Manesh — curious about the web, thoughtful design, and the details
          that make digital experiences feel right.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="#contact">
            Say hello <span aria-hidden="true">↗</span>
          </a>
          <a className="button button-secondary" href="#about">
            About me <span aria-hidden="true">↓</span>
          </a>
        </div>
      </div>

      <div className="hero-note" aria-label="A note about Manesh">
        <span className="note-mark" aria-hidden="true">M<span>.</span></span>
        <div>
          <p className="note-label">A work in progress</p>
          <p className="note-copy">Always learning.<br />Always making.</p>
        </div>
        <span className="note-index">01 / 03</span>
      </div>
      <a className="scroll-cue" href="#about">
        <span className="scroll-line" aria-hidden="true" />
        Scroll to explore
      </a>
    </section>
  );
}

function About() {
  return (
    <section className="content-section section-shell" id="about">
      <div className="section-heading">
        <p className="eyebrow">01 — ABOUT ME</p>
        <h2>A curious mind,<br />a thing for the details.</h2>
      </div>
      <div className="about-copy">
        <p>
          I like exploring how technology and design come together to make
          useful things. The best experiences feel simple on the surface and
          thoughtful all the way through.
        </p>
        <p>
          This is my little corner of the internet: a place to share what I’m
          interested in, what I’m learning, and what I might make next.
        </p>
      </div>
    </section>
  );
}

function Interests() {
  return (
    <section className="interests-section section-shell" id="interests">
      <div className="interests-heading">
        <div>
          <p className="eyebrow">02 — WHAT I’M INTO</p>
          <h2>Things that keep<br />me curious.</h2>
        </div>
        <p className="section-aside">
          A few of the ideas and tools I keep coming back to.
        </p>
      </div>
      <div className="interest-list">
        {interests.map((interest) => (
          <article className="interest-item" key={interest.number}>
            <span className="interest-number">{interest.number}</span>
            <h3>{interest.title}</h3>
            <p>{interest.description}</p>
            <span className="interest-arrow" aria-hidden="true">↗</span>
          </article>
        ))}
      </div>
      <div className="tech-row">
        <p className="eyebrow">TOOLS I LIKE</p>
        <ul aria-label="Technologies">
          {technologies.map((technology) => <li key={technology}>{technology}</li>)}
        </ul>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="contact-section section-shell" id="contact">
      <p className="eyebrow">03 — YOUR TURN</p>
      <div className="contact-content">
        <h2>Have something<br />in mind?</h2>
        <div>
          <p>I’d love to hear what you’re working on or what you’re curious about.</p>
          <a
            className="button button-primary"
            href="https://github.com/maneshkatthi"
            target="_blank"
            rel="noreferrer"
          >
            Find me on GitHub <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer section-shell">
      <a className="wordmark" href="#home">MANESH<span>.</span></a>
      <p>Made with curiosity.</p>
      <p>© {new Date().getFullYear()} Manesh</p>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <About />
        <Interests />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
