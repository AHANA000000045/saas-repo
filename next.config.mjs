/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  // ✅ Directly expose backend API base URL for your frontend
  env: {
    API: "http://localhost:3000/api",   // 👈 change 3000 to 3005 if your app runs on 3005
  },
};

export default nextConfig;
