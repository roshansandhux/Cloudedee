// What a character looks like. Change these values and you have your own character.

export type HairStyle = "spikes" | "bob" | "short" | "curls" | "beanie" | "cap";
export type Look = {
  jacket: string;
  trousers: string;
  /** second color of the jacket: side stripes, chest band, or none */
  stripe?: string;
  pattern?: "sides" | "band" | "plain";
  shoe?: string;
  sole?: string;
  /** short text on the chest and on the back, for example "7". Leave it out for no number. */
  number?: string;
  /** colored strip on top of the number */
  numberColor?: string;
  /** broad shoulders, narrow waist, big arms */
  strong?: boolean;
  /** hair style and color. No hair = bald. */
  hair?: { style: HairStyle; color: string };
  /** headband with two loose ends, only without hair */
  headband?: string;
  /** eyelashes for the round eyes */
  lashes?: boolean;
  /** color of the phone, needed for hands of the kind "phone" */
  phone?: string;
  /** set by the stage: the card is flipped, so numbers must be drawn the other way round */
  flipped?: boolean;
};

/**
 * Faces with narrow eyes: cool, smirk, closed, strained.
 * Faces with round eyes: smile, happy, cheer, surprised, scared, hurt, sad, angry.
 * Every character can make every face.
 */
export type Face = "cool" | "smirk" | "closed" | "strained" | "smile" | "happy" | "cheer" | "surprised" | "scared" | "hurt" | "sad" | "angry";
export const FACES: Face[] = ["cool", "smirk", "closed", "strained", "smile", "happy", "cheer", "surprised", "scared", "hurt", "sad", "angry"];

/** Three characters to start with. Please make your own. */
export const RUNNER: Look = { jacket: "#e8372c", stripe: "#fff6ea", trousers: "#2f3560", number: "07", numberColor: "#e8372c", headband: "#e8372c" };
export const RIVAL: Look = { jacket: "#6a3fc0", trousers: "#6a3fc0", stripe: "#f7f1ff", number: "3", strong: true, hair: { style: "spikes", color: "#efb63a" } };
export const FRIEND: Look = {
  jacket: "#1fb5ac",
  trousers: "#4a4f7d",
  stripe: "#fff6ea",
  pattern: "band",
  hair: { style: "bob", color: "#33203f" },
  lashes: true,
  phone: "#ff8a1f",
};

export const SHOE = "#f4f1ff";
export const stripeOf = (k: Look) => k.stripe ?? "#fff6ea";
/** The sides that get a stripe: both, or none. */
export const sidesOf = (k: Look): number[] => ((k.pattern ?? "sides") === "sides" ? [-1, 1] : []);
