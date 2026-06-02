export default function Experiencia() {
  const videoId = "VqaKDfctFyQ";

  return (
    <div>
      <h1 className="page-title">Experiencia Personal</h1>

      <div className="card">
        <p style={{ color: "var(--text-muted)", fontSize: "14px", marginBottom: "16px", lineHeight: "1.6" }}>
          En este video explico mi experiencia desarrollando esta aplicación con React,
          los retos que encontré y lo que aprendí en el proceso.
        </p>

        <div style={{ position: "relative", paddingBottom: "56.25%", height: 0, borderRadius: "12px", overflow: "hidden", background: "var(--surface2)" }}>
          <iframe
            style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", border: "none" }}
            src={"https://www.youtube.com/embed/" + videoId}
            title="Experiencia personal"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      </div>
    </div>
  );
}