/** The production origin: Vercel's, when deployed there, else the dev server. */
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const site = {
  name: "shlly",
  description: "Code images from the terminal, for people and AI agents.",
  url: host ? `https://${host}` : "http://localhost:3000",
  repo: "https://github.com/rrenildopereiraa/shlly",
  themeColor: { light: "#ffffff", dark: "#09090b" },
};
