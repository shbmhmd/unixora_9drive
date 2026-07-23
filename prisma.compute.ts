import { defineComputeConfig } from "@prisma/compute-sdk/config";

export default defineComputeConfig({
  app: {
    name: "9Drive",
    region: "ap-southeast-1",
    framework: "custom",
    httpPort: 4000,
  },
  build: {
    command: "cd backend && npm install && npm run build",
    outputDirectory: "backend/dist",
    entrypoint: "server.js",
  },
});
