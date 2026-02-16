import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import About from "@/components/About";
import Works from "@/components/Works";
import Tech from "@/components/Tech";


export default function Home() {
  return (
    <main className="relative z-0 bg-primary w-full overflow-hidden">
      <div className="bg-hero-pattern bg-cover bg-no-repeat bg-center">
        <Navbar />
        <Hero />
      </div>
      <About />
      <Tech />
      <Works />

      {/* Contact Section Placeholder if needed */}
      <div className="relative z-0">
        {/* <Contact /> */}
      </div>
    </main>
  );
}
