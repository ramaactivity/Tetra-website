// Cek pembaca kontak photobooth online. Jalankan: node scripts/cek-photobooth.mts
import assert from "node:assert/strict";
import { bacaKontak } from "../lib/photobooth.ts";

const wa = (n: string) => ({ jenis: "wa", nilai: n });
const ig = (n: string) => ({ jenis: "ig", nilai: n });
assert.deepEqual(bacaKontak("0812-3456-7890"), wa("6281234567890"));
assert.deepEqual(bacaKontak("+62 812 3456 7890"), wa("6281234567890"));
assert.deepEqual(bacaKontak("81234567890"), wa("6281234567890"));
assert.deepEqual(bacaKontak("6281234567890"), wa("6281234567890"));
assert.equal(bacaKontak("0812"), null); // terlalu pendek
assert.equal(bacaKontak("0212345678"), null); // bukan nomor HP
assert.deepEqual(bacaKontak("@Rama.Saputra"), ig("@rama.saputra"));
assert.deepEqual(bacaKontak("https://www.instagram.com/tetraphotobooth/"), ig("@tetraphotobooth"));
assert.equal(bacaKontak("nama saya rama"), null);
assert.equal(bacaKontak(""), null);
console.log("cek-photobooth: lolos");
