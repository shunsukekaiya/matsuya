// 毎月の更新はこの配列を書き換えるだけでOK。
// 写真は public/images/monthly/ に置き、image に "/images/monthly/ファイル名" を指定する。
export type MonthlyPick = {
  name: string;
  price: string;
  description: string;
  image?: string;
};

export const monthlyPicks: MonthlyPick[] = [
  {
    name: "水無月",
    price: "¥380",
    description:
      "ういろうの上に大粒の小豆をあしらった、涼を呼ぶ夏の上生菓子です。",
  },
  {
    name: "朝顔",
    price: "¥420",
    description: "練り切りで表した夏の朝の一輪。ひと口ごとに季節が香ります。",
  },
  {
    name: "葛まんじゅう",
    price: "¥350",
    description:
      "つるりとした喉ごしの葛に、丁寧に炊いた自家製こし餡を包みました。",
  },
];
