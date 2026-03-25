import { create } from 'zustand'

const useStore = create((set) => ({
    user: null,
    setUser: (user) => set({ user }),
    clearAuth: () => set({ user: null }),

    modal: {
        isOpen: false,
        title: "",
        content: null,
        footer: null,
    },
    openModal: ({ title, content, footer }) => set({ 
        modal: { isOpen: true, title, content, footer } 
    }),
    closeModal: () => set((state) => ({ 
        modal: { ...state.modal, isOpen: false } 
    })),
}))

export default useStore;