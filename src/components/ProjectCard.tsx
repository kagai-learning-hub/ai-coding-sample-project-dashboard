import { format, parseISO } from 'date-fns';
import type { Project, ProjectStatus } from '../types/project';

interface ProjectCardProps {
  project: Project;
  onClick: () => void;
}

const statusColors: Record<ProjectStatus, { bg: string; text: string }> = {
  '未着手': { bg: '#9ca3af', text: '#ffffff' },
  '進行中': { bg: '#3b82f6', text: '#ffffff' },
  '完了': { bg: '#22c55e', text: '#ffffff' },
  '遅延': { bg: '#ef4444', text: '#ffffff' },
};

export function ProjectCard({ project, onClick }: ProjectCardProps) {
  const statusStyle = statusColors[project.status];

  const formatDate = (dateStr: string) => {
    return format(parseISO(dateStr), 'yyyy/MM/dd');
  };

  return (
    <div
      onClick={onClick}
      className="p-5 rounded-xl cursor-pointer transition-all duration-200"
      style={{
        backgroundColor: '#ffffff',
        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)';
        e.currentTarget.style.transform = 'translateY(-2px)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)';
        e.currentTarget.style.transform = 'translateY(0)';
      }}
    >
      <div className="flex items-start justify-between mb-3">
        <h3 className="text-lg font-bold" style={{ color: '#1f2937' }}>
          {project.name}
        </h3>
        <span
          className="px-3 py-1 rounded-full text-xs font-medium"
          style={{ backgroundColor: statusStyle.bg, color: statusStyle.text }}
        >
          {project.status}
        </span>
      </div>

      <p
        className="text-sm mb-4 overflow-hidden text-ellipsis whitespace-nowrap"
        style={{ color: '#6b7280' }}
      >
        {project.description}
      </p>

      <div className="mb-4">
        <div className="flex justify-between text-sm mb-1">
          <span style={{ color: '#6b7280' }}>進捗率</span>
          <span className="font-medium" style={{ color: '#4f46e5' }}>
            {Math.round(project.progress)}%
          </span>
        </div>
        <div
          className="h-2 rounded-full overflow-hidden"
          style={{ backgroundColor: '#e5e7eb' }}
        >
          <div
            className="h-full rounded-full transition-all duration-300"
            style={{
              width: `${project.progress}%`,
              backgroundColor: '#6366f1',
            }}
          />
        </div>
      </div>

      <div className="flex justify-between text-sm" style={{ color: '#6b7280' }}>
        <div>
          <span className="font-medium">期間: </span>
          {formatDate(project.startDate)} - {formatDate(project.endDate)}
        </div>
      </div>

      <div className="mt-2 text-sm" style={{ color: '#6b7280' }}>
        <span className="font-medium">担当者: </span>
        {project.manager}
      </div>
    </div>
  );
}
