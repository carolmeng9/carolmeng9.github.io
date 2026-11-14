import { useEffect } from 'react';
import { Link, Navigate, NavLink, useParams } from 'react-router-dom';
import { conceptEssay, sectionPath } from '../data/conceptEssay';

export default function ConceptEssay() {
  const { slug } = useParams();
  const sections = conceptEssay.sections;
  const currentSlug = slug ?? 'introduction';
  const index = sections.findIndex((section) => section.slug === currentSlug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentSlug]);

  if (slug === 'introduction') {
    return <Navigate to="/following-a-concept" replace />;
  }

  if (index === -1) {
    return <Navigate to="/following-a-concept" replace />;
  }

  const section = sections[index];
  const previous = index > 0 ? sections[index - 1] : null;
  const next = index < sections.length - 1 ? sections[index + 1] : null;

  return (
    <div className="wrap">
      <article className="prose">
        <p className="essay-kicker">{conceptEssay.title}</p>

        <nav className="essay-contents" aria-label="Contents">
          <h2>Contents</h2>
          <ol>
            {sections.map((item) => (
              <li key={item.slug}>
                <NavLink to={sectionPath(item.slug)} end={item.slug === 'introduction'}>
                  {item.title}
                </NavLink>
              </li>
            ))}
          </ol>
        </nav>

        <h1 className="page-title">{section.title}</h1>
        {section.paragraphs.length > 0 ? (
          section.paragraphs.map((paragraph, paragraphIndex) => (
            <p key={paragraphIndex}>{paragraph}</p>
          ))
        ) : (
          <p className="essay-placeholder">Write this section here.</p>
        )}

        <h2>Bibliography</h2>
        {section.sources.length > 0 ? (
          <ol className="bibliography">
            {section.sources.map((source) => (
              <li key={source.role}>
                <span className="source-role">{source.role}.</span>{' '}
                {source.href ? (
                  <a href={source.href} target="_blank" rel="noopener noreferrer">
                    {source.citation}
                  </a>
                ) : (
                  source.citation
                )}
              </li>
            ))}
          </ol>
        ) : (
          <p className="essay-placeholder">Add sources for this section here.</p>
        )}

        <nav className="essay-pager" aria-label="Section pages">
          {previous ? (
            <Link to={sectionPath(previous.slug)}>Previous: {previous.title}</Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link to={sectionPath(next.slug)}>Next: {next.title}</Link>
          ) : (
            <span />
          )}
        </nav>
      </article>
    </div>
  );
}
