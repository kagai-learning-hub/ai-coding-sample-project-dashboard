import { useState, useEffect } from 'react';
import type { Project, ProjectStatus } from '../types/project';

interface ProjectDialogProps {
  project: Project | null;
  isNew: boolean;
  onSave: (project: Project) => void;
  onDelete?: (id: string) => void;
  onClose: () => void;
}

const statusOptions: ProjectStatus[] = ['未着手', '進行中', '完了', '遅延'];

export function ProjectDialog({
  project,
  isNew,
  onSave,
  onDelete,
  onClose,
}: ProjectDialogProps) {
  const [formData, setFormData] = useState<Omit<Project, 'id'>>({
    name: '',
    description: '',
    status: '未着手',
    progress: 0,
    startDate: '',
    endDate: '',
    manager: '',
  });
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  useEffect(() => {
    if (project) {
      setFormData({
        name: project.name,
        description: project.description,
        status: project.status,
        progress: project.progress,
        startDate: project.startDate,
        endDate: project.endDate,
        manager: project.manager,
      });
    }
  }, [project]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.startDate || !formData.endDate) {
      alert('プロジェクト名、開始日、終了日は必須です。');
      return;
    }

    const projectToSave: Project = {
      id: project?.id || crypto.randomUUID(),
      ...formData,
    };
    onSave(projectToSave);
    onClose();
  };

  const handleDelete = () => {
    if (project && onDelete) {
      onDelete(project.id);
      onClose();
    }
  };

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const isValid = formData.name && formData.startDate && formData.endDate;

  return (
    <div
      className="fixed inset-0 flex items-center justify-center z-50"
      style={{ backgroundColor: 'rgba(0, 0, 0, 0.5)' }}
      onClick={handleOverlayClick}
    >
      <div
        className="w-full max-w-md p-6 rounded-2xl"
        style={{
          backgroundColor: '#ffffff',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
        }}
      >
        <h2
          className="text-xl font-bold pb-4 mb-4"
          style={{ color: '#1f2937', borderBottom: '1px solid #e5e7eb' }}
        >
          {isNew ? '新規プロジェクト' : 'プロジェクト詳細'}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              className="block text-sm font-bold mb-1"
              style={{ color: '#374151' }}
            >
              プロジェクト名 <span style={{ color: '#ef4444' }}>*</span>
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              className="w-full p-3 rounded-lg outline-none transition-all"
              style={{ border: '1px solid #d1d5db' }}
              onFocus={(e) => {
                e.currentTarget.style.borderColor = '#6366f1';
                e.currentTarget.style.boxShadow = '0 0 0 3px rgba(99, 102, 241, 0.1)';
              }}
              onBlur={(e) => {
                e.currentTarget.style.borderColor = '#d1d5db';
                e.currentTarget.style.boxShadow = 'none';
              }}
            />
          </div>

          <div>
            <label
              className="block text-sm font-bold mb-1"
              style={{ color: '#374151' }}
            >
              説明
            </label>
            <textarea
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              rows={3}
              className="w-full p-3 rounded-lg outline-none transition-all resize-none"
              style={{ border: '1px solid #d1d5db' }}
              onFocus={(e) => {
                e.currentTarget.style.borderColor = '#6366f1';
                e.currentTarget.style.boxShadow = '0 0 0 3px rgba(99, 102, 241, 0.1)';
              }}
              onBlur={(e) => {
                e.currentTarget.style.borderColor = '#d1d5db';
                e.currentTarget.style.boxShadow = 'none';
              }}
            />
          </div>

          <div>
            <label
              className="block text-sm font-bold mb-1"
              style={{ color: '#374151' }}
            >
              ステータス
            </label>
            <select
              value={formData.status}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  status: e.target.value as ProjectStatus,
                })
              }
              className="w-full p-3 rounded-lg outline-none transition-all"
              style={{ border: '1px solid #d1d5db' }}
              onFocus={(e) => {
                e.currentTarget.style.borderColor = '#6366f1';
                e.currentTarget.style.boxShadow = '0 0 0 3px rgba(99, 102, 241, 0.1)';
              }}
              onBlur={(e) => {
                e.currentTarget.style.borderColor = '#d1d5db';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              {statusOptions.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              className="block text-sm font-bold mb-1"
              style={{ color: '#374151' }}
            >
              進捗率: {Math.round(formData.progress)}%
            </label>
            <input
              type="range"
              min="0"
              max="100"
              value={formData.progress}
              onChange={(e) =>
                setFormData({ ...formData, progress: Number(e.target.value) })
              }
              className="w-full h-2 rounded-full appearance-none cursor-pointer"
              style={{ backgroundColor: '#e5e7eb' }}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label
                className="block text-sm font-bold mb-1"
                style={{ color: '#374151' }}
              >
                開始日 <span style={{ color: '#ef4444' }}>*</span>
              </label>
              <input
                type="date"
                value={formData.startDate}
                onChange={(e) =>
                  setFormData({ ...formData, startDate: e.target.value })
                }
                className="w-full p-3 rounded-lg outline-none transition-all"
                style={{ border: '1px solid #d1d5db' }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = '#6366f1';
                  e.currentTarget.style.boxShadow = '0 0 0 3px rgba(99, 102, 241, 0.1)';
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = '#d1d5db';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              />
            </div>
            <div>
              <label
                className="block text-sm font-bold mb-1"
                style={{ color: '#374151' }}
              >
                終了日 <span style={{ color: '#ef4444' }}>*</span>
              </label>
              <input
                type="date"
                value={formData.endDate}
                onChange={(e) =>
                  setFormData({ ...formData, endDate: e.target.value })
                }
                className="w-full p-3 rounded-lg outline-none transition-all"
                style={{ border: '1px solid #d1d5db' }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = '#6366f1';
                  e.currentTarget.style.boxShadow = '0 0 0 3px rgba(99, 102, 241, 0.1)';
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = '#d1d5db';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              />
            </div>
          </div>

          <div>
            <label
              className="block text-sm font-bold mb-1"
              style={{ color: '#374151' }}
            >
              担当者名
            </label>
            <input
              type="text"
              value={formData.manager}
              onChange={(e) =>
                setFormData({ ...formData, manager: e.target.value })
              }
              className="w-full p-3 rounded-lg outline-none transition-all"
              style={{ border: '1px solid #d1d5db' }}
              onFocus={(e) => {
                e.currentTarget.style.borderColor = '#6366f1';
                e.currentTarget.style.boxShadow = '0 0 0 3px rgba(99, 102, 241, 0.1)';
              }}
              onBlur={(e) => {
                e.currentTarget.style.borderColor = '#d1d5db';
                e.currentTarget.style.boxShadow = 'none';
              }}
            />
          </div>

          <div className="flex justify-between pt-4">
            <div>
              {!isNew && onDelete && (
                <button
                  type="button"
                  onClick={() => setShowDeleteConfirm(true)}
                  className="px-4 py-2 rounded-lg font-medium transition-colors"
                  style={{ backgroundColor: '#dc2626', color: '#ffffff' }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = '#b91c1c';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = '#dc2626';
                  }}
                >
                  削除
                </button>
              )}
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-lg font-medium transition-colors"
                style={{ backgroundColor: '#f3f4f6', color: '#374151' }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#e5e7eb';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = '#f3f4f6';
                }}
              >
                キャンセル
              </button>
              <button
                type="submit"
                disabled={!isValid}
                className="px-4 py-2 rounded-lg font-medium transition-colors"
                style={{
                  backgroundColor: isValid ? '#4f46e5' : '#9ca3af',
                  color: '#ffffff',
                  cursor: isValid ? 'pointer' : 'not-allowed',
                  opacity: isValid ? 1 : 0.5,
                }}
                onMouseEnter={(e) => {
                  if (isValid) {
                    e.currentTarget.style.backgroundColor = '#4338ca';
                  }
                }}
                onMouseLeave={(e) => {
                  if (isValid) {
                    e.currentTarget.style.backgroundColor = '#4f46e5';
                  }
                }}
              >
                保存
              </button>
            </div>
          </div>
        </form>
      </div>

      {showDeleteConfirm && (
        <div
          className="fixed inset-0 flex items-center justify-center z-60"
          style={{ backgroundColor: 'rgba(0, 0, 0, 0.5)' }}
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setShowDeleteConfirm(false);
            }
          }}
        >
          <div
            className="w-full max-w-sm p-6 rounded-2xl"
            style={{
              backgroundColor: '#ffffff',
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
            }}
          >
            <h3 className="text-lg font-bold mb-4" style={{ color: '#1f2937' }}>
              確認
            </h3>
            <p className="mb-6" style={{ color: '#4b5563' }}>
              このプロジェクトを削除しますか？
            </p>
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="px-4 py-2 rounded-lg font-medium transition-colors"
                style={{ backgroundColor: '#f3f4f6', color: '#374151' }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#e5e7eb';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = '#f3f4f6';
                }}
              >
                キャンセル
              </button>
              <button
                onClick={handleDelete}
                className="px-4 py-2 rounded-lg font-medium transition-colors"
                style={{ backgroundColor: '#dc2626', color: '#ffffff' }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#b91c1c';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = '#dc2626';
                }}
              >
                削除する
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
