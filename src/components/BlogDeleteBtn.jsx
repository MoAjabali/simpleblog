"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter, usePathname } from "next/navigation";
import { toast } from "sonner";
import { API_ENDPOINTS } from "@config/api";
import useStore from "@context/store";

export function BlogDeleteBtn({ id, token }) {
    const openModal = useStore((state) => state.openModal);
    const closeModal = useStore((state) => state.closeModal);
    const queryClient = useQueryClient();
    const router = useRouter();
    const pathname = usePathname();

    const deleteMutation = useMutation({
        mutationFn: async () => {
            const res = await fetch(`${API_ENDPOINTS.BLOGS}/${id}`, {
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`,
                },
            });
            if (!res.ok) throw new Error();
            return res;
        },
        onSuccess: () => {
            toast.success("تم حذف المنشور بنجاح");
            queryClient.invalidateQueries({ queryKey: ['blogs'] });
            
            if (pathname === `/blog/${id}`) {
                router.push('/');
            } else {
                router.refresh();
            }
            closeModal();
        },
        onError: () => {
            toast.error('فشل حذف المنشور');
            closeModal();
        }
    });

    const handleDelete = () => {
        deleteMutation.mutate();
    };

    const confirmDelete = () => {
        openModal({
            title: "تأكيد الحذف",
            content: <p>هل أنت متأكد من رغبتك في حذف هذا المنشور؟ لا يمكن التراجع عن هذا الإجراء.</p>,
            footer: (
                <>
                    <button className="btn-edit" onClick={closeModal}>إلغاء</button>
                    <button 
                        className="btn-delete" 
                        onClick={handleDelete} 
                        disabled={deleteMutation.isPending}
                    >
                        {deleteMutation.isPending ? 'جاري الحذف...' : 'تأكيد الحذف'}
                    </button>
                </>
            )
        });
    };

    return (
        <button 
            onClick={confirmDelete} 
            className="btn-delete"
            disabled={deleteMutation.isPending}
            aria-label="حذف هذا المنشور"
        >
            {deleteMutation.isPending ? 'جاري الحذف...' : 'حذف'}
        </button>
    );
}