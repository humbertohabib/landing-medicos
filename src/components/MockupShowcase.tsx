import { appHighlights } from '../content';

export function MockupShowcase() {
  return (
    <section className="section showcase-section" id="aplicativo">
      <div className="section-heading" data-reveal>
        <span className="eyebrow">Showcase do app</span>
        <h2>Interface mobile apresentada com movimento, profundidade e narrativa visual.</h2>
        <p>
          Um bloco sticky com mockups animados cria percepção de produto maduro e ajuda a explicar o valor sem
          sobrecarregar a leitura.
        </p>
      </div>

      <div className="showcase-grid">
        <div className="showcase-copy" data-reveal>
          {appHighlights.map((item) => (
            <article key={item} className="feature-inline">
              <span className="feature-inline__dot" />
              <p>{item}</p>
            </article>
          ))}
        </div>

        <div className="phones-stack" data-reveal>
          <div className="phone phone--left">
            <div className="phone-screen">
              <div className="screen-card">
                <span>Hoje</span>
                <strong>14 consultas confirmadas</strong>
              </div>
              <div className="screen-graph" />
              <div className="screen-row">
                <span>Retornos</span>
                <strong>98%</strong>
              </div>
            </div>
          </div>
          <div className="phone phone--center">
            <div className="phone-screen phone-screen--focus">
              <div className="screen-badge">IA clínica</div>
              <h3>Agenda com inteligência operacional</h3>
              <p>Alertas e sugestões em tempo real para reduzir ociosidade e atrasos.</p>
              <div className="screen-pills">
                <span>Confirmação automática</span>
                <span>Encaixe inteligente</span>
              </div>
            </div>
          </div>
          <div className="phone phone--right">
            <div className="phone-screen">
              <div className="screen-card screen-card--soft">
                <span>Financeiro</span>
                <strong>R$ 83.400 previstos</strong>
              </div>
              <div className="screen-list">
                <span>Recebimentos</span>
                <span>Equipe</span>
                <span>Operação</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
