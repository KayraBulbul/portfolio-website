import { useParams } from "react-router-dom";
import MarkdownContent from "../components/MarkdownContent";
import NotFound from "./NotFound";
import { getProjectBySlug } from "../lib/projects";

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = slug ? getProjectBySlug(slug) : undefined;

  if (!project) {
    return (
      <NotFound
        title="Project not found"
        backTo="/projects"
        backLabel="See all projects"
      />
    );
  }

  const { metadata, content, art } = project;

  return (
    <article className="page">
      <header className="pane">
        <h1 className="pane__title">{metadata.title}</h1>
        {art && (
          <pre className="ascii art" aria-hidden="true">
            {art}
          </pre>
        )}
        <p>{metadata.description}</p>
        <dl className="facts">
          <div>
            <dt>Built with</dt>
            <dd>{metadata.technologies.join(", ")}</dd>
          </div>
          {metadata.liveUrl && (
            <div>
              <dt>{metadata.liveLabel}</dt>
              <dd>
                <ExternalLink href={metadata.liveUrl} />
              </dd>
            </div>
          )}
          {metadata.repositoryUrl && (
            <div>
              <dt>Source code</dt>
              <dd>
                <ExternalLink href={metadata.repositoryUrl} />
              </dd>
            </div>
          )}
        </dl>
      </header>

      {content && (
        <div className="prose prose--article">
          <MarkdownContent content={content} />
        </div>
      )}
    </article>
  );
}

function ExternalLink({ href }: { href: string }) {
  return (
    <a className="link" href={href} target="_blank" rel="noreferrer">
      {href.replace(/^https:\/\/|\/$/g, "")}
    </a>
  );
}
