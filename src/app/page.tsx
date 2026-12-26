import { DarkHourIntro } from "@/components/shared/dark-hour-intro";
import { ScrollProgress } from "@/components/shared/scroll-progress";
import { NavPill } from "@/components/shared/nav-pill";
import { ChapterMarquee } from "@/components/shared/chapter-marquee";
import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { CaseStudy } from "@/components/sections/case-study";
import { Projects } from "@/components/sections/projects";
import { Skills } from "@/components/sections/skills";
import { Contact } from "@/components/sections/contact";
import { Footer } from "@/components/shared/footer";

export default function Home() {
  return (
    <>
      <DarkHourIntro />
      <ScrollProgress />
      <NavPill mode="home" />
      <main className="flex-1 w-full relative">
        <Hero />
        <ChapterMarquee
          label="Backend · Systems · Production POS · Self-Hosted Linux"
          tone="accent"
          fast
          className="relative z-[5]"
        />
        <About />
        <CaseStudy />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
