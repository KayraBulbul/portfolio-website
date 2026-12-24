import { bigText } from "../scene/letters";

// A page heading drawn in characters. Screen readers get the plain text.
export default function BigTitle({ children }: { children: string }) {
  return (
    <h1 className="big-title">
      <span className="visually-hidden">{children}</span>
      <span className="ascii" aria-hidden="true">
        {bigText(children).join("\n")}
      </span>
    </h1>
  );
}
