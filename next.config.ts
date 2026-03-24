import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      "*.glsl": {
        loaders: ["raw-loader", "glslify-loader"],
        as: "*.js",
      },
      "*.vs": {
        loaders: ["raw-loader", "glslify-loader"],
        as: "*.js",
      },
      "*.fs": {
        loaders: ["raw-loader", "glslify-loader"],
        as: "*.js",
      },
      "*.vert": {
        loaders: ["raw-loader", "glslify-loader"],
        as: "*.js",
      },
      "*.frag": {
        loaders: ["raw-loader", "glslify-loader"],
        as: "*.js",
      },
    },
  },
};

export default nextConfig;
