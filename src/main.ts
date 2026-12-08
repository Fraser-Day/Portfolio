import "./style.css";
import { experiences, projects } from "./content";

const app = document.querySelector<HTMLDivElement>("#app");

if (!app) {
  throw new Error("App root element not found.");
}

const experienceItems = experiences
  .map(
    ({ role, organisation, period, detail, current }) => `
      <li class="journey__item${current ? " journey__item--current" : ""}">
        <span class="journey__marker" aria-hidden="true"></span>
        <div class="journey__heading">
          <h3>${role}</h3>
          <p>${period}</p>
        </div>
        <p class="journey__organisation">${organisation}</p>
        <p class="journey__detail">${detail}</p>
      </li>
    `,
  )
  .join("");

const projectItems = projects
  .map(
    ({ title, prompt }) => `
      <li class="project">
        <h3>${title}</h3>
        <p>${prompt}</p>
      </li>
    `,
  )
  .join("");

app.innerHTML = `
  <header class="site-header">
    <a class="wordmark" href="#top" aria-label="Fraser Day, home">FD<span>.</span></a>
    <nav aria-label="Main navigation">
      <a href="#projects">Projects</a>
      <a href="#experience">Experience</a>
      <a href="#about">About</a>
    </nav>
  </header>

  <main id="top">
    <section class="hero" aria-labelledby="intro-title">
      <div class="hero__copy">
        <p class="availability"><span aria-hidden="true"></span>Currently on placement</p>
        <h1 id="intro-title">Fraser Day - AI/Full-stack SWE.</h1>
        <p class="hero__summary">
          I’m Fraser, a software engineering student. Alongside university, I’ve
          completed two summer internships and I’m currently on placement.
          This is where I’ll share the work and what I learn along the way.
        </p>
        <div class="hero__links">
          <a class="text-link text-link--primary" href="#projects">See my projects</a>
          <a class="text-link" href="#experience">Explore my experience</a>
        </div>
      </div>

      <section class="journey" id="experience" aria-labelledby="journey-title">
        <h2 id="journey-title">Career progression</h2>
        <ol class="journey__list">
          ${experienceItems}
        </ol>
      </section>
    </section>

    <section class="content-section projects" id="projects" aria-labelledby="projects-title">
      <div class="section-heading">
        <p class="section-heading__index">Work</p>
        <h2 id="projects-title">Projects</h2>
        <p class="section-heading__intro">
          This space is ready for project write-ups: the problem, my
          contribution, and what came out of it.
        </p>
      </div>
      <ul class="project-list">
        ${projectItems}
      </ul>
    </section>

    <section class="content-section about" id="about" aria-labelledby="about-title">
      <div class="section-heading">
        <p class="section-heading__index">A little context</p>
        <h2 id="about-title">About</h2>
      </div>
      <div class="about__copy">
        <p>
          I’m at university, learning the fundamentals and putting them into
          practice through internships and my placement year.
        </p>
        <p>
          I’ll add more about what I’m studying, the tools I use, and what I’m
          looking to learn next as this portfolio grows.
        </p>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <p>Fraser Day <span>—</span> Software engineering</p>
    <a href="#top">Back to top</a>
  </footer>
`;
