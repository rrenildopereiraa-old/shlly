/** The production origin: Vercel's, when deployed there, else the dev server. */
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const site = {
  name: "shlly",
  description: "Gorgeous code images, fully customizable from the UI.",
  url: host ? `https://${host}` : "http://localhost:3000",
  repo: "https://github.com/rrenildopereiraa/shlly",
  themeColor: { light: "#ffffff", dark: "#09090b" },
};
