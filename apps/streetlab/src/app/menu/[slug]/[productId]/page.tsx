import { notFound } from 'next/navigation';
import {
    BrandProvider,
    productDetails,
    ProductDetailsView,
} from '@streetlab-platform/design-system';


interface ProductPageProps {
    params: Promise<{
        productId: string;
    }>;
}

export default async function ProductPage({
    params,
}: ProductPageProps) {
    const { productId } = await params;
    const product = productDetails.find(
        (item) => item.id === productId
    );

    if (!product) {
        notFound();
    }

    return (
        <BrandProvider brand="streetlab">

            <main>
                <ProductDetailsView product={product} />
            </main>
        </BrandProvider>
    );
}