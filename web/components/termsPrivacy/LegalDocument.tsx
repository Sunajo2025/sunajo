type LegalSection = {
  title: string;
  body: string;
};

type LegalDocumentProps = {
  id: string;
  title: string;
  description: string;
  sections: LegalSection[];
};

export default function LegalDocument({ id, title, description, sections }: LegalDocumentProps) {
  return (
    <div id={id} className="legal-document">
      <div className="legal-document-shell">
        <nav className="legal-index" aria-label={`Contents of ${title}`}>
          <p>On this page</p>
          <ol>
            {sections.map((section, index) => (
              <li key={section.title}>
                <a href={`#${id}-section-${index + 1}`}>
                  {section.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <article className="legal-article" aria-label={title}>
          <p className="legal-article-intro">{description}</p>
          <div className="legal-article-sections">
            {sections.map((section, index) => (
              <section id={`${id}-section-${index + 1}`} key={section.title}>
                <h2>{index + 1}. {section.title}</h2>
                <p>{section.body}</p>
              </section>
            ))}
          </div>
        </article>
      </div>
    </div>
  );
}
