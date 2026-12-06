/** @type {import('next').NextConfig} */
const nextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // L'hébergement Hostinger ne peut pas charger « sharp » (glibc trop ancienne) :
  // les images sont servies telles quelles (elles sont déjà compressées dans /public/images).
  images: { unoptimized: true },
};

export default nextConfig;
