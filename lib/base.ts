// The site is served from the domain root locally and from a sub-path on GitHub Pages
// (NEXT_PUBLIC_BASE_PATH=/voskel, set by the deploy workflow). The pages use plain links and
// plain files in public/, so every root-absolute path goes through url().
export const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const url = (path: string) => base + path;
