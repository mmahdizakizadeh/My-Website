import { SiteProvider } from "./context/SiteContext";
import {
  About,
  Articles,
  Contact,
  Experience,
  Footer,
  MainLayout,
  Hero,
  NamePlate,
  Philosophy,
  Projects,
  RevealEffects,
} from "./components/SiteComponents";

function Portfolio() {
  return (
    <>
      <MainLayout>
        <main>
          <NamePlate />
          <Hero />
          <Philosophy />
          <About />
          <Experience />
          <Projects />
          <Articles />
          <Contact />
        </main>
      </MainLayout>
      <Footer />
      <RevealEffects />
    </>
  );
}

export default function App() {
  return (
    <SiteProvider>
      <Portfolio />
    </SiteProvider>
  );
}
