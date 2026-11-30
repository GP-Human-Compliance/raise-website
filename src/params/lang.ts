import type { ParamMatcher } from "@sveltejs/kit";

// Optional language prefix: /en/... is English, no prefix is German.
export const match: ParamMatcher = (param) => param === "en";
