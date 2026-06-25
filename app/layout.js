import { Plus_Jakarta_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
  display: "swap",
});

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair-display",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: "Divinity Science | AI-Native Preventative Health Platform",
  description: "Heal humanity from the inside out. Divinity Science is a warm, empathetic health intelligence platform powered by clinical research, modeling human behaviors and personal wellness metrics to help you thrive across the 8 dimensions of wellness.",
  keywords: "Divinity Science, Divinity Health, Health Intelligence, Empathetic AI, 8 Dimensions of Wellness, Behavioral Physics, Personalized Health, Preventive Science, Wellness Companion",
  openGraph: {
    title: "Divinity Science | AI-Native Preventative Health Platform",
    description: "Modeling human behaviors and optimizing wellness in 8 dimensions.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${plusJakartaSans.variable} ${playfairDisplay.variable}`}>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `if("scrollRestoration"in history)history.scrollRestoration="manual";window.scrollTo(0,0);`,
          }}
        />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}


