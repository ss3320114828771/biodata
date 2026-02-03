import Card from "../components/card";
import Section from "../components/section";

export default function Gallery() {
  return (
    <div className="pt-24">
      <Section title="Gallery" subtitle="Optimized images using Next.js Image component.">
        <div className="grid md:grid-cols-3 gap-8">
          <Card
            title="Creative Shot"
            description="High-quality image with modern styling."
            image="/sajid.jpeg"
          />
          <Card
            title="Professional Look"
            description="Premium portrait layout."
            image="/sajid.jpeg"
          />
          <Card
            title="Modern Style"
            description="Stylish, clean, and minimal."
            image="/sajid.jpeg"
          />
        </div>
      </Section>
    </div>
  );
}
