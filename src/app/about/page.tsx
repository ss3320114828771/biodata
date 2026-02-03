import Section from "../components/section";

export default function About() {
  return (
    <div className="pt-24">
      <Section title="About Me" subtitle="Clean, modern, and professional UI development.">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-8">
          <p className="text-white/70">
            I build premium web experiences using Next.js, Tailwind CSS, and TypeScript.
            Focused on performance, accessibility, and modern design systems.
          </p>
        </div>
      </Section>
    </div>
  );
}
