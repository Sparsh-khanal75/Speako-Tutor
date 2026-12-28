/** Splits "Say *bonjour* first" into text and French. Odd entries are French. */
export const splitFrench = (text: string) => text.split("*");

/** The words to say, without the marks used for colour and joined sounds. */
export const plain = (fr: string) => fr.replace(/[[\]]/g, "").replace(/‿/g, " ").replace(/ \| /g, " ");
