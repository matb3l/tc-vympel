import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { CallbackDock } from '@/components/layout/CallbackDock';

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
      <CallbackDock />
    </>
  );
}