import { ArtikelDetail, artikelMetadata } from "@/components/Artikel";

// ISR sejam. generateStaticParams kosong = halaman dibuat saat pertama dibuka
// lalu di-cache. Artikel terjadwal sengaja tidak dibangun di depan: sebelum
// tanggalnya → 404.
export const revalidate = 3600;
export function generateStaticParams() {
  return [];
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  return artikelMetadata((await params).slug);
}

export default async function Page({ params }: Props) {
  return <ArtikelDetail slug={(await params).slug} />;
}
