import Button from "../components/Button";
import Logo from "../components/Logo";
import DownloadIcon from '../assets/icn-download.svg';

const RESUME_URL = import.meta.env.BASE_URL + 'resume_nguyen.pdf';

const links = [
  { text: "About Me", href: "#about" },
  { text: "Skills", href: "#skills" },
  { text: "Experience", href: "#experience" },
  { text: "Projects", href: "#projects" },
  { text: "Contact Me", href: "#contact" },
];

const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
  e.preventDefault();
  if (href === "#contact") {
    window.scrollTo({ top: document.documentElement.scrollHeight });
    return;
  }
  
  const el = document.querySelector(href);
  if (!el) return;
  const block = (href === "#skills" || href === "#experience" || href === "#projects") ? "center" : "start";
  el.scrollIntoView({ block, inline: "nearest" });
};

const Header = () => {
  return (
    <header className="flex items-center justify-between">
      <Logo />

      <nav className="flex gap-8">
        {links.map(({ text, href }) => (
          <a
            key={href}
            href={href}
            onClick={(e) => handleNav(e, href)}
            className="font-semibold"
          >
            {text}
          </a>
        ))}
      </nav>

      <Button
        onClick={() => { window.open(RESUME_URL, "_blank", "noopener,noreferrer"); }}
        aria-label="Open resume PDF in new tab"
        title="Open resume"
      >
        Resume
        <img src={DownloadIcon} />
      </Button>
    </header>
  )
}

export default Header;
