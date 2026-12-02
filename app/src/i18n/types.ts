/** Locale codes. Add new languages by registering a messages module. */
export type Locale = "fi";

export type Messages = typeof import("./fi").fi;
