// Plain JavaScript (not TypeScript) so it loads on build hosts where Next.js
// must fall back to its WebAssembly compiler, such as Hostinger's Node.js builds.
/** @type {import('next').NextConfig} */
const config={images:{unoptimized:true},trailingSlash:true,outputFileTracingIncludes:{'/*':['./i18n/catalogues/*.json']}};
export default config;
