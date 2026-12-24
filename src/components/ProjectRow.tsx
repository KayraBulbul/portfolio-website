import { Link } from "react-router-dom";
import type { Project } from "../lib/projects";

export default function ProjectRow({ project }: { project: Project }) {
  const { metadata } = project;

  return (
    <Link to={`/projects/${project.slug}`} className="row" data-row>
      <span className="row__title">{metadata.title}</span>
      <span className="row__text">{metadata.description}</span>
      <span className="row__meta">{metadata.technologies.join(", ")}</span>
    </Link>
  );
}
