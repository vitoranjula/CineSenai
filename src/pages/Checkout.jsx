 import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";

export default function Pagamento() {
  const [params] = useSearchParams();
  const pedidoId = params.get("pedido"); // ex.: /pagamento?pedido=123

  const [email, setEmail] = useState("");
  const [pix, setPix] = useState(null);       // { qr, copiaECola }
  const [status, setStatus] = useState("idle"); // idle | gerando | aguardando | pago | erro
  const [copiado, setCopiado] = useState(false);
  const timer = useRef(null);

  async function gerarPix() {
    setStatus("gerando");
    try {
      const r = await fetch("/api/pagamento/pix", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pedidoId, email }),
      });
      if (!r.ok) throw new Error();
      setPix(await r.json());
      setStatus("aguardando");
    } catch {
      setStatus("erro");
    }
  }

  // Consulta o back-end até o webhook marcar o pedido como pago
  useEffect(() => {
    if (status !== "aguardando") return;
    const inicio = Date.now();
    timer.current = setInterval(async () => {
      try {
        const r = await fetch(`/api/pedido/${pedidoId}/status`);
        const { status: s } = await r.json();
        if (s === "pago") { setStatus("pago"); clearInterval(timer.current); }
      } catch (err){
        console.log(err);
      }
      if (Date.now() - inicio > 10 * 60 * 1000) clearInterval(timer.current);
    }, 3000);
    return () => clearInterval(timer.current);
  }, [status, pedidoId]);

  async function copiar() {
    await navigator.clipboard.writeText(pix.copiaECola);
    setCopiado(true);
  }

  if (status === "pago") return <h2>Pagamento confirmado! 🎉</h2>;

  return (
    <main style={{ maxWidth: 420, margin: "0 auto", padding: 16 }}>
      <h1>Pagamento</h1>

      {!pix ? (
        <>
          <input
            type="email"
            placeholder="seu@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <button onClick={gerarPix} disabled={!email || status === "gerando"}>
            {status === "gerando" ? "Gerando..." : "Pagar com Pix"}
          </button>
          {status === "erro" && <p>Não foi possível gerar o Pix. Tente novamente.</p>}
        </>
      ) : (
        <>
          <img src={`data:image/png;base64,${pix.qr}`} alt="QR Code Pix" width={220} />
          <input readOnly value={pix.copiaECola} />
          <button onClick={copiar}>{copiado ? "Copiado!" : "Copiar código"}</button>
          <p>Aguardando confirmação do pagamento...</p>
        </>
      )}
    </main>
  );
}