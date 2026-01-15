import { action } from '@ember/object';
import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';
import type {
  Boundary,
  ModifierArguments,
  Options as PopperOptions,
  Padding,
  Placement,
  State,
} from '@popperjs/core';
import type { ArrowModifier } from '@popperjs/core/lib/modifiers/arrow';
import type { FlipModifier } from '@popperjs/core/lib/modifiers/flip';
import type { PreventOverflowModifier } from '@popperjs/core/lib/modifiers/preventOverflow';

import arg from '../../utils/decorators/arg.ts';


export interface ContextualHelpElementSignature {
  Args: {
    autoPlacement?: boolean;
    placement?: Placement;
    viewportElement?: Boundary;
    viewportPadding?: Padding;
  };
}

/**
 Internal (abstract) component for contextual help markup. Should not be used directly.

 @class ContextualHelpElement
 @namespace Components
 @extends Glimmer.Component
 @private
 */
export default class ContextualHelpElement<
  Signature extends ContextualHelpElementSignature,
> extends Component<Signature> {
  // eslint-disable-next-line ember/no-tracked-properties-from-args
@tracked
  actualPlacement?: Placement = this.args.placement;
/**
   * @property autoPlacement
   * @type boolean
   * @default true
   * @public
   */
@tracked popperElement: HTMLElement | null = null;
/**
   * @property arrowClass
   * @private
   */
arrowClass = 'arrow';
/**
   * @property fade
   * @type boolean
   * @default true
   * @public
   */
@arg
  fade = true;
/**
   * Take a padding into account for keeping the tooltip/popover within the bounds of the element given by `viewportElement`.
   *
   * @property viewportPadding
   * @type number
   * @default 0
   * @public
   */
offset = [0, 0];
/**
   * @property placement
   * @type string
   * @default 'top'
   * @public
   */
  @arg
  placement: Placement = 'top';

  // `actualPlacement` is initialized with `@placement` and updated by Popper
  // through the `updatePlacement` method which is bound to Popper's
  // `onFirstUpdate` hook.
  //
  // The options passed to Popper are autotracked. And Ember Popper Modifier
  // updates Popper with the new options whenever they change.
  //
  // `actualPlacement` is not updated when `@placement` changes and Popper's
  // `onFirstUpdate` hook does not run. It is unclear if that situation can
  // ever happen. But in case we get a bug report related to layout issues
  // when `@placement` argument changed after initial rendering, it may be
  // related.
  //
  
  

  


  

  

/**
   * The DOM element of the viewport element.
   *
   * @property viewportElement
   * @type object
   * @public
   */
placementClassPrefix = '';


/**
   * @property showHelp
   * @type boolean
   * @default false
   * @public
   */
  @arg
  showHelp = false;

  /**
   * If true component will render in place, rather than be wormholed.
   *
   * @property renderInPlace
   * @type boolean
   * @default true
   * @public
   */

  /**
   * Which element to align to
   *
   * @property popperTarget
   * @type {string|HTMLElement}
   * @public
   */

  

  

  

  
  



  get actualPlacementClass() {
    let ending: string | undefined = this.actualPlacement;


      if (ending === 'right') {
        ending = 'end';
      }

      if (ending === 'left') {
        ending = 'start';
      }

    return this.placementClassPrefix + ending;
  }
/**
   * popper.js modifier config
   *
   * @property popperModifiers
   * @type {object}
   * @private
   */
  get popperOptions() {
    const options: PopperOptions = {
      placement: this.placement,
      // Popper's `onFirstUpdate` hook only runs when Popper positioned the element
      // the first time. But not when it updates that position later. This may lead
      // to `actualPlacement` property getting out of sync. It is unclear if this
      // leads to any actual bugs. But we should investigate it as a potential root
      // cause when we get a bug report related to placement of popovers or tooltips.
      onFirstUpdate: this.updatePlacement,
      modifiers: [],
      strategy: 'absolute',
    };

    // We need popperElement, so we wait for this getter to recompute once it's available
    if (!this.popperElement) {
      return options;
    }

    options.modifiers = [
      {
        name: 'arrow',
        options: {
          element: this.popperElement.querySelector(`.${this.arrowClass}`),
          padding: 4,
        },
      } as ArrowModifier,
      {
        name: 'offset',
        options: {
          offset: this.offset,
        },
      },
      {
        name: 'preventOverflow',
        enabled: this.args.autoPlacement,
        options: {
          boundary: this.args.viewportElement,
          padding: this.args.viewportPadding,
        },
      } as PreventOverflowModifier,
      {
        name: 'flip',
        enabled: this.args.autoPlacement,
      } as FlipModifier,
      {
        name: 'onChange',
        enabled: true,
        phase: 'afterWrite',
        fn: this.updatePlacement,
      },
    ];

    return options;
  }

  

  @action
  updatePlacement(state: Partial<State> | ModifierArguments<object>) {
    // normalize argument
    const normalizedState: Partial<State> | ModifierArguments<object> =
      'state' in state ? state.state : state;

    if (this.actualPlacement === normalizedState.placement) {
      return;
    }
    this.actualPlacement = normalizedState.placement;
  }
}