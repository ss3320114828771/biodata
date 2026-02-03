import Section from "../components/section";

export default function Services() {
  return (
    <div className="pt-24">
      <Section title="Services" subtitle="What I can build for you.">
        <div className="grid md:grid-cols-3 gap-8">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h3 className="font-bold text-xl">Web Design</h3>
            <p className="text-white/70 mt-2">Modern layouts and UI systems.</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h3 className="font-bold text-xl">UI Animations</h3>
            <p className="text-white/70 mt-2">Smooth transitions and micro-interactions.</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h3 className="font-bold text-xl">Performance</h3>
            <p className="text-white/70 mt-2">Fast, SEO-friendly, and scalable.</p>
          </div>
        </div>
      </Section>
    </div>
  );
}
