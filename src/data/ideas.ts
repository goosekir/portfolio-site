export type ProjectIdea = {
  id: string;
  title: string;
  description: string;
  category: "app" | "recompilation" | "mod" | "port" | "original game";
  status: "concept" | "experimenting" | "in-development";
}

export const ideas: ProjectIdea[] = [
  {
    id: "backloggd-2.0",
    title: "backloggd 2.0",
    description: 
    "better version of backloggd",
    category: "app",
    status: "concept",
  },

  {
    id: "revival-hub-la-2.0",
    title: "revival hub la 2.0",
    description: 
    "i feel the site could be so much better, first of all make it an app so people can easily download it, allow users to put events into calendar, save events, etc, thinking of expanding this with concerts as AXS and Ticketmaster saving is dogshit, and the websites that aggregate them all into one have their own bugs, but #we'llsee, have some work from my brother about it",
    category: "app",
    status: "concept",
  },

  {
    id: "pager",
    title: "pager",
    description: 
    "windows ios messaging app so windows users with iPhones have similar functionality to mac users with iPhones",
    category: "app",
    status: "concept",
  },

  {
    id: "skies-of-arcadia-recomp",
    title: "skies of arcadia recomp/remaster",
    description: 
    "people on forum boards have been trying to do it for years and they never completed it, i feel it's a revolutionary rpg, and it could be made faster, moves deal more damage and enemies have more of a health pool to capture that classic 999 damage proc feel, and maybe even adding new features that are in modern rpg's like speeding up dialogue, auto killing enemies who are higher level than you, and increased mobility, and additional skins for the cast",
    category: "recompilation",
    status: "concept",
  },

  {
    id: "unknown-skating-game",
    title: "untitled skating game",
    description: 
    "modern skating games have been trying to recapture the feel of skate 2 and skate 3, and I want to try to do that, as gen z, we've incoporated so much from previous generations so all of it can be used, and i want it to feel like a classic skating game as you're going around the world, on the same line as bomb rush cyberfunk, but with the combat of hi-fi-rush/dmc, i think dmc has one of the best combat systems in gaming and emotive attacks, with flashes of color could be really cool, i only have a loose idea for it, but i don't want it to be corny frutiger aero nostalgia slop, i want it to feel fresh and fun, like you're playing those old skate games at the time, maybe have the ability to import your playlists or connect spotify, something to that effect. people replay spiderman just to swing around and listen to songs on spotify synced up with their swinging, and I play bomb rush cyberfunk even after 100 percenting the game for the exact reason of it being a good game to play music with, the mod that adds spotify support is the highest downloaded mod on nexus mods.",
    category: "original game",
    status: "concept",
  },

  {
    id: "unknown-deadlock-like-game",
    title: "unknown deadlock like game",
    description:
    "i think games like deadlock are really interesting as even people who don't play it know it because of how convoluted it is and how many genres are mashed up. i want to do something like that ideally, and I want to make sure it's not in a corny way, ideally it's a single player/co-op pve game with various different elements.",
    category: "original game", 
    status: "concept",
  },

  {
    id: "unknown-kingdom-hearts-bbs-mod",
    title: "unknown kingdom hearts bbs mod",
    description:
    "there was a controversy recently of someone doing a khbbs combat overhaul mod, and it was evident the mod was vibecoded, and the person didn't even finish one playthrough of the game. I want to make the physics and combat like that of kh2, in terms of speed, flashiness and lack of floatiness, make bosses like the mysterious figure even harder with the buffs the player has been given, retire the command deck system in favor of a kh2 style battle menu themed from each world, kh3 already has command decks for most of the bbs worlds, so i'll probably import them from there, and try to fix the floatiness of the combat and make it faster. kh2 in my eyes is a coveted game combat wise, it's really easy and straightforward on standard, but you can find so much technique and new styles of play which can make critical almost like standard mode, it's fast, it's flashy, and it's easy to pick up. it's like a kid's version of devil may cry's combat, not in a reductive way, but in a less-of-a-barrier-of-entry type way.",
    category: "mod", 
    status: "concept",
  },

  {
    id: "kingdom-hearts-days-recoded-remaster",
    title: "kingdom-hearts 358/2 days and re:coded upscaling and redesign",
    description:
    "re:coded and days are stuck as cutscenes on modern consoles and stuck on the 3ds, if they were able to import twewy from the 3ds to the switch, i should be able to do something similar for both of these games on modern consoles/pc and make it run at 60fps, 4k, and maybe fix up some gripes with 358/2 days like the repetitive mission mode and make it a little less boring, along with nerfing annoying bossfights and making the combat less floaty.",
    category: "port", 
    status: "concept",
  }
];

