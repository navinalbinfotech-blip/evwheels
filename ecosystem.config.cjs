module.exports = {
  apps: [
    {
      name: "evwheelz-web",
      script: "node_modules/next/dist/bin/next",
      args: "start -p 3000",
      cwd: "/var/www/evwheelz",
      instances: 1,
      exec_mode: "fork",
      max_memory_restart: "650M",
      time: true,
      env: {
        NODE_ENV: "production",
        PORT: "3000"
      }
    }
  ]
};
