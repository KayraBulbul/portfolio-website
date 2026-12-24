import { Link } from "react-router-dom";
import BigTitle from "../components/BigTitle";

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
      <BigTitle>404</BigTitle>
      <p>
        {title}. The link may be out of date.{" "}
        <Link to={backTo} className="link">
          {backLabel}
        </Link>
      </p>
    </div>
  );
}
