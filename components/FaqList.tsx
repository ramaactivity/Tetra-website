// Daftar tanya-jawab yang bisa dibuka-tutup (Rama 14 Des 2026: FAQ lama berupa
// paragraf panjang "jelek banget"). <details> asli: tanpa JS, jawaban tetap ada
// di HTML untuk Google & pembaca layar. Dipakai halaman harga, area, acara, artikel.
export default function FaqList({ items, rv = true }: { items: { q: string; a: string }[]; rv?: boolean }) {
  return (
    <div className="faql">
      {items.map((f) => (
        <details className="faql-item" key={f.q} {...(rv && { "data-rv": "" })}>
          <summary>
            <h3>{f.q}</h3>
            <span className="faql-pm" aria-hidden />
          </summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  );
}
