import Image from "next/image";

type PlaceholderImageProps = {
  src?: string;
  alt: string;
  label: string;
};

export function PlaceholderImage({ src, alt, label }: PlaceholderImageProps) {
  if (src) {
    return <Image src={src} alt={alt} fill className="object-cover" />;
  }

  return (
    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#efe1cb] via-[#f6eee0] to-[#e6d2b3]">
      <span className="rounded-full border border-accent/30 px-4 py-1.5 text-xs tracking-widest text-accent/70">
        {label}
      </span>
    </div>
  );
}
