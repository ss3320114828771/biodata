"use client";

import Image from "next/image";

interface Props {
  title: string;
  description: string;
  image: string;
}

export default function Card({ title, description, image }: Props) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur p-6 hover:scale-105 transition transform shadow-lg">
      <div className="relative h-44 rounded-xl overflow-hidden">
        <Image src={image} alt={title} fill className="object-cover" />
      </div>
      <h3 className="mt-4 font-bold text-xl">{title}</h3>
      <p className="text-white/70 mt-2">{description}</p>
    </div>
  );
}
