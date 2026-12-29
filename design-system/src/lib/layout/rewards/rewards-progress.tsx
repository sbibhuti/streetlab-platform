import RewardBox from "../../../icon/reward-box";
import { Progress } from "../../components/progress/progress";

export interface RewardsProgressProps {
    points: number;
    nextRewardPoints: number;
    nextRewardName: string;
}

export function RewardsProgress({
    points,
    nextRewardPoints,
    nextRewardName,
}: RewardsProgressProps) {
    const remainingPoints = Math.max(
        nextRewardPoints - points,
        0
    );

    const progress = nextRewardPoints > 0
        ? Math.min((points / nextRewardPoints) * 100, 100)
        : 100;

    return (
        <section
            aria-labelledby="rewards-progress-heading"
            className="px-4 py-12 sm:px-6 lg:px-8"
        >
            <div className="mx-auto max-w-7xl">
                <div className="rounded-(--brand-radius-lg) border border-(--brand-border) bg-(--brand-surface) p-6 shadow-sm sm:p-8 lg:p-10">

                    {/* Points balance */}
                    <div className="flex items-center justify-between gap-4">
                        <div>
                            <p className="text-sm font-bold uppercase tracking-widest text-(--brand-text-muted)">
                                Your Rewards Balance
                            </p>

                            <h2
                                id="rewards-progress-heading"
                                className="mt-2 text-4xl font-extrabold text-(--brand-primary) sm:text-5xl"
                            >
                                {points} pts
                            </h2>
                        </div>

                        <div className="flex size-16 items-center justify-center rounded-full bg-(--brand-primary) text-(--brand-secondary)">
                            <RewardBox />
                        </div>
                    </div>

                    <div className="my-6 border-t border-neutral-200" />

                    {/* Next reward */}
                    <div>
                        <h3 className="text-lg font-bold text-(--brand-text)">
                            Progress to Your Next Reward
                        </h3>

                        <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                            <p className="font-semibold text-(--brand-text)">
                                {nextRewardName}
                            </p>

                            <p className="text-sm text-(--brand-text-muted)">
                                {points} / {nextRewardPoints} pts
                            </p>
                        </div>

                        {/* Progress bar */}

                        <Progress className="mt-3" value={Math.round(progress)} size="lg" />
                        {/* <div
                            role="progressbar"
                            aria-label="Progress toward next reward"
                            aria-valuemin={0}
                            aria-valuemax={100}
                            aria-valuenow={Math.round(progress)}
                            className="mt-3 h-3 overflow-hidden rounded-full bg-neutral-200"
                        >
                            <div
                                className="h-full rounded-full bg-(--brand-primary) transition-all duration-300"
                                style={{ width: `${progress}%` }}
                            />
                        </div> */}

                        <p className="mt-3 text-sm text-(--brand-text-muted)">
                            {remainingPoints > 0
                                ? `Earn ${remainingPoints} more points to unlock your next reward.`
                                : 'You have unlocked this reward!'}
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}