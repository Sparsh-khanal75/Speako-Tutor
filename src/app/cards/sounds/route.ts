import { cardSounds } from "@/content/sounds";

/** How to say the French on every card. Built once, and fetched when a sitting starts. */
export const GET = () => Response.json(cardSounds());
