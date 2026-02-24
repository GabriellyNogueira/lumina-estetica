import "./css/NavBar.css";

export function NavBar() {
  return (
    <nav className="navbar navbar-expand-lg fixed-top custom-navbar">
      <div className="container">
        
        <a className="navbar-brand" href="#">
          Lumina <span>Estética</span>
        </a>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div
          className="collapse navbar-collapse justify-content-end"
          id="navbarNav"
        >
          <div className="navbar-nav">
            <a className="nav-link" href="#inicio">Início</a>
            <a className="nav-link" href="#servicos">Serviços</a>
            <a className="nav-link" href="#sobre">Sobre nós</a>
            <a className="nav-link btn-agendar ms-3" href="#agendamento">
              Agendar
            </a>
          </div>
        </div>

      </div>
    </nav>
  );
}