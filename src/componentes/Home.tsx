import "./css/Home.css";
import foto from "../assets/fundo.jpg";

export function Home() {
  return (
    <section id="inicio" className="hero-section">
      <div className="container hero-container">
        <div className="row align-items-center g-5">
          
          <div className="col-12 col-lg-6">
            <p className="sub mb-3">CLÍNICA DE ESTÉTICA</p>

            <h1 className="hero-title">
              Bem-vindo à <br />
              <span className="text-rosa">Lumina Estética</span>
            </h1>

            <p className="hero-text mt-3">
              Sua beleza, nossa paixão. Descubra nossos serviços de estética e
              agende seu horário hoje mesmo!
            </p>

            <div className="d-flex flex-wrap gap-2 mt-3">
              <span className="badge hero-badge">✨ Atendimento humanizado</span>
              <span className="badge hero-badge">🕒 Agendamento rápido</span>
              <span className="badge hero-badge">🧴 Diversos tratamentos</span>
            </div>

            <div className="d-flex gap-3 mt-4">
             <button
  className="botao btn"
  onClick={() => {
    document
      .getElementById("agendamento")
      ?.scrollIntoView({ behavior: "smooth" });
  }}
>
  Agendar agora
</button>
              <button
  className="botao-outline btn"
  onClick={() => {
    document
      .getElementById("servicos")
      ?.scrollIntoView({ behavior: "smooth" });
  }}
>
  Ver serviços
</button>
            </div>
          </div>

          <div className="col-12 col-lg-6">
            <div className="hero-img-wrap">
              <img
                src={foto}
                alt="Imagem de estética"
                className="img-fluid hero-img"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}