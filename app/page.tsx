import Hero from './components/sections/Hero';
import MarqueeStrip from './components/MarqueeStrip';
import StatsStrip from './components/sections/StatsStrip';
import About from './components/sections/About';
import Skills from './components/sections/Skills';
import TechStack from './components/sections/TechStack';
import Experience from './components/sections/Experience';
import Teaching from './components/sections/Teaching';
import Work from './components/sections/Work';
import Process from './components/sections/Process';
import Services from './components/sections/Services';
import Testimonials from './components/sections/Testimonials';
import Contact from './components/sections/Contact';
import SectionDivider from './components/SectionDivider';

export default function Page() {
    return (
        <main>
            <Hero />
            <MarqueeStrip kind="stack" />
            <StatsStrip />
            <Teaching />
            <About />
            <SectionDivider label="building since 2023" />
            <Skills />
            <TechStack />
            <Experience />
            <MarqueeStrip kind="services" />
            <Work />
            <Process />
            <Services />
            <Testimonials />
            <Contact />
        </main>
    );
}
