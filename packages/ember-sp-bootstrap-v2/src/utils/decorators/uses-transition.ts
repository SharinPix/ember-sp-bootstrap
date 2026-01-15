import { assert } from '@ember/debug';
import type Component from '@glimmer/component';

/**
 * @internal
 */
function arg<S>(
  fadeProperty: string,
): (target: object, property: string) => void {
  assert(
    'You have to provide a fadeProperty for typeClass',
    typeof fadeProperty === 'string',
  );

  return function () {
    return {
      get(this: Component<S>) {
        return this.args[fadeProperty as keyof typeof this.args] !== false;
      },
    };
  };
}

export default arg;
