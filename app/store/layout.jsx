import StoreLayout from "@/components/store/StoreLayout";

export const metadata = {
    title: "ShopEasy. - Store Dashboard",
    description: "ShopEasy. - Store Dashboard",
};

export default function RootAdminLayout({ children }) {

    return (
        <>
            <StoreLayout>
                {children}
            </StoreLayout>
        </>
    );
}
