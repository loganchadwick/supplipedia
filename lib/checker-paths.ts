/** No catalog data here, so the client bundle can import it. */
export const CHECKER_PATH = "/supplement-interaction-checker";

/** The checker on its own, for other sites to show in a frame. */
export const EMBED_PATH = "/embed/interaction-checker";

/** Where site owners copy the code. */
export const EMBED_PAGE_PATH = `${CHECKER_PATH}/add-to-your-site`;

/** Marks visits that came from a checker on another site. */
export const EMBED_SOURCE = "?utm_source=checker-embed";
