import { useState } from "react";

const unidades = [
  "", "uno", "dos", "tres", "cuatro", "cinco", "seis", "siete", "ocho", "nueve",
  "diez", "once", "doce", "trece", "catorce", "quince", "dieciséis", "diecisiete",
  "dieciocho", "diecinueve", "veinte", "veintiuno", "veintidós", "veintitrés",
  "veinticuatro", "veinticinco", "veintiséis", "veintisiete", "veintiocho", "veintinueve"
];

const decenas = [
  "", "", "", "treinta", "cuarenta", "cincuenta",
  "sesenta", "setenta", "ochenta", "noventa"
];

const centenas = [
  "", "cien", "doscientos", "trescientos", "cuatrocientos", "quinientos",
  "seiscientos", "setecientos", "ochocientos", "novecientos"
];

function numeroALetras(n) {
  if (n === 1000) return "mil";
  if (n === 100) return "cien";

  let resultado = "";

  if (n >= 100) {
    resultado += centenas[Math.floor(n / 100)] + " ";
    n = n % 100;
  }

  if (n >= 30) {
    resultado += decenas[Math.floor(n / 10)];
    if (n % 10 !== 0) resultado += " y " + unidades[n % 10];
    n = 0;
  }

  if (n > 0) {
    resultado += unidades[n];
  }

  return resultado.trim();
}

export default function Traductor() {
  const [numero, setNumero] = useState("");
  const [resultado, setResultado] = useState(null);
  const [error, setError] = useState("");

  const traducir = () => {
    const n = parseInt(numero);
    if (isNaN(n) || n < 1 || n > 1000) {
      setError("Por favor ingresa un número entre 1 y 1000");
      setResultado(null);
    } else {
      setError("");
      setResultado(numeroALetras(n));
    }
  };

  return (
    <div>
      <h1 className="page-title">Traductor de Números</h1>
      <div className="card">
        <div className="input-group">
          <label>Ingresa un número (1 - 1000)</label>
          <input
            type="number"
            placeholder="Ej: 345"
            value={numero}
            min="1"
            max="1000"
            onChange={(e) => setNumero(e.target.value)}
          />
        </div>
        {error && (
          <p style={{ color: "var(--accent)", fontSize: "14px", marginBottom: "12px" }}>
            {error}
          </p>
        )}
        <button className="btn" onClick={traducir}>
          Traducir a letras
        </button>
        {resultado && (
          <div className="result-box">
            <div className="result-label">En español</div>
            <div className="result-text">{resultado}</div>
          </div>
        )}
      </div>
    </div>
  );
}