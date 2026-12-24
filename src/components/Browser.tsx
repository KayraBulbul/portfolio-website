import { useState } from "react";
import { Link } from "react-router-dom";
import { formatDate } from "../lib/format";
import { getAllPosts } from "../lib/posts";
import { getAllProjects, getHomepageProjects } from "../lib/projects";

type Item = {
  to: string;
  title: string;
  note: string;
  description: string;
  tags: string[];
  art?: string;
  excerpt?: string;
};

const projects: Item[] = getHomepageProjects().map(({ slug, metadata, art }) => ({
  ...metadata,
  to: `/projects/${slug}`,
  note: metadata.technologies[0],
  tags: metadata.technologies,
  art,
}));

const posts: Item[] = getAllPosts()
  .slice(0, 5)
  .map(({ slug, metadata, content }) => ({
    ...metadata,
    to: `/devlog/${slug}`,
    note: formatDate(metadata.date),
    excerpt: content.slice(0, 1500),
  }));

const lists = [
  { title: "Projects", to: "/projects", total: getAllProjects().length, items: projects },
  { title: "Devlog", to: "/devlog", total: getAllPosts().length, items: posts },
];

// Two lists that share one preview. Narrow screens drop the preview and show
// each project's description in its row instead.
export default function Browser() {
  const [current, setCurrent] = useState(projects[0] ?? posts[0]);

  return (
    <div className="browser">
      {lists.map((list) => (
        <section key={list.title} className="pane">
          <h2 className="pane__title">{list.title}</h2>
          <Link to={list.to} className="pane__link link">
            See all {list.total}
          </Link>
          <ul className="rows">
            {list.items.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className="row"
                  data-row
                  data-current={item === current || undefined}
                  onMouseEnter={() => setCurrent(item)}
                  onFocus={() => setCurrent(item)}
                >
                  <span className="row__title">{item.title}</span>
                  <span className="row__meta">{item.note}</span>
                  {list.items === projects && <span className="row__text">{item.description}</span>}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}

      {current && (
        <div className="pane browser__preview" aria-hidden="true">
          <p className="pane__title">{current.title}</p>
          {current.art && <pre className="ascii art">{current.art}</pre>}
          <p>{current.description}</p>
          <p className="muted">{current.tags.join(", ")}</p>
          {current.excerpt && <pre className="browser__excerpt">{current.excerpt}</pre>}
        </div>
      )}
    </div>
  );
}
