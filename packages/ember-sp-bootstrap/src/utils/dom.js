/*
 * Implement some helpers methods for interacting with the DOM,
 * be it Fastboot's SimpleDOM or the browser's version.
 */

import { getOwner } from '@ember/application';

const WORMHOLE_ID = 'ember-sp-bootstrap-wormhole';

/**
 * Get the destination element for wormhole rendering.
 * This element should exist in the DOM with id="ember-sp-bootstrap-wormhole"
 */
export function getDestinationElement(context) {
  // Try standard document.getElementById first (works in browser)
  if (typeof document !== 'undefined') {
    const element = document.getElementById(WORMHOLE_ID);
    if (element) {
      return element;
    }
  }

  // Fallback: try to find in shadow DOM or via owner
  
  const owner = getOwner(context);

  if (owner?.rootElement?.querySelector) {
    return owner.rootElement.querySelector(`#${WORMHOLE_ID}`);
  }

  return null;
}
