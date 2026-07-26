import Header from "@/components/Header";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <div className="mx-auto max-w-6xl px-6 lg:flex lg:gap-12">
      <Header />
      <main className="lg:w-2/3 lg:py-24">
        <About />
        <Projects />
        <Contact />
      </main>
    </div>
  );
}