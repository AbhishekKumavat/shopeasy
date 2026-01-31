import AdminLayout from "@/components/admin/AdminLayout";

export const metadata = {
    title: "ShopEasy. - Admin",
    description: "ShopEasy. - Admin",
};

export default function RootAdminLayout({ children }) {

    return (
        <>
            <AdminLayout>
                {children}
            </AdminLayout>
        </>
    );
}
