import { useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import { Link, Navigate, NavLink, useParams } from 'react-router-dom';
import { conceptEssay, sectionPath } from '../data/conceptEssay';

const inlineComponents = { p: ({ children }) => children };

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
            <ReactMarkdown key={paragraphIndex}>{paragraph}</ReactMarkdown>
          ))
        ) : (
          <p className="essay-placeholder">Write this section here.</p>
        )}

        {section.footnotes?.length > 0 ? (
          <ol className="footnotes" aria-label="Footnotes">
            {section.footnotes.map((footnote, footnoteIndex) => (
              <li key={footnoteIndex}>
                <ReactMarkdown components={inlineComponents}>{footnote}</ReactMarkdown>
              </li>
            ))}
          </ol>
        ) : null}

        {section.terms?.length > 0 ? (
          <section aria-labelledby="terminology-heading">
            <h2 id="terminology-heading">Terminology</h2>
            <table className="terminology">
              <thead>
                <tr>
                  <th scope="col">Term</th>
                  <th scope="col">Definition</th>
                </tr>
              </thead>
              <tbody>
                {section.terms.map((item) => (
                  <tr key={item.term}>
                    <th scope="row">{item.term}</th>
                    <td>{item.definition}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        ) : null}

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

        {section.sources?.length > 0 ? (
          <section className="essay-bibliography" aria-labelledby="bibliography-heading">
            <h2 id="bibliography-heading">Annotated bibliography</h2>
            <ol className="bibliography">
              {section.sources.map((source) => (
                <li key={source.citation}>
                  {source.href ? (
                    <a href={source.href} target="_blank" rel="noopener noreferrer">
                      {source.citation}
                    </a>
                  ) : (
                    source.citation
                  )}
                  <ul className="source-annotation">
                    <li className={source.annotation ? undefined : 'essay-placeholder'}>
                      {source.annotation || 'Annotation to be added.'}
                    </li>
                  </ul>
                </li>
              ))}
            </ol>
          </section>
        ) : null}
      </article>
    </div>
  );
}
