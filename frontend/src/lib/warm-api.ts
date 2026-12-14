import { publicEnv } from '@/config/env';

let hasStarted = false;

/**
 * The free API host sleeps when idle and takes up to a minute to wake. Calling it as soon as the
 * app opens lets it wake while the person reads or types, instead of after they press a button.
 */
export function warmApi(): void {
  if (hasStarted) return;
  hasStarted = true;
  fetch(`${publicEnv.apiUrl}/health`, { method: 'GET' }).catch(() => undefined);
}
