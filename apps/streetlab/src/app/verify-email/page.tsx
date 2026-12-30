import {
    AuthLayout,
    BrandProvider,
    LogoName,
    VerifyEmailForm,
} from '@streetlab-platform/design-system';


export default function VerifyEmailPage() {
    return (
        <BrandProvider brand="streetlab">
            <AuthLayout
                brandName="StreetLab"
                image="/images/auth-food.png"
                logo={<LogoName color='#dcfce7' bgColor='#0b5d4b' width={161} height={80} />}
                imageAlt="Freshly prepared StreetLab food"
                headline="Order your favorite food and let StreetLab deliver it for you!"
            >
                <VerifyEmailForm />
            </AuthLayout>
        </BrandProvider>
    );
}