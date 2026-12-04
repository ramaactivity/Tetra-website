import { ArtikelIndex, artikelIndexMetadata } from "@/components/Artikel";

// ISR sejam: artikel bertanggal hari ini muncul sendiri tanpa build ulang
// (cron 00.05 WIB juga me-revalidate, lihat app/api/cron/artikel).
export const revalidate = 3600;
export const metadata = artikelIndexMetadata;

export default function Page() {
  return <ArtikelIndex />;
}
