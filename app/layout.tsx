import type { Metadata, Viewport } from "next";
import "./globals.css";
import { ThemeProvider } from "@/lib/theme";
import { Toaster } from "react-hot-toast";
import RouteProgress from "@/components/layout/RouteProgress";

export const metadata: Metadata = {
  title: "Learnary — Smart Exam Preparation",
  description: "Bangladesh's #1 platform for SSC, HSC, Medical, BCS exam prep",
};

// This was the root cause of the "zoomed in / desktop mode" issue on mobile:
// with no viewport meta at all, mobile browsers fall back to rendering the
// page at a desktop-width virtual viewport (~980px) and scaling it down to
// fit the screen, rather than laying out at the device's actual width.
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Prevent flash of wrong theme: dark is the CSS default (see
            globals.css), so we only ever need to add "light" — never
            toggle two classes — which removes the undefined-variable
            gap that caused the white flash. */}
        <script dangerouslySetInnerHTML={{ __html: `
          (function(){
            try{
              var t = localStorage.getItem('learnary_theme');
              if(!t){ t = window.matchMedia('(prefers-color-scheme:dark)').matches ? 'dark' : 'light'; }
              if(t === 'light'){ document.documentElement.classList.add('light'); }
            }catch(e){}
          })();
        `}} />
      </head>
      <body>
        <ThemeProvider>
          <RouteProgress />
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
