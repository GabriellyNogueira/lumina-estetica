import './css/NossosServicos.css';
import foto from '../assets/image 2.png';
import foto1 from '../assets/image 3.png';
import foto2 from '../assets/image 4.png';
import foto3 from '../assets/image 5.png';
export default function NossosServicos() {
    return (
      <section id='servicos'>
       <div className="container my-5 mt-5">
      
      {/* Título e Subtítulo da Página */}
      <div className="text-center mb-4 mt-5">
        <h1 className="fw-bold">Nossos Serviços</h1>
        <p className="text-muted fs-5">
          Tratamentos Especializados
        </p>
      </div>

      {/* Cards */}
      <div className="row g-4">
        
        <div className="col-12 col-md-6 col-lg-3">
          <div className="card h-100 shadow-sm">
            <div className="card-body text-center">
                <img src={foto} alt="Limpeza de Pele" className="img-fluid" style={{width:"25%"}} />
              <h5 className="card-title mt-3">Limpeza de Pele</h5>
              <h6 className="card-subtitle mb-2 ">
                Limpeza profunda com extração e hidratação. Pele renovada e luminosa.
              </h6>
              <p className="card-text">
                60 min <br />A partir de R$ 150
              </p>
            </div>
          </div>
        </div>

        <div className="col-12 col-md-6 col-lg-3">
          <div className="card h-100 shadow-sm">
            <div className="card-body text-center">
                <img src={foto1} alt="Limpeza de Pele" className="img-fluid" style={{width:"25%"}} />
              <h5 className="card-title mt-3">Botox</h5>
              <h6 className="card-subtitle mb-2 ">
                Suavização de linhas de expressão com toxina botulínica de alta qualidade.
              </h6>
              <p className="card-text">
                30 min <br />A partir de R$ 800
              </p>
            </div>
          </div>
        </div>

        <div className="col-12 col-md-6 col-lg-3">
          <div className="card h-100 shadow-sm">
            <div className="card-body text-center">
                <img src={foto2} alt="Limpeza de Pele" className="img-fluid" style={{width:"25%"}} />
              <h5 className="card-title mt-3">Preenchimento</h5>
              <h6 className="card-subtitle mb-2 ">
                Ácido hialurônico para restaurar volume e contorno facial naturalmente.
              </h6>
              <p className="card-text">
                45 min <br />A partir de R$ 1.200
              </p>
            </div>
          </div>
        </div>

        <div className="col-12 col-md-6 col-lg-3">
          <div className="card h-100 shadow-sm">
            <div className="card-body text-center">
                <img src={foto3} alt="Limpeza de Pele" className="img-fluid" style={{width:"25%"}} />
              <h5 className="card-title mt-3">Depilação a Laser</h5>
              <h6 className="card-subtitle mb-2 ">
                Tecnologia de última geração para depilação definitiva, segura e eficaz.
              </h6>
              <p className="card-text">
                30-60 min <br />A partir de R$ 200
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
    </section>
    )
}