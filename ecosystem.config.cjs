// eslint-disable-next-line @typescript-eslint/no-require-imports
module.exports = {
  apps: [
    {
      name: "nyomanrental@staging@3004",
      port: "3004",
      script: "node_modules/next/dist/bin/next",
      args: "start",
    },
  ],
};
