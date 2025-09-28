import { Toaster } from "sonner";
import "../styles/globals.css";


export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={``}
      >
        <main>
          {children}
        </main>
        <Toaster richColors={true} />
      </body>
    </html>
  );
}
