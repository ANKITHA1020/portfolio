import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Playfair_Display } from "next/font/google";
import "./globals.css";
import Background from "@/components/Background";

const geistSans = Inter({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = JetBrains_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

const playfair = Playfair_Display({
    variable: "--font-playfair",
    subsets: ["latin"],
});

export const metadata: Metadata = {
    metadataBase: new URL("https://ankitha-portfolio.vercel.app"),
    title: "Ankitha K N | Full-Stack Developer & Software Engineer",
    description: "Portfolio of Ankitha K N, a Full-Stack Developer specializing in Django, Python, and JavaScript. Building scalable, user-centric web applications.",
    keywords: ["Full-Stack Developer", "Software Engineer", "Python Developer", "Django", "React", "Web Development", "Portfolio"],
    authors: [{ name: "Ankitha K N" }],
    openGraph: {
        title: "Ankitha K N | Full-Stack Developer",
        description: "Building scalable, user-centric web applications with modern technologies.",
        url: "https://ankitha-portfolio.vercel.app", // Assuming this might be the URL or placeholder
        siteName: "Ankitha K N Portfolio",
        images: [
            {
                url: "/og-image.png", // We should probably create this or use a placeholder
                width: 1200,
                height: 630,
            },
        ],
        locale: "en_US",
        type: "website",
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className={`${geistSans.variable} ${geistMono.variable} ${playfair.variable} antialiased relative bg-dark-bg text-text-main selection:bg-neon-teal selection:text-dark-bg`}>
                {/* <Background /> */}
                {children}
            </body>
        </html>
    );
}
