export default function Footer() {
  return (
    <footer className="py-8 mt-12 border-t border-white/10">
      <div className="max-w-6xl mx-auto px-6 md:px-10 text-white/60 text-sm">
        © {new Date().getFullYear()} Sajid • Modern Portfolio UI
      </div>
    </footer>
  );
}
