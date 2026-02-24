import { LuPhone, LuMapPin, LuInstagram, LuClock } from "react-icons/lu";

export default function Footer() {
  return (
    <footer
      className="pt-5 pb-4"
      style={{
        background: " rgba(162, 173, 90, 0.95)", 
        color: "#fff",
      }}
    >
      <div className="container">
        <div className="row g-4">

          {/* COL 1 - LOGO + TEXTO */}
          <div className="col-12 col-lg-4">
            <h5 className="fw-bold mb-3" style={{ color: "#fff", fontFamily: "Great Vibes, cursive",fontSize: "30px" }}>
              Lumina <span style={{ color: "#f5c3d4", fontFamily: "Great Vibes, cursive" }}>Estética</span>
            </h5>

            <p style={{ lineHeight: 1.8, maxWidth: 340 }}>
              Cuidamos da sua beleza com carinho, segurança e profissionalismo.
              Agende seu horário e venha nos conhecer.
            </p>
          </div>

          {/* COL 2 - CONTATO */}
          <div className="col-12 col-lg-4">
            <h6 className="fw-bold mb-3" style={{ color: "#fff" }}>
              Contato
            </h6>

            <ul className="list-unstyled d-grid gap-2 mb-0">
              <li className="d-flex align-items-center gap-2">
                <LuPhone size={18} style={{ color: "#f5c3d4" }} />
                <span>(11) 99999-9999</span>
              </li>

              <li className="d-flex align-items-center gap-2">
                <LuMapPin size={18} style={{ color: "#f5c3d4" }} />
                <span>Rua Exemplo, 123 – São Paulo, SP</span>
              </li>

              <li className="d-flex align-items-center gap-2">
                <LuInstagram size={18} style={{ color: "#f5c3d4" }} />
                <span>@luminaestetica</span>
              </li>
            </ul>
          </div>

          {/* COL 3 - HORÁRIO */}
          <div className="col-12 col-lg-4">
            <h6 className="fw-bold mb-3" style={{ color: "#fff" }}>
              Horário de Funcionamento
            </h6>

            <ul className="list-unstyled d-grid gap-2 mb-0">
              <li className="d-flex align-items-center gap-2">
                <LuClock size={18} style={{ color: "#f5c3d4" }} />
                <span>Seg a Sex: 9h – 18h</span>
              </li>

              <li className="d-flex align-items-center gap-2">
                <LuClock size={18} style={{ color: "#f5c3d4" }} />
                <span>Sáb: 9h – 13h</span>
              </li>
            </ul>
          </div>

        </div>

        {/* LINHA */}
        <hr style={{ borderColor: "rgba(255,255,255,0.12)", margin: "28px 0" }} />

        {/* COPYRIGHT */}
        <div className="text-center" style={{ fontSize: 13, opacity: 0.75 }}>
          © {new Date().getFullYear()} Lumina Estética. Todos os direitos reservados.
        </div>
        <div className="text-center" style={{ fontSize: 13 }}>
            Desenvolvido com ❤️ por  <a style={{ textDecoration: "none", color: "#fff" }} href="https://gabriellynogueira.github.io/meu-portifolio/">Gabrielly Nogueira</a>
        </div>
      </div>
    </footer>
  );
}