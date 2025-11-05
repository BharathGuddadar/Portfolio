import "../styles/ProjectsSection.css";

const projects = [
  {
    name: "Event Management",
    image: "../Event.png",
    description: "A full-stack Netflix UI clone using TMDB API and Firebase auth.",
    link: "https://github.com/techhub-community/event-management-techhub/pull/1",
    tech: ["React", "Typescript", "Express"],
    code: "https://github.com/techhub-community/event-management-techhub/pull/1"
  },
    {
    name: "GitHub User Finder",
    image: "../GitHub.png",
    description: "A responsive app to search GitHub users and view their profiles and repositories using GitHub's public API.",
    link: "https://github-user-finder-lovat-five.vercel.app/",
    tech: ["React", "Redux", "GitHub API"],
    code: "https://github.com/BharathGuddadar/GitHub-User-Finder"
  },
    {
    name: "Blogger's Corner",
    image: "../BloggersCorner.png",
    description: "A responsive blogging platform where developers, tech writers, and creatives can share insights, stories, and tutorials with the world.",
    link: "https://the-bloggers-corner.vercel.app/",
    tech: ["Next.Js", "Typescript" ],
    code: "https://github.com/BharathGuddadar/The-Blogger-s-Corner-"
  },
  {
    name: "Take a Note",
    image: "../NoteApp.png",
    description: "A full-stack note-taking app with user authentication, CRUD features, and clean UI for productivity.",
    link: "https://github.com/BharathGuddadar/TakeANote-MERN-",
    tech: ["React", "MongoDB", "CRUD"],
    code: "https://github.com/BharathGuddadar/TakeANote-MERN-"
  },
  {
    name: "Carbon Footprint Tracker",
    image: "../carbon.png",
    description: "A web app that calculates and tracks your daily carbon emissions based on lifestyle choices.",
    link: "https://bharathguddadar.github.io/Carbon-Footprint/",
    tech: ["Javascript"],
    code: "https://github.com/BharathGuddadar/Carbon-Footprint"
  },
  {
    name: "Amazon Clone",
    image: "../amazon.png",
    description: "Basic Amazon homepage clone with responsive layout and product listings.",
    link: "https://bharathguddadar.github.io/amazon-clone/",
    tech: ["HTML", "CSS", "JS"],
    code: "https://github.com/BharathGuddadar/amazon-clone"
  },
  {
    name: "Netflix Clone",
    image: "../Netflix.png",
    description: "Basic Netflix homepage clone with responsive layout and product listings.",
    link: "https://netflix-clone-cnh5vbuex-bharath-g-ps-projects.vercel.app/",
    tech: ["JS", "CSS"],
    code: "https://github.com/BharathGuddadar/Netflix-clone"
  },
  {
    name: "Portfolio Website",
    image: "/images/portfolio.png",
    description: "Responsive developer portfolio using React and Three.js.",
    link: "https://your-portfolio.vercel.app",
    tech: ["React", "Three.js", "CSS3"],
    code: "https://github.com/yourusername/portfolio"
  },
];

const ProjectsSection = () => (
  <section className="projects-section" id="projects">
    <h2>Featured Projects</h2>
    <div className="projects-hscroll">
      {projects.map((p, i) => (
        <div className="project-card" key={i}>
          <img src={p.image} alt={p.name} className="project-img" />
          <h4 className="project-name">{p.name}</h4>
          <p>view project</p>
          <div className="project-details">
            <h3>{p.name}</h3>
            <p>{p.description}</p>
            <div className="tech-list">
              {p.tech.map((t, i) => <span key={i}>{t}</span>)}
            </div>
            <div className="project-links">
              <a href={p.link} target="_blank" rel="noreferrer">Live</a>
              <a href={p.code} target="_blank" rel="noreferrer">Code</a>
            </div>
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default ProjectsSection;
