import "./globals.css";
import RegisterSW from "./register-sw";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="manifest" href="/manifest.json" />
      </head>
      <body>
        <RegisterSW />  {/* registers SW on client */}
        {children}
      </body>
    </html>
  );
}