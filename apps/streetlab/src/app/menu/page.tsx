import { BrandProvider, MenuCategories, StorefrontHeader } from "@streetlab-platform/design-system";
import { menuCategories } from "../../data/menu-categories";


export default function Menu() {
    return (
        <>
            <StorefrontHeader brand="streetlab" />

            <BrandProvider brand="streetlab">
                <MenuCategories categories={menuCategories} />
            </BrandProvider>
        </>
    );
}