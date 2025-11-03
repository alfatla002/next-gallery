/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      // Public buckets or signed URLs will usually come from your Supabase project's storage domain.
      {
        protocol: 'https',
        hostname: '**.supabase.co',
        pathname: '/storage/**'
      },
      {
        protocol: 'https',
        hostname: '**.supabase.in',
        pathname: '/storage/**'
      }
    ]
  }
};

export default nextConfig;
