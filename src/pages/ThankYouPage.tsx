import { Link, useLocation } from 'react-router-dom';
import { Footer } from '../components/Footer';
import { Header } from '../components/Header';
import { Seo } from '../components/Seo';

type ThankYouState = {
  name?: string;
  specialty?: string;
};

export function ThankYouPage() {
  const location = useLocation();
  const state = (location.state as ThankYouState | null) ?? {};

  return (
    <>
      <Seo
        title="Clínica+ | Cadastro Confirmado"
        description="Página de agradecimento após cadastro na waitlist da Clínica+."
      />

      <div className="page-shell page-shell--thankyou">
        <Header />
        <main className="thankyou-main">
          <section className="thankyou-card card-panel">
            <span className="eyebrow">Cadastro confirmado</span>
            <h1>{state.name ? `${state.name}, sua vaga está reservada.` : 'Sua vaga está reservada.'}</h1>
            <p>
              {state.specialty
                ? `Registramos seu interesse em ${state.specialty}. Você receberá novidades e prioridade no lançamento.`
                : 'Você receberá novidades do lançamento e instruções para acesso antecipado.'}
            </p>
            <div className="hero-actions">
              <Link to="/" className="button button--primary">
                Ir para a landing oficial
              </Link>
              <Link to="/waitlist" className="button button--ghost">
                Ver página de waitlist
              </Link>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </>
  );
}
