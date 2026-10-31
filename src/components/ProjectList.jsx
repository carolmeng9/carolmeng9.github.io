import { experiences } from '../data/experience';
import { featuredProjects, otherProjects } from '../data/projects';
import { site } from '../data/site';
import ProjectCard from './ProjectCard';

function ProjectSection({ title, items, viewAll }) {
  if (items.length === 0) return null;

  return (
    <section className="projects-preview">
      <div className="section-head">
        <h2>{title}</h2>
        {viewAll}
      </div>
      <ul className="project-list">
        {items.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </ul>
    </section>
  );
}

export default function ProjectList() {
  const githubLink = (
    <a className="view-all" href={site.githubUrl} target="_blank" rel="noopener noreferrer">
      More on GitHub →
    </a>
  );

  return (
    <>
      <ProjectSection title="Experience" items={experiences} />
      <ProjectSection title="Projects" items={featuredProjects} viewAll={githubLink} />
      {otherProjects.length > 0 && (
        <ProjectSection title="Other Projects" items={otherProjects} />
      )}
    </>
  );
}
