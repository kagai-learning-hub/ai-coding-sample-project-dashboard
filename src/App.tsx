import { useState } from 'react';
import { Header } from './components/Header';
import { StatusFilter } from './components/StatusFilter';
import type { FilterOption } from './components/StatusFilter';
import { ProjectCard } from './components/ProjectCard';
import { ProjectDialog } from './components/ProjectDialog';
import { initialProjects } from './data/initialProjects';
import type { Project } from './types/project';

function App() {
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [selectedFilter, setSelectedFilter] = useState<FilterOption>('すべて');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isNewProject, setIsNewProject] = useState(false);

  const filteredProjects =
    selectedFilter === 'すべて'
      ? projects
      : projects.filter((project) => project.status === selectedFilter);

  const handleAddProject = () => {
    setSelectedProject(null);
    setIsNewProject(true);
    setIsDialogOpen(true);
  };

  const handleProjectClick = (project: Project) => {
    setSelectedProject(project);
    setIsNewProject(false);
    setIsDialogOpen(true);
  };

  const handleSaveProject = (project: Project) => {
    if (isNewProject) {
      setProjects([...projects, project]);
    } else {
      setProjects(
        projects.map((p) => (p.id === project.id ? project : p))
      );
    }
  };

  const handleDeleteProject = (id: string) => {
    setProjects(projects.filter((p) => p.id !== id));
  };

  const handleCloseDialog = () => {
    setIsDialogOpen(false);
    setSelectedProject(null);
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#f9fafb' }}>
      <Header onAddProject={handleAddProject} />

      <main className="max-w-7xl mx-auto px-6 py-6">
        <div className="mb-4">
          <StatusFilter
            selectedFilter={selectedFilter}
            onFilterChange={setSelectedFilter}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onClick={() => handleProjectClick(project)}
            />
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-12">
            <p style={{ color: '#6b7280' }}>
              該当するプロジェクトがありません。
            </p>
          </div>
        )}
      </main>

      {isDialogOpen && (
        <ProjectDialog
          project={selectedProject}
          isNew={isNewProject}
          onSave={handleSaveProject}
          onDelete={handleDeleteProject}
          onClose={handleCloseDialog}
        />
      )}
    </div>
  );
}

export default App;
