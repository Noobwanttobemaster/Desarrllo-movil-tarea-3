import { useState } from "react";

export default function TablaMultiplicar() {
  const [numero, setNumero] = useState("");
  const [tabla, setTabla] = useState(null);

  const generar = () => {
    const n = parseInt(numero);
    if (!isNaN(n) && n !== 0) {
      const filas = [];
      for (let i = 1; i <= 13; i++) {
        filas.push({ i, resultado: n * i });
      }
      setTabla({ n, filas });
    }
  };

  return (
    <div>
      <h1 className="page-title">Tabla de Multiplicar</h1>
      <div className="card">
        <div className="input-group">
          <label>Ingresa un número</label>
          <input
            type="number"
            placeholder="Ej: 7"
            value={numero}
            onChange={(e) => setNumero(e.target.value)}
          />
        </div>
        <button className="btn" onClick={generar}>
          Generar tabla
        </button>
      </div>

      {tabla && (
        <div className="card">
          <p style={{ color: "var(--text-muted)", fontSize: "13px", marginBottom: "12px", textTransform: "uppercase", letterSpacing: "0.5px" }}>
            Tabla del {tabla.n}
          </p>
          <div className="tabla-grid">
            {tabla.filas.map(({ i, resultado }) => (
              <div className="tabla-row" key={i}>
                <span className="tabla-operacion">
                  {tabla.n} × {i} =
                </span>
                <span className="tabla-resultado">{resultado}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}