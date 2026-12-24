import { useParams } from "react-router-dom";
import MarkdownContent from "../components/MarkdownContent";
import NotFound from "./NotFound";
import { formatDate } from "../lib/format";
import { getPostBySlug } from "../lib/posts";

export default function DevlogPost() {
  const { slug } = useParams();
  const post = slug ? getPostBySlug(slug) : undefined;

  if (!post) {
    return <NotFound title="Post not found" backTo="/devlog" backLabel="See all posts" />;
  }

  const { metadata, content } = post;

  return (
    <article className="page">
      <header className="pane">
        <h1 className="pane__title">{metadata.title}</h1>
        <p>{metadata.description}</p>
        <dl className="facts">
          <div>
            <dt>Posted</dt>
            <dd>
              <time dateTime={metadata.date}>{formatDate(metadata.date)}</time>
            </dd>
          </div>
          {metadata.tags.length > 0 && (
            <div>
              <dt>Tags</dt>
              <dd>{metadata.tags.join(", ")}</dd>
            </div>
          )}
        </dl>
      </header>

      <div className="prose prose--article">
        <MarkdownContent content={content} />
      </div>
    </article>
  );
}
