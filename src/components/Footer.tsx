const EMAIL = "kayrabuldotdev@gmail.com";

const links = [
  { label: "Email", href: `mailto:${EMAIL}`, text: EMAIL },
  { label: "GitHub", href: "https://github.com/KayraBulbul", text: "KayraBulbul" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/kayra-bulbul-62834619a/",
    text: "Kayra Bulbul",
  },
  { label: "X", href: "https://x.com/kayrabulbuldev", text: "@kayrabulbuldev" },
];

export default function Footer() {
  return (
    <footer className="page site-footer">
      <section id="contact" className="pane contact">
        <h2 className="pane__title">Get in touch</h2>
        <p>
          I&apos;m looking for internships and junior roles in backend,
          infrastructure, or systems work, and I&apos;m always happy to talk about
          side projects. Email is the fastest way to reach me.
        </p>
        <dl className="facts">
          {links.map(({ label, href, text }) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>
                <a
                  className="link"
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                >
                  {text}
                </a>
              </dd>
            </div>
          ))}
        </dl>
      </section>
      <p className="muted">© {new Date().getFullYear()} Kayra Bulbul</p>
    </footer>
  );
}
