import "./style.css";
import { experiences, projects, technologies } from "./content";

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

const technologyItems = technologies
  .map(
    ({ name, logo }) => `
      <li class="tech-item">
        <img src="${import.meta.env.BASE_URL}${logo}" alt="" width="42" height="42" decoding="async" />
        <span>${name}</span>
      </li>
    `,
  )
  .join("");

app.innerHTML = `
  <header class="site-header">
    <a class="wordmark" href="#top" aria-label="Fraser Day, home">FD<span>.</span></a>
    <nav class="social-links" aria-label="Social profiles">
      <a
        href="https://www.linkedin.com/in/fraser-day-/"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="LinkedIn profile (opens in a new tab)"
      >
        <img src="${import.meta.env.BASE_URL}logos/linkedin.svg" alt="" width="24" height="24" />
      </a>
      <a
        href="https://github.com/Fraser-Day"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="GitHub profile (opens in a new tab)"
      >
        <img src="${import.meta.env.BASE_URL}logos/github.svg" alt="" width="24" height="24" />
      </a>
    </nav>
  </header>

  <main id="top">
    <section class="hero" aria-labelledby="intro-title">
      <div class="hero__copy">
        <p class="availability"><span aria-hidden="true"></span>Currently on placement</p>
        <h1 id="intro-title">Fraser Day - AI/Full-stack SWE.</h1>
        <p class="hero__summary">
          I’m Fraser, a software engineering student. Alongside university, I’ve
          completed two summer internships and I’m currently on a year placement.
        </p>
      </div>

      <section class="journey" id="experience" aria-labelledby="journey-title">
        <h2 id="journey-title">Career progression</h2>
        <ol class="journey__list">
          ${experienceItems}
        </ol>
      </section>
    </section>

    <section class="tech-marquee" aria-label="Technology logos">
      <div class="tech-marquee__viewport">
        <div class="tech-marquee__track">
          <ul class="tech-marquee__list">
            ${technologyItems}
          </ul>
          <ul class="tech-marquee__list" aria-hidden="true">
            ${technologyItems}
          </ul>
        </div>
      </div>
    </section>


    <section class="content-section projects" id="projects" aria-labelledby="projects-title">
      <div class="section-heading">
        <h2 id="projects-title">Projects</h2>
        <p class="section-heading__intro">
          A few of the projects I’ve built, either as part of my studies or in my own time. No projects in this section are to do with my professional career.
        </p>
      </div>
      <ul class="project-list">
        ${projectItems}
      </ul>
    </section>

    
  </main>

  <footer class="site-footer">
    <p>Fraser Day <span>—</span> Software engineering</p>
  </footer>
`;
