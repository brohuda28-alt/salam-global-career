import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "Persiapan Program Kerja ke Jepang | Salam Global Career",
  description: "Sistem manajemen siswa dan absensi pelatihan PT Salam Global Talenta."
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="id"><body>{children}</body></html>;
}
