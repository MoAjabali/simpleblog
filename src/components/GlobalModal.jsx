"use client";

import useStore from '@context/store';
import Modal from './Modal';

export default function GlobalModal() {
  const { modal, closeModal } = useStore();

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
