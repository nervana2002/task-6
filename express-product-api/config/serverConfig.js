export function loadServerConfig() {
  return {
    port: process.env.PORT || 3050,
  };
}
