'use client';

import Image from 'next/image';
import { Badge } from '../../components/badge/badge';
import Button from '../../components/button/button';

export interface RewardItem {
    id: string;
    name: string;
    description: string;
    pointsRequired: number;
    image: string;
    imageAlt: string;
}

export interface RewardsCatalogProps {
    rewards: RewardItem[];
    points: number;
    onRedeem: (reward: RewardItem) => void;
}

export function RewardsCatalog({
    rewards,
    points,
    onRedeem,
}: RewardsCatalogProps) {
    return (
        <section
            aria-labelledby="rewards-catalog-heading"
            className="px-4 py-12 sm:px-6 lg:px-8"
        >
            <div className="mx-auto max-w-7xl">
                <h2
                    id="rewards-catalog-heading"
                    className="text-3xl font-extrabold uppercase
                               text-(--brand-text) sm:text-4xl"
                >
                    Explore Rewards
                </h2>

                <p className="mt-3 text-(--brand-text-muted)">
                    Use your points to unlock delicious favorites.
                </p>

                {rewards.length === 0 ? (
                    <p className="mt-8 text-(--brand-text-muted)">
                        No rewards are currently available.
                    </p>
                ) : (
                    <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                        {rewards.map((reward) => {
                            const canRedeem =
                                points >= reward.pointsRequired;

                            const remainingPoints = Math.max(
                                reward.pointsRequired - points,
                                0
                            );

                            return (
                                <article
                                    key={reward.id}
                                    className="flex flex-col overflow-hidden
                                               rounded-(--brand-radius-lg)
                                               border border-neutral-200
                                               bg-white shadow-sm"
                                >
                                    {/* Reward image */}
                                    <div className="relative aspect-4/3 bg-neutral-100">
                                        <Image
                                            src={reward.image}
                                            alt={reward.imageAlt}
                                            fill
                                            sizes="(max-width: 640px) 100vw,
                                                   (max-width: 1024px) 50vw,
                                                   25vw"
                                            className="object-cover"
                                        />

                                        <Badge
                                            pill
                                            size='sm'
                                            variant={canRedeem ? "success" : "info"}
                                            className='absolute left-3 top-3'
                                        >
                                            {canRedeem
                                                ? 'Available'
                                                : 'Locked'
                                            }
                                        </Badge>
                                    </div>

                                    {/* Reward information */}
                                    <div className="flex flex-1 flex-col p-5">
                                        <h3 className="text-xl font-bold text-(--brand-text)">
                                            {reward.name}
                                        </h3>

                                        <p className="mt-2 text-sm text-(--brand-text-muted)">
                                            {reward.description}
                                        </p>

                                        <p className="mt-4 text-lg font-extrabold text-(--brand-primary)">
                                            {reward.pointsRequired} pts
                                        </p>

                                        <div className="mt-auto pt-5">
                                            <Button
                                                disabled={!canRedeem}
                                                onClick={() => onRedeem(reward)}
                                                className='w-full'
                                            >
                                                {canRedeem
                                                    ? 'Redeem Reward'
                                                    : `Need ${remainingPoints} more pts`}
                                            </Button>
                                        </div>
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                )}
            </div>
        </section>
    );
}