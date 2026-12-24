import { Link } from "react-router-dom";
import type { Post } from "../lib/posts";
import { formatDate } from "../lib/format";

export default function PostRow({ post }: { post: Post }) {
  const { metadata } = post;

  return (
    <Link to={`/devlog/${post.slug}`} className="row post-row" data-row>
      <time className="row__meta" dateTime={metadata.date}>
        {formatDate(metadata.date)}
      </time>
      <span className="row__title">{metadata.title}</span>
      <span className="row__text">{metadata.description}</span>
    </Link>
  );
}
