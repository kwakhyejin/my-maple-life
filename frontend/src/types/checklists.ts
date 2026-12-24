export type Step =  '출국 준비' | '초기 정착' | '정착 이후';

export type ChecklistItem = {
  id: number;
  title: string;
  completed: boolean;
  step: Step;
  templateId: number | null;
};