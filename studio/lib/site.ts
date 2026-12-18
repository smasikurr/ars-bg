const deploymentUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000")

export const SITE = {
  name: "ARS-BG-PRO",
  url: deploymentUrl,
  title: "ARS-BG-PRO · Procedural Gradient, Motion Background & Stock Video Studio",
  description:
    "Generate commercial-grade 4K seamless looping video backgrounds, 8K ultra stills, and 1-click bulk stock packs for Adobe Stock and Shutterstock with zero duplicate guarantee.",
  repo: "https://github.com/smasikurr/ars-bg",
  author: { name: "ARS & Antigravity", url: "", x: "" },
}
