import Image from "next/image";
import RGBButton from "./components/rgbbutton";
import Section from "./components/section";

export default function Home() {
  return (
    <div className="pt-24">
      <section className="grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h1 className="text-5xl md:text-6xl font-extrabold mb-6">
            Modern. Animated. Professional.
          </h1>
          <p className="text-white/70 mb-8">
            Premium multi-page portfolio built with Next.js, Tailwind CSS & TypeScript.
          </p>
          <RGBButton text="Explore More" />
        </div>

        <div className="rounded-3xl overflow-hidden border border-white/10 shadow-lg">
          <Image
            src="/sajid.jpeg"
            alt="Sajid"
            width={800}
            height={600}
            className="object-cover"
          />
        </div>
      </section>

      <Section
        title="Featured Work"
        subtitle="Modern UI components with smooth micro-interactions."
      >
        <div className="grid md:grid-cols-3 gap-8">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h3 className="font-bold text-xl">RGB Animations</h3>
            <p className="text-white/70 mt-2">Color shifting gradients and glow effects.</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h3 className="font-bold text-xl">Responsive Layout</h3>
            <p className="text-white/70 mt-2">Looks perfect on mobile, tablet, and desktop.</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h3 className="font-bold text-xl">Dark & Light Mode</h3>
            <p className="text-white/70 mt-2">Built without extra packages.</p>
          </div>
        </div>
      </Section>
    </div>
  );
}
