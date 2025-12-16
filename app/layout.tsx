import "./globals.css";
import Navbar from "@/app/(main-app)/components/Navbar";


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
 
        {children}
      </body>
    </html>
  );
}
