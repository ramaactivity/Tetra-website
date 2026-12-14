"use client";

// Saklar tema gelap/terang. Tanpa state: ikon dipilih CSS dari html.terang, jadi
// tombol di header & di menu HP selalu sinkron. Pilihan disimpan di localStorage
// dan dipasang sebelum paint oleh skrip FLAGS di layout (tanpa kedip).
export default function ThemeToggle({ className = "" }: { className?: string }) {
  return (
    <button
      type="button"
      className={`tema-btn${className ? ` ${className}` : ""}`}
      aria-label="Ganti tema gelap atau terang"
      title="Ganti tema"
      onClick={() => {
        const terang = document.documentElement.classList.toggle("terang");
        try {
          localStorage.setItem("tetra_tema", terang ? "terang" : "gelap");
        } catch {}
        document.querySelector('meta[name="theme-color"]')?.setAttribute("content", terang ? "#f5efe4" : "#15120e");
      }}
    >
      {/* matahari = pindah ke terang (tampil saat gelap) */}
      <svg className="tema-sun" viewBox="0 0 24 24" aria-hidden focusable="false" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" />
      </svg>
      {/* bulan = pindah ke gelap (tampil saat terang) */}
      <svg className="tema-moon" viewBox="0 0 24 24" aria-hidden focusable="false" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
      </svg>
    </button>
  );
}
