import { Link } from 'react-router-dom';
import { brand } from '../content';

export function Footer() {
  return (
    <footer className="site-footer">
      <div>
        <strong>{brand.name}</strong>
        <p>Design premium para healthtech com foco em médicos brasileiros.</p>
      </div>
      <div className="footer-links">
        <a href={`mailto:${brand.supportEmail}`}>{brand.supportEmail}</a>
        <a href={`tel:${brand.phone}`}>{brand.phone}</a>
        <Link to="/waitlist">Entrar na waitlist</Link>
      </div>
    </footer>
  );
}
