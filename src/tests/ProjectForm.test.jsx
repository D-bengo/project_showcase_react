import { render, screen, fireEvent } from "@testing-library/react";
import ProjectForm from "../components/ProjectForm";

test("submits project data", () => {
  const addProject = vi.fn();
  render(<ProjectForm addProject={addProject} />);

  fireEvent.change(screen.getByPlaceholderText("Project Title"), {
    target: { value: "Test Project" }
  });

  fireEvent.change(screen.getByPlaceholderText("Description"), {
    target: { value: "Test Description" }
  });

  fireEvent.click(screen.getByText("Add Project"));

  expect(addProject).toHaveBeenCalled();
});
