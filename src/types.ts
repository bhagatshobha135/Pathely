export interface CareerRecommendation {
  title: string;
  match: number;
  description: string;
  whyMatch: string;
  salary: string;
  growth: string;
  balance: number;
  aiRisk: number;
  sector: "Government" | "Private" | "Hybrid";
  learningPath: string[];
  degrees: string[];
  roadmap: {
    stream: string;
    degree: string;
    certifications: string[];
    milestones: { time: string; task: string }[];
  };
}

export interface UserQuizAnswers {
  interests: string[];
  personality: string;
  skills: string[];
  subjects: string[];
  workPreference: string;
  salaryExpectation: string;
  creativity: number;
  leadership: number;
}
