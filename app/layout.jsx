import "./globals.css";

export const metadata = {
  title: "PESKAÇ CLUB",
  description: "Lojë me letra për katër lojtarë"
};

export default function RootLayout({ children }) {
  return (
    <html lang="sq">
      <body>{children}</body>
    </html>
  );
}
