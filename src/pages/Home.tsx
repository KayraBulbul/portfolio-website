import { Link } from "react-router-dom";
import Browser from "../components/Browser";
import Scene from "../components/Scene";

const bulbul = String.raw`
                 ,
                 |\,
               .-'  '.
              /    o  \__
              |       .-_>
             /       /
         _.-'       |
     _.-' .---.     |
 _.-'_.-''     )   /
/_.-' '--.__.-'  .'
             '||'
     ~~~~~~~~~^^~~~~~~~
`.slice(1);

const skills = [
  {
    title: "Languages",
    items: ["Python", "Java", "TypeScript", "JavaScript", "Go", "C", "C++", "SQL"],
  },
  {
    title: "Backend and web",
    items: ["Node.js", "Express.js", "React", "REST APIs", "TypeORM"],
  },
  {
    title: "Data and cloud",
    items: [
      "PostgreSQL",
      "MS SQL Server",
      "Pandas",
      "ETL/ELT",
      "PySpark",
      "Airflow",
      "Snowflake",
      "MongoDB",
      "AWS",
    ],
  },
  {
    title: "Tools",
    items: ["Git", "Linux", "Neovim", "Docker", "Power BI", "Tableau"],
  },
];

export default function Home() {
  return (
    <>
      <Scene />
      <div className="page">
        <section className="intro">
          <h1>I&apos;m Kayra, a computer science student at RMIT in Melbourne.</h1>
          <p>
            I mostly work on backends and infrastructure, and I enjoy figuring
            out how systems work under the hood. Have a look at my{" "}
            <Link to="/projects">projects</Link>, read my{" "}
            <Link to="/devlog">devlog</Link>, or{" "}
            <a href="#contact">get in touch</a>.
          </p>
        </section>

        <Browser />

        <section className="pane about">
          <h2 className="pane__title">About</h2>
          <figure className="about__bird">
            <pre className="ascii" aria-hidden="true">
              {bulbul}
            </pre>
            <figcaption className="muted">A bulbul</figcaption>
          </figure>
          <div className="prose">
            <p>
              I&apos;m studying a Bachelor of Computer Science at RMIT, with minors
              in Enterprise Systems Development and Data Science. I&apos;m most interested
              in systems and infrastructure engineering so a lot of my current work
              (i.e. <Link to="/projects/trail">Trail</Link> and{" "}
              <Link to="/projects/distributed-chat-app">Distributed chat app</Link>){" "}
              has been focused on those concepts. I&apos;ve been writing a lot in
              languages like Go, C, Odin, and Rust most recently.
            </p>
            <p>
              When I&apos;m not breaking my Hyprland setup (I use Arch, btw),
              I&apos;m usually playing video games or watching movies.
            </p>
          </div>
          <dl className="skills">
            {skills.map((group) => (
              <div key={group.title}>
                <dt>{group.title}</dt>
                {group.items.map((item) => (
                  <dd key={item}>{item}</dd>
                ))}
              </div>
            ))}
          </dl>
        </section>
      </div>
    </>
  );
}
