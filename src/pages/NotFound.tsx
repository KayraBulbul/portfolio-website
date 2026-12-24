import { Link } from "react-router-dom";

type NotFoundProps = {
  title?: string;
  backTo?: string;
  backLabel?: string;
};

export default function NotFound({
  title = "Page not found",
  backTo = "/",
  backLabel = "Go to the homepage",
}: NotFoundProps) {
  return (
    <div className="page page-head">
      <h1>404</h1>
      <p>
        {title}. The link may be out of date.{" "}
        <Link to={backTo} className="link">
          {backLabel}
        </Link>
      </p>
    </div>
  );
}
