export default function Perfil() {
  return (
    <div>
      <h1 className="page-title">Página Inicial</h1>

      <div className="card" style={{ textAlign: "center" }}>
        <div className="perfil-avatar">
            <img
                src="/foto.jpg"
                alt="Joseph Luis Cante Brito"
                style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                borderRadius: "50%",
            }}
        />
        </div>
        <div className="perfil-nombre">Joseph Luis Cante Brito</div>
        <p style={{ color: "var(--text-muted)", fontSize: "14px", marginBottom: "24px" }}>
          Estudiante de Desarrollo
        </p>
      </div>

      <div className="card">
        <div className="perfil-dato">
          <span className="perfil-dato-label">Nombre</span>
          <span className="perfil-dato-valor">Joseph Luis</span>
        </div>
        <div className="perfil-dato">
          <span className="perfil-dato-label">Apellido</span>
          <span className="perfil-dato-valor">Cante Brito</span>
        </div>
        <div className="perfil-dato">
          <span className="perfil-dato-label">Correo</span>
          <span className="perfil-dato-valor">josephcantebrito@gmail.com</span>
        </div>
        <div className="perfil-dato">
          <span className="perfil-dato-label">Matrícula</span>
          <span className="perfil-dato-valor">2021-1538</span>
        </div>
      </div>
    </div>
  );
}