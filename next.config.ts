import createMDX from "@next/mdx";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  pageExtensions: ["js", "jsx", "md", "mdx", "ts", "tsx"],
  images: {
    // Product screenshots carry 10px UI text, which the default quality of 75 turns to mush.
    qualities: [75, 92],
  },
};

export default createMDX()(nextConfig);
