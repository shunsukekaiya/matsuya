import { PlaceholderImage } from "./PlaceholderImage";

export function Hero() {
  return (
    <section className="relative flex h-[100svh] min-h-[560px] w-full items-end sm:items-center">
      <div className="absolute inset-0">
        <video
          className="h-full w-full object-cover motion-reduce:hidden"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        >
          <source src="/videos/hero.mp4" type="video/mp4" />
        </video>
        <div className="hidden h-full w-full motion-reduce:block">
          <PlaceholderImage alt="菓匠松屋の店先" label="メインビジュアル準備中" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-black/0" />
      </div>
      <div className="relative z-10 w-full px-6 pb-14 sm:px-12 sm:pb-0">
        <p className="text-xs tracking-[0.3em] text-white/80">
          KASHOU MATSUYA
        </p>
        <h1 className="mt-4 font-heading text-4xl font-medium tracking-wide text-white sm:text-6xl">
          菓匠 松屋
        </h1>
        <p className="mt-5 max-w-md text-sm leading-relaxed text-white/90 sm:text-base">
          季節がひとひら、指先に。松戸・馬橋で手仕事を守る和菓子の店。
        </p>
      </div>
    </section>
  );
}
