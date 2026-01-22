import { A, isArray } from '@ember/array';
import { helper } from '@ember/component/helper';

export function bsContains(params /* , hash*/) {
  return isArray(params[0]) ? A(params[0]).includes(params[1]) : false;
}

export default helper(bsContains);
