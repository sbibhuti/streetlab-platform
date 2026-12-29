'use client';

import { rewards } from "../../../data/rewards";
import { RewardItem, RewardsCatalog } from "./rewards-catalog";


interface RewardsCatalogViewProps {
    points: number;
}

export function RewardsCatalogView({
    points,
}: RewardsCatalogViewProps) {
    const handleRedeem = (reward: RewardItem) => {
        console.log('Selected reward:', reward);
    };

    return (
        <RewardsCatalog
            rewards={rewards}
            points={points}
            onRedeem={handleRedeem}
        />
    );
}