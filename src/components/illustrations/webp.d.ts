// Vite resolves image imports to a URL (inlined as a data URI in library mode).
declare module "*.webp" {
  const src: string;
  export default src;
}
