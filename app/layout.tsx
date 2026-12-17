import "./globals.css";
import { Toaster } from "sonner";

export const metadata = {
  title: "FixMate | Repair Made Simple",
  description: "Book trusted device and appliance repair technicians.",
};

// root layout only holds the page shell + toasts; the public pages and the dashboard each have their own layout
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <Toaster richColors position="top-right" />
      </body>
    </html>
  );
}
