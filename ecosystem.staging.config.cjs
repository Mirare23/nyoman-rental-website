// eslint-disable-next-line @typescript-eslint/no-require-imports
module.exports = {
  apps: [
    {
      name: "nyomanrental@staging@3003",
      port: "3003",
      script: "node_modules/next/dist/bin/next",
      args: "start",
    },
  ],
};
