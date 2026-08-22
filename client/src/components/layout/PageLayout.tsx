import type { ReactNode } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';

export default function PageLayout({ children }: { children: ReactNode }) {
  return (
    <div className="site-wrapper">
      <Navbar />
      <main className="main-content-area">
        {children}
      </main>
      <Footer />
      <style>{`
        .site-wrapper {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          background: #0b132b;
          color: #f4f1ea;
        }
        .main-content-area {
          flex: 1;
          padding-top: 72px; /* Navbar height */
        }
      `}</style>
    </div>
  );
}
