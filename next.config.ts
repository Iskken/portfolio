import createMDX from "@next/mdx";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
};

// Blog posts in src/content/blog are MDX files
const withMDX = createMDX({});

export default withMDX(nextConfig);
