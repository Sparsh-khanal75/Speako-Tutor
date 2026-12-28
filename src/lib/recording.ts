/** Where the recording of a piece of French lives. Changing the text needs a new recording. */
export const recording = (text: string) =>
  `/audio/${text
    .toLowerCase()
    .replace(/œ/g, "oe")
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")}.mp3`;
