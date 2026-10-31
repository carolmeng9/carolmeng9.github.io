import { useState } from 'react';

const PLACEHOLDER = '/images/project-placeholder.svg';

/**
 * Renders a project or experience card.
 * media: image or GIF path — both work via <img> (e.g. .png, .jpg, .gif, .webp, .svg)
 */
export default function ProjectCard({ project }) {
  const mediaSrc = project.media ?? project.image ?? PLACEHOLDER;
  const [src, setSrc] = useState(mediaSrc);

  const title = project.href ? (
    <a href={project.href} target="_blank" rel="noopener noreferrer">
      {project.title}
    </a>
  ) : (
    project.title
  );

  return (
    <li className="project-card">
      <div className="project-thumb">
        <img
          src={src}
          alt=""
          loading="lazy"
          onError={() => setSrc(PLACEHOLDER)}
        />
      </div>
      <div className="project-card-body">
        <h3>{title}</h3>
        <p>{project.description}</p>
        <p className="project-card-footer">{project.date}</p>
      </div>
    </li>
  );
}
