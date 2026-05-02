import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Yogesh Kumar — Senior .NET Developer',
  description:
    'Senior .NET Developer & Enterprise App Architect based in New Delhi. Specializing in ASP.NET Core, Web APIs, SQL Server optimization, and intelligent automation with Playwright.',
  keywords: [
    '.NET Developer','ASP.NET Core','C#','Web API','SQL Server','Blazor','React',
    'Next.js','Enterprise Applications','Automation','Playwright','Full-Stack Developer',
  ],
  authors: [{ name: 'Yogesh Kumar' }],
  openGraph: {
    title: 'Yogesh Kumar — Senior .NET Developer',
    description: 'Building scalable enterprise applications & intelligent automation systems.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" style={{ scrollBehavior: 'smooth' }}>
      <head>
        {/* Google Fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;600;700;800&family=DM+Sans:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
        {/* Font Awesome */}
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css"
        />
      </head>
      <body className="noise">{children}</body>
    </html>
  );
}
