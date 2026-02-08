import { useState } from "react";
import Header from "./Header";
import ProjectForm from "./ProjectForm";
import ProjectList from "./ProjectList";

function App() {
  const [projects, setProjects] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  const addProject = (project) => {
    setProjects([project, ...projects]);
  };

  return (
    <>
      <Header searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      <main className="container">
        <ProjectForm addProject={addProject} />
        <ProjectList projects={projects} searchTerm={searchTerm} />
      </main>
    </>
  );
}

export default App;
