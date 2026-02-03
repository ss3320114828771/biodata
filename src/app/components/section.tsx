interface Props {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}

export default function Section({ title, subtitle, children }: Props) {
  return (
    <section className="my-14">
      <div className="mb-6">
        <h2 className="text-3xl font-bold">{title}</h2>
        <p className="text-white/70 mt-2">{subtitle}</p>
      </div>
      {children}
    </section>
  );
}
