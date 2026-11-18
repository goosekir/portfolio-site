export type Game = {
  id: string;
  title: string;
  director: string;
  developer: string;
  year: number;
  description: string;
  image?: string;
};

export const games: Game[] = [
  {
    id: "nier",
    title: "NieR",
    director: "Yoko Taro",
    developer: "Cavia",
    year: 2010,
    description: "an excellent story about a father (or a brother) trying to save their sister (or their daughter) with both stories being canon",
    image: "/images/games/nier.jpg",
  },

  {
    id: "kingdom-hearts",
    title: "Kingdom Hearts",
    director: "Tetsuya Nomura",
    developer: "Squaresoft",
    year: 2002,
    description: "a boy with a keyblade goes on a heartfelt journey with recognizable disney and final fantasy characters all to save his childhood friends, always putting himself in danger for his friends",
  },
  {
    id: "metal-gear",
    title: "Metal Gear",
    director: "Hideo Kojima",
    developer: "Konami",
    year: 1987,
    description: "operation intrude n313, the mission that was meant to result in the death of it's main operative kicked off a 28 year long franchise",
  },

  {
    id: "bloodborne",
    title: "Bloodborne",
    director: "Hidetaka Miyazaki",
    developer: "FromSoftware",
    year: 2015,
    description: "a seemingly simple victorian story about werewolves that turns so much darker, almost horrifyingly dark, and takes some celestial elements, yet primal and animalistic in the final half",
  }
];