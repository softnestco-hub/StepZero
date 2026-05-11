export interface PlanDay {
  day: number;
  task: string;
}

export interface GeneratedPlan {
  simplifiedIdea: string;
  firstAction: string;
  sevenDayPlan: PlanDay[];
  successMetric: string;
  notNowList: string[];
}

export type IdeaStatus = "not_started" | "in_progress" | "completed";
