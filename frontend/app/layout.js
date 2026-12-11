import './globals.css';
export const metadata = { title: 'Tanvir Ahammad | Web Developer', description: 'Shopify, Squarespace and MERN developer in Dhaka.' };
export default function Layout({ children }) {
  return <html lang="en" suppressHydrationWarning><head>
    <script dangerouslySetInnerHTML={{ __html: "try{document.documentElement.dataset.theme=localStorage.mode||'dark'}catch(e){}" }} />
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,800&family=Manrope:wght@400;600;700&display=swap" />
  </head><body>{children}</body></html>;
}
