if (!process.env.npm_config_user_agent?.startsWith('pnpm/')) {
  console.error('This project uses pnpm. Run pnpm install or pnpm dev instead.');
  process.exit(1);
}
