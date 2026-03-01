"use client"
import api from "@/services/api";

export function BlogDeleteBtn({id}) {
    const handleDelete = async (id) => {
      if (window.confirm('هل أنت متأكد من حذف هذا المنشور؟')) {
        try {
          await api.delete(`/blogs/${id}`);
        } catch {
          alert('فشل حذف المنشور');
        }
      }
    };

    return(
        <button onClick={() => handleDelete(id)} className="btn-delete">حذف</button>
    );
}