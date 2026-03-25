import { Link, NavLink } from 'react-router-dom';
import { brand } from '../content';

export function Header() {
  return (
    <header className="site-header">
      <Link to="/" className="brand-mark" aria-label="Página inicial Clínica+">
        <span className="brand-mark__icon">+</span>
        <span>
          <strong>{brand.name}</strong>
          <small>{brand.tagline}</small>
        </span>
      </Link>

      <nav className="site-nav" aria-label="Navegação principal">
        <a href="#funcionalidades">Funcionalidades</a>
        <a href="#planos">Planos</a>
        <a href="#faq">FAQ</a>
        <NavLink to="/waitlist">Waitlist</NavLink>
      </nav>
    </header>
  );
}
