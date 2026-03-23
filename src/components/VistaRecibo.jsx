import { useRef } from "react";
import html2canvas from "html2canvas";

// Formatea fecha de YYYY-MM-DD a DD/MM/YYYY
function formatearFecha(str) {
  if (!str) return "";
  const [y, m, d] = str.split("-");
  return `${d}/${m}/${y}`;
}

// Formatea montos: si el usuario escribe "150" muestra "$150.00"
// Si ya viene con $ o letras, lo deja como está
function formatearMonto(val) {
  const limpio = String(val).replace(/[$\s]/g, "");
  const num = parseFloat(limpio);
  if (!isNaN(num)) return `$${num.toFixed(2)}`;
  return val;
}

export default function VistaRecibo({ datos, onVolver }) {
  const reciboRef = useRef(null);

  const handleImprimir = () => {
    window.print();
  };

  const handleWhatsApp = async () => {
    try {
      const canvas = await html2canvas(reciboRef.current, {
        scale: 2,
        useCORS: true,
        backgroundColor: "#ffffff",
      });
      
      canvas.toBlob((blob) => {
        const file = new File([blob], `recibo-${datos.serial}.png`, { type: "image/png" });
        
        if (navigator.share && navigator.canShare({ files: [file] })) {
          navigator.share({
            files: [file],
            title: `Recibo ${datos.serial}`,
          });
        } else {
          // Fallback: descargar la imagen
          const url = canvas.toDataURL("image/png");
          const link = document.createElement("a");
          link.href = url;
          link.download = `recibo-${datos.serial}.png`;
          link.click();
          
          // Y abrir WhatsApp Web
          window.open("https://web.whatsapp.com/", "_blank");
        }
      });
    } catch (error) {
      console.error("Error al generar la imagen:", error);
      alert("Error al generar la imagen del recibo");
    }
  };

  const {
    serial, empresa,
    cliente, fechaEmision,
    saldoAnterior, abono, saldoActual, proximoCobro, numeroCuotas,
    obra,
    banco, numeroTransaccion, fechaPago,
    cobrador,
  } = datos;

  return (
    <>
    <div className="recibo-page">
      <div className="recibo-actions">
        <button className="btn-volver" onClick={onVolver}>
          ← Nuevo recibo
        </button>
        <div style={{ display: "flex", gap: "10px" }}>
          <button className="btn-imprimir" onClick={handleImprimir}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <polyline points="6 9 6 2 18 2 18 9" />
              <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
              <rect x="6" y="14" width="12" height="8" />
            </svg>
            Imprimir recibo
          </button>
          <button className="btn-whatsapp" onClick={handleWhatsApp} style={{
            backgroundColor: "#25d366",
            padding: "10px 16px",
            borderRadius: "6px",
            border: "none",
            color: "white",
            fontWeight: "500",
            cursor: "pointer",
            fontSize: "14px",
            transition: "background-color 0.3s"
          }}
            onMouseEnter={(e) => e.target.style.backgroundColor = "#1fa857"}
            onMouseLeave={(e) => e.target.style.backgroundColor = "#25d366"}>
            WhatsApp
          </button>
        </div>
      </div>

    </div><div className="recibo-documento" ref={reciboRef}>

        {/* Cabecera */}
        <div className="recibo-top-bar">
          <div className="recibo-empresa">
            <img
              src="/images/logos/logo-tpd.png"
              alt="Logo Tiempo para Dios"
              style={{ height: "60px", marginBottom: "15px", objectFit: "contain" }} />
            <h2>{empresa}</h2>
            <p>Tel: 0982392000</p>
          </div>
          <div className="recibo-numero-box">
            <div className="recibo-numero-label">Recibo N°</div>
            <div className="recibo-numero-valor">{serial}</div>
          </div>
        </div>

        {/* Cliente */}
        <div className="recibo-section">
          <div className="recibo-section-title">Cliente</div>
          <div className="recibo-fila">
            <span className="key">Nombre</span>
            <span className="value">{cliente}</span>
          </div>
          <div className="recibo-fila">
            <span className="key">Fecha de emisión</span>
            <span className="value">{formatearFecha(fechaEmision)}</span>
          </div>
        </div>

        {/* Obra */}
        <div className="recibo-section">
          <div className="recibo-section-title">Artículo / Obra</div>
          <div className="recibo-fila">
            <span className="key">Descripción</span>
            <span className="value">{obra}</span>
          </div>
        </div>

        {/* Pago */}
        <div className="recibo-section">
          <div className="recibo-section-title">Estado de Pago</div>
          <div className="recibo-fila">
            <span className="key">Saldo anterior</span>
            <span className="value">{formatearMonto(saldoAnterior)}</span>
          </div>
          <div className="recibo-fila destacado">
            <span className="key">Abono realizado</span>
            <span className="value">{formatearMonto(abono)}</span>
          </div>
          <div className="recibo-fila">
            <span className="key">Saldo a esta fecha</span>
            <span className="value">{formatearMonto(saldoActual)}</span>
          </div>
          <div className="recibo-fila">
            <span className="key">Próximo cobro</span>
            <span className="value">{formatearFecha(proximoCobro)}</span>
          </div>
          <div className="recibo-fila">
            <span className="key">Cuotas</span>
            <span className="value">{numeroCuotas}</span>
          </div>
        </div>

        {/* Comprobante */}
        <div className="recibo-section">
          <div className="recibo-section-title">Comprobante de Pago</div>
          <div className="recibo-fila">
            <span className="key">Banco</span>
            <span className="value">{banco}</span>
          </div>
          <div className="recibo-fila">
            <span className="key">N° de transacción</span>
            <span className="value" style={{ fontFamily: "var(--mono)", fontSize: "0.85rem" }}>{numeroTransaccion}</span>
          </div>
          <div className="recibo-fila">
            <span className="key">Fecha de pago</span>
            <span className="value">{formatearFecha(fechaPago)}</span>
          </div>
        </div>

        {/* Cuentas de la empresa */}
        <div className="recibo-cuentas">
          <div className="recibo-cuentas-title">Cuentas para depósito</div>
          <div className="recibo-banco">
            <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "6px" }}>
              <div style={{ width: "100%" }}>
                <div>
                  <span className="banco-nombre">Banco Pichincha</span>
                  <span style={{ fontSize: "0.72rem", color: "var(--text-secondary)" }}> — Cuenta</span>
                </div>
                <div className="banco-detalles">
                  <span>5697500100</span>
                  <span>Gust. Rivera</span>
                </div>
              </div>
              <img
                src="/images/banco-pichincha-logo.png"
                alt="Logo Banco Pichincha"
                style={{ height: "30px", width: "auto", objectFit: "contain" }} />
            </div>
          </div>
          <div className="recibo-banco">
            <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "6px" }}>
              <div style={{ width: "100%" }}>
                <div>
                  <span className="banco-nombre">Banco Guayaquil</span>
                  <span style={{ fontSize: "0.72rem", color: "var(--text-secondary)" }}> — Cuenta</span>
                </div>
                <div className="banco-detalles">
                  <span>35605589</span>
                  <span>Gust. Rivera</span>
                </div>
              </div>
              <img
                src="/images/banco-guayaquil-logo.png"
                alt="Logo Banco Guayaquil"
                style={{ height: "30px", width: "auto", objectFit: "contain" }} />
            </div>
          </div>
        </div>

        {/* Aviso en rojo */}
        <div className="recibo-aviso">
          Si usted no cancela dentro de la fecha indicada su cuenta tendrá un recargo de 8 dólares
          adicionales favor comunicarse si tiene algún inconveniente para evitar dicho recargo.
          <br />
          <strong>DIOS LOS BENDIGA</strong>
        </div>

        <div className="recibo-aviso-negro">
          Unico documento valido autorizado por la empresa
        </div>

        {/* Footer / firma */}
        <div className="recibo-footer">
          <div style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>
            Generado el {new Date().toLocaleDateString("es-EC", { day: "2-digit", month: "long", year: "numeric" })}
          </div>
          <div className="firma-box">
            <div className="firma-linea" />
            <div className="firma-label">{cobrador}</div>
            <div className="firma-label" style={{ color: "var(--text-secondary)" }}>Cobrador</div>
          </div>
        </div>

      </div></>
  );
}
