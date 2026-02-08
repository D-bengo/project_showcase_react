function ProjectCard({ project }) {
  return (
    <div className="card">
      {project.image && <img src={project.image} alt={project.title} />}
      <h3>{project.title}</h3>
      <p>{project.description}</p>
      <span className="tag">{project.category}</span>
    </div>
  );
}

export default ProjectCard;
