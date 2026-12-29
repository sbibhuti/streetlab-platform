import { BrandProvider, MenuCategories, MenuPromo } from "@streetlab-platform/design-system";
import { menuCategories } from "../../data/menu-categories";


export default function Menu() {
    return (
        <>
            <BrandProvider brand="streetlab">
                <MenuPromo
                    image="/images/hero-banner.jpg"
                    imageAlt="Freshly prepared restaurant food"
                    title="Big Flavor. Freshly Made."
                    description="Discover our signature favorites, made fresh and ready to order."
                />

                <MenuCategories categories={menuCategories} />
            </BrandProvider>
        </>
    );
}