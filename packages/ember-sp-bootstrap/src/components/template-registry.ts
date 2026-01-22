import type BsButton from './bs-button';
import type BsModal from './bs-modal';
import type BsModalSimple from './bs-modal-simple';


export default interface Registry {
  BsButton: typeof BsButton;
  BsModal: typeof BsModal;
  BsModalSimple: typeof BsModalSimple;
}