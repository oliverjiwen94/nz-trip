
export interface BudgetCategory {
  name: string;
  value: number;
  description: string;
  color: string;
}

export interface DayPlan {
  day: number;
  title: string;
  route: string;
  driveTime?: string;
  honeyPoint: string;
  videoMaterial: string;
  activities?: string;
  details: string[];
  imageUrl: string;
}

export interface PhotoTip {
  title: string;
  content: string;
  icon: string;
}

export interface NavItem {
  id: string;
  label: string;
}
