import { monthlyPicks } from "@/data/monthly-picks";
import { PlaceholderImage } from "./PlaceholderImage";

export function MonthlyPicks() {
  return (
    <section className="bg-[#f7f1e7] px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-5xl">
        <div className="text-center">
          <p className="text-xs tracking-[0.3em] text-accent">THIS MONTH</p>
          <h2 className="mt-4 font-heading text-2xl font-medium sm:text-3xl">
            今月のおすすめ
          </h2>
        </div>
        <div className="mt-14 grid gap-10 sm:grid-cols-3 sm:gap-6">
          {monthlyPicks.map((pick) => (
            <div key={pick.name} className="text-center">
              <div className="relative aspect-square w-full overflow-hidden rounded-sm">
                <PlaceholderImage
                  src={pick.image}
                  alt={pick.name}
                  label="写真準備中"
                />
              </div>
              <h3 className="mt-5 font-heading text-lg font-medium">
                {pick.name}
              </h3>
              <p className="mt-1 text-sm text-accent">{pick.price}</p>
              <p className="mt-3 text-sm leading-relaxed text-foreground/70">
                {pick.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
