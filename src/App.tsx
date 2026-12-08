import { MotionConfig } from "framer-motion";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { MarqueeStrip } from "@/components/MarqueeStrip";
import { Projects } from "@/components/Projects";
import { ProcessStrip } from "@/components/ProcessStrip";
import { Stack } from "@/components/Stack";
import { Footer } from "@/components/Footer";
import { FloatingDock } from "@/components/FloatingDock";

const App = () => (
  <ThemeProvider>
    <MotionConfig reducedMotion="user">
      <Navbar />
      <main>
        <Hero />
        <MarqueeStrip />
        <Projects />
        <ProcessStrip />
        <Stack />
      </main>
      <Footer />
      <FloatingDock />
    </MotionConfig>
  </ThemeProvider>
);

export default App;
