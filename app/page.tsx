import Navbar from '@/components/sections/Navbar';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Signatures from '@/components/sections/Signatures';
import Menu from '@/components/sections/Menu';
import Experience from '@/components/sections/Experience';
import Testimonials from '@/components/sections/Testimonials';
import Visit from '@/components/sections/Visit';
import Footer from '@/components/sections/Footer';

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <About />
      <Signatures />
      <Menu />
      <Experience />
      <Testimonials />
      <Visit />
      <Footer />
    </main>
  );
}
