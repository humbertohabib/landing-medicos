import { Link } from 'react-router-dom';
import { ContactForm } from '../components/ContactForm';
import { Footer } from '../components/Footer';
import { Header } from '../components/Header';
import { MockupShowcase } from '../components/MockupShowcase';
import { Seo } from '../components/Seo';
import {
  faqs,
  featureCards,
  metrics,
  plans,
  testimonials,
  waitlistBenefits,
  workflow
} from '../content';
import { useParallax } from '../hooks/useParallax';
import { useReveal } from '../hooks/useReveal';

export function LandingPage() {
  useReveal();
  useParallax();

  return (
    <>
      <Seo
        title="Clínica+ | Landing Page Oficial"
        description="Landing page premium para startup healthtech brasileira com animações, pricing, FAQ, depoimentos e formulário."
      />

      <div className="page-shell">
        <Header />

        <main>
          <section className="hero section">
            <div className="hero-copy" data-reveal>
              <span className="eyebrow">Plataforma healthtech para médicos exigentes</span>
              <h1>Uma presença digital à altura da inovação clínica que você quer lançar.</h1>
              <p>
                MVP premium com landing page oficial, waitlist de pré-lançamento, animações avançadas e formulários
                prontos para captação.
              </p>
              <div className="hero-actions">
                <a href="#contato" className="button button--primary">
                  Solicitar demonstração
                </a>
                <Link to="/waitlist" className="button button--ghost">
                  Ver waitlist
                </Link>
              </div>
              <div className="metrics-grid">
                {metrics.map((metric) => (
                  <div key={metric.label} className="metric-card">
                    <strong>{metric.value}</strong>
                    <span>{metric.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="hero-visual" data-reveal>
              <div className="hero-orbit" />
              <div className="glass-card glass-card--main">
                <span className="pill">Lançamento</span>
                <h2>Operação clínica, agenda e crescimento em uma única visão.</h2>
                <div className="dashboard-lines">
                  <span />
                  <span />
                  <span />
                </div>
              </div>
              <div className="glass-card glass-card--floating">
                <small>Taxa de confirmação</small>
                <strong>+37%</strong>
              </div>
            </div>
          </section>

          <section className="section brand-strip" data-reveal>
            <p>Médicos, clínicas boutique e operações em expansão precisam de uma experiência digital com sinal claro de qualidade.</p>
          </section>

          <section className="section split-section">
            <div data-reveal>
              <span className="eyebrow">Problema</span>
              <h2>O mercado de saúde está cheio de interfaces frias, genéricas e sem presença premium.</h2>
            </div>
            <div className="card-panel" data-reveal>
              <p>
                Este MVP resolve isso com um posicionamento visual sofisticado, narrativa de conversão e blocos que
                apresentam valor de forma clara para um público médico criterioso.
              </p>
            </div>
          </section>

          <section className="section cards-section" id="funcionalidades">
            <div className="section-heading" data-reveal>
              <span className="eyebrow">Funcionalidades</span>
              <h2>Doze blocos pensados para converter, educar e transmitir maturidade de produto.</h2>
            </div>
            <div className="cards-grid">
              {featureCards.map((card) => (
                <article key={card.title} className="feature-card card-panel" data-reveal>
                  <h3>{card.title}</h3>
                  <p>{card.text}</p>
                </article>
              ))}
            </div>
          </section>

          <MockupShowcase />

          <section className="section timeline-section">
            <div className="section-heading" data-reveal>
              <span className="eyebrow">Jornada</span>
              <h2>Uma história visual para sair de curiosidade inicial até decisão de compra.</h2>
            </div>
            <div className="timeline-grid">
              {workflow.map((item) => (
                <article key={item.step} className="timeline-card card-panel" data-reveal>
                  <span>{item.step}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="section assurance-section">
            <div className="card-panel" data-reveal>
              <span className="eyebrow">Confiança</span>
              <h2>Privacidade, linguagem profissional e experiência consistente em todos os dispositivos.</h2>
            </div>
            <div className="assurance-list" data-reveal>
              <div className="assurance-item">Responsivo de ponta a ponta</div>
              <div className="assurance-item">SEO básico implementado</div>
              <div className="assurance-item">Integração via webhook</div>
              <div className="assurance-item">Pronto para Render</div>
            </div>
          </section>

          <section className="section pricing-section" id="planos">
            <div className="section-heading" data-reveal>
              <span className="eyebrow">Planos</span>
              <h2>Estrutura comercial pronta para posicionamento inicial e evolução futura.</h2>
            </div>
            <div className="pricing-grid">
              {plans.map((plan) => (
                <article key={plan.name} className="pricing-card card-panel" data-reveal>
                  <h3>{plan.name}</h3>
                  <strong>{plan.price}</strong>
                  <p>{plan.text}</p>
                  <ul>
                    {plan.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>

          <section className="section testimonials-section">
            <div className="section-heading" data-reveal>
              <span className="eyebrow">Depoimentos</span>
              <h2>Prova social com tom premium e alinhado ao universo médico.</h2>
            </div>
            <div className="testimonials-grid">
              {testimonials.map((item) => (
                <article key={item.name} className="testimonial-card card-panel" data-reveal>
                  <p>"{item.quote}"</p>
                  <strong>{item.name}</strong>
                  <span>{item.role}</span>
                </article>
              ))}
            </div>
          </section>

          <section className="section faq-section" id="faq">
            <div className="section-heading" data-reveal>
              <span className="eyebrow">FAQ</span>
              <h2>Perguntas frequentes para reduzir objeções antes do contato comercial.</h2>
            </div>
            <div className="faq-list">
              {faqs.map((item) => (
                <details key={item.question} className="faq-item card-panel" data-reveal>
                  <summary>{item.question}</summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </section>

          <section className="section cta-section">
            <div className="card-panel cta-card" data-reveal>
              <span className="eyebrow">Pré-lançamento</span>
              <h2>Ative agora a página de espera e comece a formar uma base qualificada.</h2>
              <div className="benefits-inline">
                {waitlistBenefits.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
              <Link to="/waitlist" className="button button--primary">
                Abrir página de waitlist
              </Link>
            </div>
          </section>

          <section className="section contact-section" id="contato">
            <div className="section-heading" data-reveal>
              <span className="eyebrow">Contato</span>
              <h2>Formulário funcional para captar clínicas interessadas e iniciar o processo comercial.</h2>
            </div>
            <ContactForm />
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
}
