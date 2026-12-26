/** The event the calculator on supplement pages sends when it gives an answer. */
export const CALCULATOR_USE = "calculator_use";

/** The answers it can give, which are the tones in lib/daily-total.ts. */
export const CALCULATOR_RESULTS: Record<string, string> = {
  low: "Not enough",
  fine: "Fine",
  close: "Take care",
  over: "Too much",
};
