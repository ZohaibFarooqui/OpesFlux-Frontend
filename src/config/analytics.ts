// Which analytics tools are switched on. The cookie banner and the privacy page
// both read this file, so the policy always matches what the site loads.
//
// Both values are public (they appear in the page's script tags).
// - Plausible: NEXT_PUBLIC_PLAUSIBLE_DOMAIN (paid service; set in Vercel).
// - Microsoft Clarity (free heatmaps and session recordings): paste the project
//   ID from clarity.microsoft.com > Settings > Overview below, or set
//   NEXT_PUBLIC_CLARITY_ID in Vercel.
const CLARITY_PROJECT_ID = "zt0xzfi8l3";

export const PLAUSIBLE_DOMAIN = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN || "";
export const CLARITY_ID = process.env.NEXT_PUBLIC_CLARITY_ID || CLARITY_PROJECT_ID;
