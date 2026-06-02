import { useState } from "react";

export default function Sumadora() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [resultado, setResultado] = useState(null);

  const sumar = () => {
    const a = parseFloat(num1);
    const b = parseFloat(num2);
    if (!isNaN(a) && !isNaN(b)) {
      setResultado(a + b);
    }
  };

  return (
    <div>
      <h1 className="page-title">Sumadora</h1>
      <div className="card">
        <div className="input-group">
          <label>Primer número</label>
          <input
            type="number"
            placeholder="Ej: 25"
            value={num1}
            onChange={(e) => setNum1(e.target.value)}
          />
        </div>
        <div className="input-group">
          <label>Segundo número</label>
          <input
            type="number"
            placeholder="Ej: 17"
            value={num2}
            onChange={(e) => setNum2(e.target.value)}
          />
        </div>
        <button className="btn" onClick={sumar}>
          Calcular suma
        </button>
        {resultado !== null && (
          <div className="result-box">
            <div className="result-label">Resultado</div>
            <div className="result-value">{resultado}</div>
          </div>
        )}
      </div>
    </div>
  );
}