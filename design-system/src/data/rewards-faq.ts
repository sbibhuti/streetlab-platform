export interface RewardsFAQItem {
  id: string;
  question: string;
  answer: string;
}

export const rewardsFAQ: RewardsFAQItem[] = [
  {
    id: "earn-points",
    question: "How do I earn reward points?",
    answer:
      "Earn points by placing eligible orders through your StreetLab account.",
  },
  {
    id: "redeem-points",
    question: "How can I redeem my points?",
    answer:
      "Choose an available reward and apply it to an eligible order at checkout.",
  },
  {
    id: "account-required",
    question: "Do I need an account to earn rewards?",
    answer:
      "Yes. Create a StreetLab account and sign in to earn and redeem points.",
  },
  {
    id: "check-balance",
    question: "Where can I check my points balance?",
    answer: "Your current points balance is displayed on your rewards page.",
  },
  {
    id: "combine-rewards",
    question: "Can I use multiple rewards in one order?",
    answer: "Reward usage depends on the eligibility rules for each reward.",
  },
];
