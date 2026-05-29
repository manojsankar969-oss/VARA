import { BookingProvider } from './context/BookingContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { BentoGrid } from './components/BentoGrid';
import { ExperienceSection } from './components/ExperienceSection';
import { RoomShowcase } from './components/RoomShowcase';
import { Facilities } from './components/Facilities';
import { Gallery } from './components/Gallery';
import { Statistics } from './components/Statistics';
import { Testimonials } from './components/Testimonials';
import { MapSection } from './components/MapSection';
import { FAQ } from './components/FAQ';
import { ContactForm } from './components/ContactForm';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';

function App() {
  return (
    <BookingProvider>
      <div className="relative min-h-screen bg-primary-bg text-white font-sans overflow-x-hidden">
        {/* Global ambient background glow layers */}
        <div className="absolute top-[10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-accent-gold/5 blur-[120px] pointer-events-none z-0 animate-pulse-slow" />
        <div className="absolute top-[40%] right-[-10%] w-[600px] h-[600px] rounded-full bg-accent-gold/[0.03] blur-[140px] pointer-events-none z-0 animate-pulse-slow" style={{ animationDelay: '2s' }} />
        <div className="absolute bottom-[20%] left-[-5%] w-[450px] h-[450px] rounded-full bg-accent-gold/5 blur-[110px] pointer-events-none z-0 animate-pulse-slow" style={{ animationDelay: '1s' }} />

        {/* Dynamic Sticky Glass Navbar */}
        <Navbar />

        {/* Main Content Layout */}
        <main className="relative z-10">
          {/* Section 2: Full Screen Hero */}
          <Hero />

          {/* Section 3: Bento Grid Advantages */}
          <BentoGrid />

          {/* Section 4: Storytelling Co-Living Experience */}
          <ExperienceSection />

          {/* Section 5: Room Showcase */}
          <RoomShowcase />

          {/* Section 6: Facilities Grid */}
          <Facilities />

          {/* Section 7: Masonry Photo Gallery */}
          <Gallery />

          {/* Section 8: Scroll Counters */}
          <Statistics />

          {/* Section 9: Testimonials Slider */}
          <Testimonials />

          {/* Section 10: Location & Map Integration */}
          <MapSection />

          {/* Section 11: Modern FAQ Accordion */}
          <FAQ />

          {/* Section 12: Lead Contact Form */}
          <ContactForm />

          {/* Section 13: Final Call to Action */}
          <FinalCTA />
        </main>

        {/* Section 14: Dark Luxury Footer */}
        <Footer />
      </div>
    </BookingProvider>
  );
}

export default App;
