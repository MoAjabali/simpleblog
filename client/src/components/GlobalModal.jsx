"use client";

import useStore from '@context/store';
import Modal from './Modal';

export default function GlobalModal() {
  const modal = useStore((state) => state.modal);
  const closeModal = useStore((state) => state.closeModal);

  return (
    <Modal
      isOpen={modal.isOpen}
      onClose={closeModal}
      title={modal.title}
      footer={modal.footer}
    >
      {modal.content}
    </Modal>
  );
}
