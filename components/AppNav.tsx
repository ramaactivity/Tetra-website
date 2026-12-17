import { AREAS } from "@/lib/areas";
import { EVENTS } from "@/lib/events";
import { INSTAGRAM_URL, TIKTOK_URL, THREADS_URL } from "@/lib/site";
import { BookingLink } from "./BookingLink";
import { IgIcon, TiktokIcon, ThreadsIcon } from "./SocialIcons";
import MenuHp from "./MenuHp";

// Isi menu HP (bottom sheet dari tombol ☰ di header). Dirender di server supaya EVENTS/AREAS tidak ikut ke
// bundle browser. Daftar berbaris dengan panah, seperti halaman pengaturan aplikasi di HP.

const panah = (
  <svg viewBox="0 0 24 24" aria-hidden focusable="false">
    <path d="m9.5 6 6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

function Baris({ href, children, luar }: { href: string; children: React.ReactNode; luar?: boolean }) {
  return (
    <a className="menu-row" href={href} {...(luar && { target: "_blank", rel: "noopener noreferrer" })}>
      <span>{children}</span>
      {panah}
    </a>
  );
}

export default function AppNav() {
  return (
    <MenuHp>
      <div className="menu-group">
        {/* /pricelist sengaja tidak di menu: halaman privat yang dikirim admin lewat WA (Rama 14 Des 2026). */}
        <Baris href="/harga-sewa-photobooth">Paket &amp; harga</Baris>
        <Baris href="/galeri">Galeri</Baris>
        <Baris href="/artikel">Artikel &amp; panduan</Baris>
        <Baris href="/#format">Format cetak</Baris>
        <Baris href="/#cara">Cara kerja</Baris>
        <BookingLink asal="menu-hp" className="menu-row">
          <span>Booking online</span>
          {panah}
        </BookingLink>
      </div>
      <div className="menu-label">Jenis acara</div>
      <div className="menu-group">
        {EVENTS.map((e) => (
          <Baris key={e.slug} href={`/photobooth/${e.slug}`}>
            {e.name}
          </Baris>
        ))}
      </div>
      <div className="menu-label">Area layanan</div>
      <div className="menu-group">
        {AREAS.filter((a) => !a.parent).map((a) => (
          <Baris key={a.slug} href={`/sewa-photobooth/${a.slug}`}>
            {a.name}
          </Baris>
        ))}
      </div>
      <div className="menu-social">
        <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
          <IgIcon />
          Instagram
        </a>
        <a href={TIKTOK_URL} target="_blank" rel="noopener noreferrer">
          <TiktokIcon />
          TikTok
        </a>
        <a href={THREADS_URL} target="_blank" rel="noopener noreferrer">
          <ThreadsIcon />
          Threads
        </a>
      </div>
    </MenuHp>
  );
}
