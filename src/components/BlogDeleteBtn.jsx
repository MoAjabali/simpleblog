"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter, usePathname } from "next/navigation";
import { toast } from "sonner";

export function BlogDeleteBtn({ id, token }) {
    const queryClient = useQueryClient();
    const router = useRouter();
    const pathname = usePathname();

    const deleteMutation = useMutation({
        mutationFn: async () => {
            const res = await fetch(`http://localhost:80/api/blogs/${id}`, {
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
        },
        onError: () => {
            toast.error('فشل حذف المنشور');
        }
    });

    const handleDelete = () => {
        if (window.confirm('هل أنت متأكد من حذف هذا المنشور؟')) {
            deleteMutation.mutate();
        }
    };

    return (
        <button 
            onClick={handleDelete} 
            className="btn-delete"
            disabled={deleteMutation.isPending}
        >
            {deleteMutation.isPending ? 'جاري الحذف...' : 'حذف'}
        </button>
    );
}