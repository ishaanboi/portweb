/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Blog is hidden for now
  async redirects() {
    return [{ source: "/blogs/:path*", destination: "/", permanent: false }];
  },
  eslint: {
    ignoreDuringBuilds: true
  }
};

export default nextConfig;
