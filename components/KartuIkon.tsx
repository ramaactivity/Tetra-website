// Ikon garis kecil dalam bulatan untuk judul-label kartu (Rama 17 Des 2026: kartu polos
// kerasa AI slop). Gaya bulatannya di globals.css (.kartu-ikon); kartu emas = bulatan emas penuh.
const IKON = {
  kamera: (
    <>
      <path d="M4 8.5h3l1.6-2.5h6.8L17 8.5h3v10H4z" />
      <circle cx="12" cy="13.2" r="3.3" />
    </>
  ),
  kru: (
    <>
      <circle cx="9" cy="8.5" r="3" />
      <path d="M3.5 19c.6-3 2.8-4.6 5.5-4.6s4.9 1.6 5.5 4.6M15.5 5.8a3 3 0 0 1 0 5.6M17.5 14.7c1.6.6 2.7 2 3 4.3" />
    </>
  ),
  hadiah: (
    <>
      <rect x="4" y="9" width="16" height="11" rx="1.5" />
      <path d="M12 9v11M4 13h16M12 9c-1.5-3.5-5.5-3.5-5-1 .3 1.3 2.6 1 5 1Zm0 0c1.5-3.5 5.5-3.5 5-1-.3 1.3-2.6 1-5 1Z" />
    </>
  ),
  palet: (
    <>
      <path d="M12 3.5a8.5 8.5 0 1 0 0 17c1.2 0 1.8-.8 1.8-1.7 0-1.3-1-1.5-1-2.6 0-1 .8-1.7 1.9-1.7h2.2c2.1 0 3.6-1.6 3.6-3.8 0-4-3.8-7.2-8.5-7.2Z" />
      <circle cx="7.8" cy="11.5" r="1.1" fill="currentColor" stroke="none" />
      <circle cx="10.6" cy="7.6" r="1.1" fill="currentColor" stroke="none" />
      <circle cx="15" cy="8.2" r="1.1" fill="currentColor" stroke="none" />
    </>
  ),
  ceklis: (
    <>
      <rect x="5" y="4.5" width="14" height="16" rx="2" />
      <path d="M9 3.5h6v2.5H9zM8.5 11l1.5 1.5 2.5-2.5M14.5 11.5h1.5M8.5 16l1.5 1.5 2.5-2.5M14.5 16.5h1.5" />
    </>
  ),
  tambah: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 8.2v7.6M8.2 12h7.6" />
    </>
  ),
  pin: (
    <>
      <path d="M12 20.5s-6.5-5.6-6.5-10.7a6.5 6.5 0 0 1 13 0c0 5.1-6.5 10.7-6.5 10.7Z" />
      <circle cx="12" cy="9.8" r="2.3" />
    </>
  ),
  unduh: (
    <>
      <path d="M12 4v11M7.5 10.5 12 15l4.5-4.5M5 19.5h14" />
    </>
  ),
};

export type IkonNama = keyof typeof IKON;

export default function KartuIkon({ ikon }: { ikon: IkonNama }) {
  return (
    <span className="kartu-ikon" aria-hidden>
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        {IKON[ikon]}
      </svg>
    </span>
  );
}
