/** @type {import('next').NextConfig} */
module.exports = {
  typescript:{ ignoreBuildErrors:true },
  eslint:{ ignoreDuringBuilds:true },
  images:{ remotePatterns:[{protocol:'https',hostname:'images.unsplash.com'}], unoptimized:true },
  experimental:{ optimizePackageImports:['react-icons','framer-motion','recharts'] },
  compress:true, poweredByHeader:false,
}
