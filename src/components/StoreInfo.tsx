const ADDRESS = "千葉県松戸市馬橋1969-3";
const MAP_QUERY = encodeURIComponent(`菓匠松屋 ${ADDRESS}`);

export function StoreInfo() {
  return (
    <section className="px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-5xl">
        <div className="text-center">
          <p className="text-xs tracking-[0.3em] text-accent">ACCESS</p>
          <h2 className="mt-4 font-heading text-2xl font-medium sm:text-3xl">
            店舗情報・アクセス
          </h2>
        </div>

        <div className="mt-14 grid gap-10 sm:grid-cols-2 sm:gap-16">
          <dl className="space-y-6 text-sm leading-relaxed sm:text-base">
            <div>
              <dt className="text-xs tracking-widest text-foreground/50">
                住所
              </dt>
              <dd className="mt-1">〒271-0051 {ADDRESS}</dd>
            </div>
            <div>
              <dt className="text-xs tracking-widest text-foreground/50">
                営業時間
              </dt>
              <dd className="mt-1">準備中（確定次第更新します）</dd>
            </div>
            <div>
              <dt className="text-xs tracking-widest text-foreground/50">
                定休日
              </dt>
              <dd className="mt-1">準備中（確定次第更新します）</dd>
            </div>
            <div>
              <dt className="text-xs tracking-widest text-foreground/50">
                電話番号
              </dt>
              <dd className="mt-1">準備中（確定次第更新します）</dd>
            </div>
            <div>
              <dt className="text-xs tracking-widest text-foreground/50">
                駐車場
              </dt>
              <dd className="mt-1">
                専用駐車場はございません。近隣のコインパーキングをご利用ください。ベビーカーでもご来店いただけます。
              </dd>
            </div>
          </dl>

          <div className="aspect-[4/3] w-full overflow-hidden rounded-sm">
            <iframe
              title="菓匠松屋 地図"
              src={`https://www.google.com/maps?q=${MAP_QUERY}&output=embed`}
              className="h-full min-h-[280px] w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
