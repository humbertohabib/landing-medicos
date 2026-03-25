import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Footer } from '../components/Footer';
import { Header } from '../components/Header';
import { Seo } from '../components/Seo';
import { WaitlistForm } from '../components/WaitlistForm';
import { waitlistBenefits } from '../content';
import { useReveal } from '../hooks/useReveal';
import { getStats } from '../lib/api';

export function WaitlistPage() {
  useReveal();
  const [count, setCount] = useState<number>(0);

  useEffect(() => {
    getStats()
      .then((data) => setCount(data.waitlistCount))
      .catch(() => setCount(128));
  }, []);

  return (
    <>
      <Seo
        title="Clínica+ | Waitlist de Pré-Lançamento"
        description="Página de waitlist minimalista e premium para captar médicos interessados antes do lançamento oficial."
      />

      <div className="page-shell page-shell--waitlist">
        <Header />

        <main className="waitlist-main">
          <section className="waitlist-hero">
            <div className="waitlist-copy" data-reveal>
              <span className="eyebrow">Pré-lançamento exclusivo</span>
              <h1>Entre na lista de espera da próxima geração de software para médicos.</h1>
              <p>
                Uma página single-scroll, rápida e objetiva, feita para capturar leads qualificados com percepção de
                alto valor.
              </p>
              <div className="count-card">
                <strong>{count.toLocaleString('pt-BR')}</strong>
                <span>médicos já demonstraram interesse</span>
              </div>
              <div className="benefits-inline">
                {waitlistBenefits.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </div>

            <div data-reveal>
              <WaitlistForm onSuccess={setCount} />
            </div>
          </section>

          <section className="section minimal-proof" data-reveal>
            <p>
              Ideal para campanhas de tráfego pago, outreach consultivo e validação inicial de demanda antes do
              lançamento oficial.
            </p>
            <Link to="/" className="button button--ghost">
              Voltar para a landing oficial
            </Link>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
}
