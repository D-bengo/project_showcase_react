import ProjectCard from "./ProjectCard";

function ProjectList({ projects, searchTerm }) {
  const filteredProjects = projects.filter((project) =>
    project.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <section className="project-grid">
      {filteredProjects.length === 0 && <p>No projects found.</p>}

      {filteredProjects.map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </section>
  );
}

export default ProjectList;
