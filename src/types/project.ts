export type ProjectStatus = '未着手' | '進行中' | '完了' | '遅延';

export interface Project {
  id: string;
  name: string;
  description: string;
  status: ProjectStatus;
  progress: number;
  startDate: string;
  endDate: string;
  manager: string;
}
