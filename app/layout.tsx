import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/lib/theme";
import { Toaster } from "react-hot-toast";

export const metadata: Metadata = {
  title: "learnry — Smart Exam Preparation",
  description: "Bangladesh's #1 platform for SSC, HSC, Medical, BCS exam prep",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Prevent flash of wrong theme */}
        <script dangerouslySetInnerHTML={{ __html: `
          (function(){
            try{
              var t=localStorage.getItem('learnry_theme');
              if(!t){t=window.matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light';}
              document.documentElement.classList.add(t);
            }catch(e){document.documentElement.classList.add('dark');}
          })();
        `}} />
      </head>
      <body>
        <ThemeProvider>
          {children}
          <Toaster position="top-right" toastOptions={{
            style:{background:'var(--card)',color:'var(--txt)',border:'1px solid var(--bdr)',borderRadius:'12px'},
            duration:3000,
          }}/>
        </ThemeProvider>
      </body>
    </html>
  );
}
