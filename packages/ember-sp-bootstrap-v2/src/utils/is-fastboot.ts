import { getOwner } from '@ember/application';

/**
 * Check if the app is running in FastBoot (server-side rendering)
 */
export default function isFastBoot(context: object): boolean {
  const owner = getOwner(context);
  if (!owner) {
    return false;
  }

  const fastboot = owner.lookup('service:fastboot');
  return fastboot ? (fastboot as { isFastBoot: boolean }).isFastBoot : false;
}

