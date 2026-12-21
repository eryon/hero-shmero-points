import { run } from './settings-v2.mjs';

export async function applyMigrations() {
  return Promise.allSettled([run()]);
}
