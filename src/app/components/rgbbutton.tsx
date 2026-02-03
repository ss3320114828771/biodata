"use client";

interface Props {
  text: string;
}

export default function RGBButton({ text }: Props) {
  return (
    <button
      className="
        relative px-8 py-3 rounded-xl font-semibold
        bg-size-[300%_300%]
        bg-linear-to-r from-pink-500 via-purple-500 to-blue-500
        animate-rgb
        hover:scale-105 transition-transform
        shadow-lg shadow-pink-500/20
        border border-white/10
      "
    >
      {text}
    </button>
  );
}
