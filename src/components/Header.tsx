interface HeaderProps {
  onAddProject: () => void;
}

export function Header({ onAddProject }: HeaderProps) {
  return (
    <header
      className="h-16 flex items-center justify-between px-6"
      style={{ backgroundColor: '#4f46e5' }}
    >
      <h1 className="text-xl font-bold" style={{ color: '#ffffff' }}>
        Project Dashboard
      </h1>
      <button
        onClick={onAddProject}
        className="px-4 py-2 rounded-lg font-medium transition-colors"
        style={{ backgroundColor: '#ffffff', color: '#4f46e5' }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = '#e0e7ff';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = '#ffffff';
        }}
      >
        + 新規プロジェクト
      </button>
    </header>
  );
}
