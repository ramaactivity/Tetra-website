export default function Manifesto() {
  return (
    <section className="manifesto">
      <div className="wrap">
        {/* Line breaks are responsive: br-d drives the desktop layout (4 lines,
            unchanged), br-m drives the mobile layout (5 lines — Rama 14 Des 2026,
            was 7). mobile.css toggles which set is visible — see `.manifesto br.*`. */}
        <p data-split>
          Setiap acara punya cerita.
          <br className="br-d" />
          <br className="br-m" />
          Tugas kami sederhana:{" "}
          <br className="br-m" />
          memberi tamu{" "}
          <br className="br-d" />
          sesuatu{" "}
          <br className="br-m" />
          untuk <span className="it">dipegang</span>, dan{" "}
          <br className="br-d" />
          kamu{" "}
          <br className="br-m" />
          hal abadi untuk <span className="it">dikenang</span>.
        </p>
      </div>
    </section>
  );
}
