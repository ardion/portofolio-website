import Hero from '@/components/sections/Hero';
import Stats from '@/components/sections/Stats';
import About from '@/components/sections/About';
import Experience from '@/components/sections/Experience';
import AndroidProjects from '@/components/sections/AndroidProjects';
import WebProjects from '@/components/sections/WebProjects';
import Skills from '@/components/sections/Skills';
import ResumeCTA from '@/components/sections/ResumeCTA';
import Contact from '@/components/sections/Contact';

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      {/* 1. Hero Section */}
      <Hero />

      {/* 2. Quick Key Stats */}
      <Stats />

      {/* 3. About Section */}
      <About />

      {/* 4. Experience Timeline */}
      <Experience />

      {/* 5. Featured Android Projects */}
      <AndroidProjects />

      {/* 6. Beyond Android: Web & Backend Projects */}
      <WebProjects />

      {/* 9. Categorized Skills Matrix */}
      <Skills />

      {/* 10. Resume Download Banner */}
      <ResumeCTA />

      {/* 11. Contact & Opportunities */}
      <Contact />
    </div>
  );
}
