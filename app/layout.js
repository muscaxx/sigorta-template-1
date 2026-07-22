import "./globals.css";

export const metadata = {
  title: "Alkan Sigorta & Reasürans Acenteliği | Değer Verdikleriniz Güvence Altında",
  description: "35 yıllık sektörel deneyimimiz ve Türkiye'nin en köklü 12 sigorta şirketinin yetkili acenteliği ile kasko, sağlık, konut ve emeklilik branşlarında en geniş teminatları en uygun prim avantajlarıyla sunuyoruz.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="tr">
      <body>{children}</body>
    </html>
  );
}
