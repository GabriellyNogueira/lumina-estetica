import { LuHeart, LuShield, LuAward, LuUsers } from "react-icons/lu";

export default function SobreNos() {
  const cards = [
    {
      titulo: "Cuidado Personalizado",
      texto: "Cada tratamento é adaptado às suas necessidades únicas.",
      icone: <LuHeart size={20} />,
    },
    {
      titulo: "Segurança Total",
      texto: "Equipamentos de última geração e protocolos rigorosos.",
      icone: <LuShield size={20} />,
    },
    {
      titulo: "Profissionais Certificados",
      texto: "Equipe com anos de experiência e formação contínua.",
      icone: <LuAward size={20} />,
    },
    {
      titulo: "+2.000 Clientes",
      texto: "Satisfação e confiança comprovadas por nossos resultados.",
      icone: <LuUsers size={20} />,
    },
  ];

  return (
    <section id="sobre"
      className="py-5"
      style={{ background: "#F3EEE9" }} // fundo bege rosado claro
    >
      <div className="container">
        <div className="row align-items-center g-5">
          
          {/* COLUNA ESQUERDA */}
          <div className="col-12 col-lg-6">
            <small
              className="text-uppercase"
              style={{
                letterSpacing: 3,
                color: "#5e5e5e",
                fontSize: 13,
                fontFamily: "Montserrat Alternates, sans-serif",
              }}
            >
              Sobre nós
            </small>

            <h2
              className="fw-bold mt-3"
              style={{ fontSize: "2.4rem", fontFamily: "Montserrat Alternates, sans-serif", }}
            >
              Sua beleza,{" "}
              <span
                style={{
                  color: "#C97A63",
                  fontFamily: "Montserrat Alternates, sans-serif",
                  fontWeight: 500,
                }}
              >
                nosso compromisso
              </span>
            </h2>

            <p className="text-secondary mt-4" style={{ lineHeight: 1.8 }}>
              <strong>A Lumina Estética </strong> nasceu com o propósito de oferecer
              tratamentos estéticos de alta qualidade em um ambiente acolhedor
              e sofisticado. Acreditamos que cada pessoa merece se sentir bem
              consigo mesma.
            </p>

            <p className="text-secondary" style={{ lineHeight: 1.8 }}>
              Nossa equipe combina técnica, tecnologia e sensibilidade para
              entregar resultados naturais que valorizam a sua beleza única.
              Do primeiro contato ao pós-tratamento, você recebe atenção completa.
            </p>
          </div>

          {/* COLUNA DIREITA (CARDS) */}
          <div className="col-12 col-lg-6">
            <div className="row g-4">
              {cards.map((c) => (
                <div className="col-12 col-md-6" key={c.titulo}>
                  <div
                    className="card border-0 h-100 rounded-4"
                    style={{
                      background: "#F8F4F1",
                      boxShadow: "0 4px 15px rgba(0,0,0,0.04)",
                    }}
                  >
                    <div className="card-body p-4">
                      
                      <div
                        className="d-flex align-items-center justify-content-center rounded-3 mb-3"
                        style={{
                          width: 48,
                          height: 48,
                          background: "#FDECEA",
                          color: "#C97A63",
                        }}
                      >
                        {c.icone}
                      </div>

                      <h6 className="fw-bold mb-2">{c.titulo}</h6>

                      <p
                        className="text-secondary mb-0"
                        style={{ fontSize: 14, lineHeight: 1.6 }}
                      >
                        {c.texto}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}