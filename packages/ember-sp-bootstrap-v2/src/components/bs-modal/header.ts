/**
 *
 * Modal header element used within [Components.Modal](Components.Modal.html) components. See there for examples.
 *
 * @class ModalHeader
 * @namespace Components
 * @extends Glimmer.Component
 * @public
 */

/**
 * Show a close button (x icon)
 *
 * @property closeButton
 * @type boolean
 * @default true
 * @public
 */

/**
 * The title to display in the modal header
 *
 * @property title
 * @type string
 * @default null
 * @public
 */

/**
 * @property titleComponent
 * @type {String}
 * @private
 */

/**
 * @property closeComponent
 * @type {String}
 * @private
 */

/**
 * @event onClose
 * @public
 */
import templateOnly from '@ember/component/template-only';
import type { ComponentLike } from '@glint/template';

import type { CloseSignature } from './header/close';
import type { TitleSignature } from './header/title';

export interface HeaderSignature {
  Args: {
    closeButton?: boolean;
    closeComponent?: ComponentLike<CloseSignature>;
    onClose?: () => void;
    title?: string;
    titleComponent?: ComponentLike<TitleSignature>;
  };
  Blocks: {
    default: [
      {
        close: ComponentLike<CloseSignature>;
        title: ComponentLike<TitleSignature>;
      },
    ];
  };
  Element: HTMLDivElement;
}

export default templateOnly<HeaderSignature>();
