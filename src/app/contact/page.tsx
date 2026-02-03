import Section from "../components/section";
import RGBButton from "../components/rgbbutton";

export default function Contact() {
  return (
    <div className="pt-24">
      <Section title="Contact" subtitle="Let’s build something amazing together.">
        <div className="grid md:grid-cols-2 gap-8">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-8">
            <p className="text-white/70 mb-4">
              Email: <span className="text-white font-semibold">sajid@example.com</span>
            </p>
            <p className="text-white/70">
              Message me for modern UI development, animations, and performance optimization.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-8">
            <form className="space-y-4">
              <input
                className="w-full rounded-xl bg-white/5 border border-white/10 p-3"
                placeholder="Your name"
                aria-label="Your name"
              />
              <input
                className="w-full rounded-xl bg-white/5 border border-white/10 p-3"
                placeholder="Your email"
                aria-label="Your email"
              />
              <textarea
                className="w-full rounded-xl bg-white/5 border border-white/10 p-3"
                placeholder="Your message"
                aria-label="Your message"
                rows={4}
              />
              <RGBButton text="Send Message" />
            </form>
          </div>
        </div>
      </Section>
    </div>
  );
}
