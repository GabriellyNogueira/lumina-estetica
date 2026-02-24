import { useMemo, useState } from "react";

type Servico = {
  nome: string;
  duracao: string;
};

type StepCircleProps = {
  active: boolean;
  number: number;
  label: string;
};

export default function Agendamento() {
  const [step, setStep] = useState<number>(1);

  const [servicosSelecionados, setServicosSelecionados] = useState<string[]>(
    []
  );

  const [data, setData] = useState<string>("");
  const [hora, setHora] = useState<string>("");
  const [nome, setNome] = useState<string>("");
  const [telefone, setTelefone] = useState<string>("");

  const [showConfirm, setShowConfirm] = useState<boolean>(false);

  const servicos: Servico[] = [
    { nome: "Limpeza de Pele", duracao: "60 minutos" },
    { nome: "Botox", duracao: "30 minutos" },
    { nome: "Preenchimento", duracao: "45 minutos" },
    { nome: "Depilação a Laser", duracao: "60 minutos" },
  ];

  const proximo = () => setStep((s) => s + 1);
  const voltar = () => setStep((s) => s - 1);

  function toggleServico(nomeServico: string) {
    setServicosSelecionados((prev) =>
      prev.includes(nomeServico)
        ? prev.filter((s) => s !== nomeServico)
        : [...prev, nomeServico]
    );
  }

  //  Data mínima = amanhã (input date usa YYYY-MM-DD)
  const minDate = useMemo(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1); // amanhã
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    const dd = String(d.getDate()).padStart(2, "0");
    return `${yyyy}-${mm}-${dd}`;
  }, []);

  // Hora mínima se a data escolhida for hoje (mas como min é amanhã, é só segurança)
  const minTime = useMemo(() => {
    if (!data) return "";
    const hoje = new Date();
    const yyyy = hoje.getFullYear();
    const mm = String(hoje.getMonth() + 1).padStart(2, "0");
    const dd = String(hoje.getDate()).padStart(2, "0");
    const hojeStr = `${yyyy}-${mm}-${dd}`;
    if (data !== hojeStr) return ""; // outro dia: libera qualquer horário
    const hh = String(hoje.getHours()).padStart(2, "0");
    const min = String(hoje.getMinutes()).padStart(2, "0");
    return `${hh}:${min}`;
  }, [data]);

  function enviarWhatsApp(): void {
    if (
      servicosSelecionados.length === 0 ||
      !data ||
      !hora ||
      !nome ||
      !telefone
    ) {
      alert("Preencha tudo antes de confirmar ");
      return;
    }

    //  Formato BR sem risco de fuso
    const [ano, mes, dia] = data.split("-");
    const dataFormatada = `${dia}/${mes}/${ano}`;

    const listaServicos = servicosSelecionados.map((s) => `• ${s}`).join("\n");

    const mensagem =
      `*Agendamento - Lumina Estética*\n\n` +
      `*Serviços:*\n${listaServicos}\n\n` +
      `*Data:* ${dataFormatada}\n` +
      `*Hora:* ${hora}\n\n` +
      `*Nome:* ${nome}\n` +
      `*Telefone:* ${telefone}\n\n` +
      `Confirmo pelo WhatsApp, por favor `;

    const numeroClinica = "5511937396344";

    const url = `https://wa.me/${numeroClinica}?text=${encodeURIComponent(
      mensagem
    )}`;

    window.open(url, "_blank");
    setShowConfirm(true);
  }

  function resetar(): void {
    setStep(1);
    setServicosSelecionados([]);
    setData("");
    setHora("");
    setNome("");
    setTelefone("");
    setShowConfirm(false);
  }

  return (
    <section className="py-5" id="agendamento">
      <div className="container" style={{ maxWidth: 600 }}>
        <div className="text-center mb-4">
          <small style={{fontFamily: "Montserrat Alternates, sans-serif", color: "#5e5e5e"}} className="text-uppercase ">
            Agendamento Online
          </small>
          <h2 style={{fontFamily: "Montserrat Alternates, sans-serif", fontSize: "2rem", color:"#e994b6"}} className="fw-bold mt-2">Reserve seu Horário</h2>
        </div>

        <div className="d-flex justify-content-center align-items-center gap-3 mb-4">
          <StepCircle active={step === 1} number={1} label="Serviço" />
          <div className="flex-grow-1 border-top" style={{ maxWidth: 120 }} />
          <StepCircle active={step === 2} number={2} label="Data e Hora" />
          <div className="flex-grow-1 border-top" style={{ maxWidth: 120 }} />
          <StepCircle active={step === 3} number={3} label="Seus Dados" />
        </div>

        <div className="card shadow-sm border-0 rounded-4">
          <div className="card-body p-4">
            {step === 1 && (
              <>
                <div className="d-flex align-items-center justify-content-between mb-3">
                  <h4 style={{fontFamily: "Montserrat Alternates, sans-serif", color: "#df88ab"}}  className="fw-bold m-0">Escolha o Serviço</h4>
                  <small className="text-secondary">
                    Selecionados:{" "}
                    <strong>{servicosSelecionados.length}</strong>
                  </small>
                </div>

                <div className="row g-3">
                  {servicos.map((s) => (
                    <div className="col-12 col-md-6" key={s.nome}>
                      <button
  type="button"
  onClick={() => toggleServico(s.nome)}
  className="w-100 text-start rounded-4 p-3 position-relative transition"
  style={{
    border: servicosSelecionados.includes(s.nome)
      ? "2px solid #e994b6"
      : "1px solid #dee2e6",
    backgroundColor: servicosSelecionados.includes(s.nome)
      ? "rgb(247, 227, 242)"
      : "#fff",
    transition: "all 0.2s ease",
    boxShadow: servicosSelecionados.includes(s.nome)
      ? "0 4px 12px rgba(236, 162, 169, 0.15)"
      : "0 2px 6px rgba(0,0,0,0.05)",
  }}
>
  {servicosSelecionados.includes(s.nome) && (
  <span
    style={{
      position: "absolute",
      top: 10,
      right: 15,
      width: 22,
      height: 22,
      borderRadius: "50%",
      backgroundColor: " rgba(162, 173, 90, 0.95)",
      color: "#fff",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: 14,
      fontWeight: "bold"
    }}
  >
    ✓
  </span>
)}

  <div className="fw-semibold">{s.nome}</div>
  <small className="text-secondary">{s.duracao}</small>
</button>
                    </div>
                  ))}
                </div>

                <button style={{background:"#f78bb6", border:"2px solid #f8c3d8"}}
                  className="btn  w-100 mt-4 rounded-4 py-2"
                  disabled={servicosSelecionados.length === 0}
                  onClick={proximo}
                >
                  Continuar
                </button>
              </>
            )}

            {step === 2 && (
              <>
                <h4  style={{fontFamily: "Montserrat Alternates, sans-serif", color: "#df88ab"}} className="fw-bold mb-3">Data e Hora</h4>

                {/*  A partir de amanhã */}
                <input
                  type="date"
                  className="form-control rounded-4 mb-3"
                  value={data}
                  min={minDate}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    setData(e.target.value)
                  }
                />

                {/*  Bloqueia horários passados se for hoje (extra), e impede escolher hora sem data */}
                <input
                  type="time"
                  className="form-control rounded-4"
                  value={hora}
                  min={minTime || undefined}
                  disabled={!data}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    setHora(e.target.value)
                  }
                />

                <div className="d-flex gap-2 mt-4">
                  <button style={{background:"#e7dede", border:"2px solid #d4d4d4"}}
                    className="btn  w-50"
                    onClick={voltar}
                  >
                    Voltar
                  </button>

                  <button style={{background:"#f78bb6", border:"2px solid #f8c3d8"}}
                    className="btn  w-50"
                    disabled={!data || !hora}
                    onClick={proximo}
                  >
                    Continuar
                  </button>
                </div>
              </>
            )}

            {step === 3 && (
              <>
                <h4  style={{fontFamily: "Montserrat Alternates, sans-serif", color: "#df88ab"}} className="fw-bold mb-3">Seus Dados</h4>

                <input
                  type="text"
                  className="form-control rounded-4 mb-3"
                  placeholder="Seu nome"
                  value={nome}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    setNome(e.target.value)
                  }
                />

                <input
                  type="tel"
                  className="form-control rounded-4"
                  placeholder="(11) 99999-9999"
                  value={telefone}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    setTelefone(e.target.value)
                  }
                />

                <div className="d-flex gap-2 mt-4">
                  <button style={{background:"#e7dede", border:"2px solid #d4d4d4"}}
                    className="btn  w-50"
                    onClick={voltar}
                  >
                    Voltar
                  </button>

                  <button
                    className="btn btn-success w-50"
                    onClick={enviarWhatsApp}
                  >
                    Confirmar no WhatsApp
                  </button>
                </div>
              </>
            )}
          </div>
        </div>

        {showConfirm && (
          <div
            className="modal fade show"
            style={{ display: "block", background: "rgba(0,0,0,0.45)" }}
            onClick={() => setShowConfirm(false)}
          >
            <div
              className="modal-dialog modal-dialog-centered"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="modal-content rounded-4">
                <div className="modal-body text-center p-4">
                  <div className="mb-3 fs-3">✅</div>
                  <h5 className="fw-bold">Mensagem pronta!</h5>
                  <p className="text-secondary">
                    O WhatsApp foi aberto com seu agendamento preenchido.
                  </p>

                  <button
                    className="btn btn-success mt-3 rounded-4 px-4"
                    onClick={resetar}
                  >
                    Novo agendamento
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function StepCircle({ active, number, label }: StepCircleProps) {
  return (
    <div className="text-center">
      <div
        className={
          "rounded-circle d-flex align-items-center justify-content-center fw-bold mx-auto " +
          (active ? " text-white" : "bg-light text-secondary")
        }
        style={{ width: 34, height: 34 , backgroundColor: active ? "#e994b6" : "#f0f0f0", color: active ? "#fff" : "#999" }}
      >
        {number}
      </div>
      <small className="text-secondary">{label}</small>
    </div>
  );
}