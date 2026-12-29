import {
    BrandProvider,
    JoinRewardsCTA,
    RewardsCatalogView,
    rewardsFAQ,
    RewardsFAQ,
    RewardsHero,
    RewardsHowItWorks,
    RewardsProgress,
    rewardSteps,
} from '@streetlab-platform/design-system';

export default function RewardsPage() {
    return (
        <BrandProvider brand="streetlab">
            <main>
                <RewardsHero
                    title="Big Flavor. Great Rewards."
                    description="Earn points with every bite. Redeem for free frilled paninis, crispy fries & exclusive treats with StreetLab."
                    image="/images/rewards-banner.jpg"
                    imageAlt="StreetLab signature food rewards"
                    buttonLabel="Join Now & Earn"
                    buttonHref="/signup"
                />

                <RewardsProgress
                    points={250}
                    nextRewardPoints={400}
                    nextRewardName="Free Loaded Potato Soup"
                />

                <RewardsCatalogView points={250} />

                <RewardsHowItWorks
                    title="How StreetLab Rewards Works"
                    steps={rewardSteps}
                />

                <RewardsFAQ items={rewardsFAQ} />

                <JoinRewardsCTA
                    title="Start Earning Delicious Rewards Today."
                    description="Create your StreetLab account, earn points on eligible orders, and turn your favorite meals into exciting rewards."
                />
            </main>
        </BrandProvider>
    );
}