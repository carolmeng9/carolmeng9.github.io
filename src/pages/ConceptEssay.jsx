import { conceptEssay } from '../data/conceptEssay';

export default function ConceptEssay() {
  return (
    <div className="wrap">
      <article className="prose">
        <p className="essay-kicker">{conceptEssay.kicker}</p>
        <h1 className="page-title">{conceptEssay.title}</h1>
        {conceptEssay.paragraphs.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}

        <h2>Preliminary structure</h2>
        <ul>
          {conceptEssay.structure.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <h2>Bibliography</h2>
        <ol className="bibliography">
          {conceptEssay.sources.map((source) => (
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
      </article>
    </div>
  );
}
