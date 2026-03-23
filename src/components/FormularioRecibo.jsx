import { useState, useEffect } from "react";

// Clave para el serial en localStorage
const SERIAL_KEY = "recibo_serial";
const INSTANCE_KEY = "app_instance_host";

// Inicializa el localStorage si es una nueva instancia
function inicializarInstancia() {
  const hostActual = window.location.hostname;
  const hostAnterior = localStorage.getItem(INSTANCE_KEY);
  
  // Si el hostname cambió (ej: localhost a vercel), resetear todo
  if (hostAnterior !== hostActual) {
    localStorage.clear();
    localStorage.setItem(INSTANCE_KEY, hostActual);
  }
}

function obtenerProximoSerial() {
  const actual = parseInt(localStorage.getItem(SERIAL_KEY) || "0", 10);
  const nuevo = actual + 1;
  localStorage.setItem(SERIAL_KEY, String(nuevo));
  // Formatea como REC-0001, REC-0002, etc.
  return `REC-${String(nuevo).padStart(4, "0")}`;
}

const hoy = () => {
  const d = new Date();
  return d.toISOString().split("T")[0];
};

const camposIniciales = {
  empresa: "Tiempo para Dios",
  cliente: "",
  fechaEmision: hoy(),
  saldoAnterior: "",
  abono: "",
  saldoActual: "",
  proximoCobro: hoy(),
  numeroCuotas: "",
  obra: "",
  banco: "",
  numeroTransaccion: "",
  fechaPago: hoy(),
  cobrador: "Oficina de Cobranza Guayaquil",
};

export default function FormularioRecibo({ onGenerar }) {
  const [campos, setCampos] = useState(camposIniciales);
  const [errores, setErrores] = useState({});

  // Inicializar instancia al montar el componente
  useEffect(() => {
    inicializarInstancia();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCampos((prev) => ({ ...prev, [name]: value }));
    if (errores[name]) {
      setErrores((prev) => ({ ...prev, [name]: null }));
    }
  };

  const validar = () => {
    const requeridos = [
      "empresa", "cliente", "fechaEmision",
      "saldoAnterior", "abono", "saldoActual",
      "proximoCobro", "numeroCuotas", "obra",
      "banco", "numeroTransaccion", "fechaPago", "cobrador",
    ];
    const nuevosErrores = {};
    requeridos.forEach((campo) => {
      if (!campos[campo]?.trim()) {
        nuevosErrores[campo] = "Campo requerido";
      }
    });
    setErrores(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validar()) return;
    const serial = obtenerProximoSerial();
    onGenerar({ ...campos, serial });
  };

  const field = (name, label, type = "text", placeholder = "") => (
    <div className="field-group">
      <label htmlFor={name}>{label}</label>
      <input
        type={type}
        id={name}
        name={name}
        value={campos[name]}
        onChange={handleChange}
        placeholder={placeholder}
        style={errores[name] ? { borderColor: "#c0392b", boxShadow: "0 0 0 3px rgba(192,57,43,0.1)" } : {}}
      />
      {errores[name] && (
        <span style={{ fontSize: "0.75rem", color: "#c0392b" }}>{errores[name]}</span>
      )}
    </div>
  );

  return (
    <div className="form-container">
      <div className="form-header">
        <h1>Generador de Recibos</h1>
        <p>Llena los datos para generar el comprobante de pago</p>
      </div>

      <form onSubmit={handleSubmit} noValidate>

        {/* Empresa */}
        <div className="form-card">
          <p className="section-title">Datos de la Empresa</p>
          <div className="field-grid single">
            {field("empresa", "Nombre de la empresa")}
          </div>
        </div>

        {/* Cliente */}
        <div className="form-card">
          <p className="section-title">Datos del Cliente</p>
          <div className="field-grid">
            {field("cliente", "Nombre del cliente")}
            {field("fechaEmision", "Fecha de emisión", "date")}
          </div>
        </div>

        {/* Pago */}
        <div className="form-card">
          <p className="section-title">Datos de Pago</p>
          <div className="field-grid">
            {field("saldoAnterior", "Saldo anterior", "text", "$ 0.00")}
            {field("abono", "Abono", "text", "$ 0.00")}
            {field("saldoActual", "Saldo a esta fecha", "text", "$ 0.00")}
            {field("proximoCobro", "Próximo cobro", "date")}
            {field("numeroCuotas", "Número de cuotas", "text", "Ej: 3 de 12")}
          </div>
        </div>

        {/* Compra */}
        <div className="form-card">
          <p className="section-title">Información de la Compra</p>
          <div className="field-grid single">
            {field("obra", "Obra / Artículo comprado")}
          </div>
        </div>

        {/* Banco */}
        <div className="form-card">
          <p className="section-title">Información del Pago</p>
          <div className="field-grid">
            {field("banco", "Banco donde realizó el pago")}
            {field("numeroTransaccion", "Número de transacción")}
            {field("fechaPago", "Fecha de pago", "date")}
          </div>
        </div>

        {/* Cobrador */}
        <div className="form-card">
          <p className="section-title">Responsable</p>
          <div className="field-grid single">
            {field("cobrador", "Nombre del cobrador")}
          </div>
        </div>

        <button type="submit" className="btn-generar">
          Generar recibo
        </button>
      </form>
    </div>
  );
}
