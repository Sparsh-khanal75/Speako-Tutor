import { useSyncExternalStore } from "react";
import { localDay } from "./progress";

const never = () => () => {};

/** Null on the server, which doesn't know the learner's time zone. */
export const useToday = () => useSyncExternalStore(never, () => localDay(new Date()), () => null);
