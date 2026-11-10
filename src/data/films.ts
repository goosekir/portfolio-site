export type Film = {
  id: string;
  title: string;
  director: string;
  year: number;
  review?: string;
};

export const films: Film[] = [
  {
    id: "chungking-express",
    title: "Chungking Express",
    director: "Wong Kar-wai",
    year: 1994,
    review: `This is the first paragraph of my review.
            It introduces my thoughts on the film.

            This is the second paragraph.
            It develops those thoughts further.

            This is the final paragraph.
            It brings everything together.`,
  },

  {
    id: "i-saw-the-tv-glow",
    title: "I Saw the TV Glow",
    director: "Jane Schoenbrun",
    year: 2024,
  },
  {
    id: "all-that-jazz",
    title: "All That Jazz",
    director: "Bob Fosse",
    year: 1979,
  },
];