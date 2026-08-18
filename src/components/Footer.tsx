export default function Footer() {
  return (
    <footer>
      <div className="container-x footer-inner">
        <a href="#home" className="logo">
          ZY<span>V</span>O
        </a>
        <p>Digital Marketing • Content Creation • Growth</p>
        <div className="footer-links">
          <a href="#services">Services</a>
          <a href="#pricing">Pricing</a>
          <a href="#contact">Contact</a>
        </div>
        <p>© {new Date().getFullYear()} ZYVO</p>
      </div>
    </footer>
  );
}
