import { render, screen } from "@testing-library/react";
import ProjectList from "../components/ProjectList";

test("filters projects based on search", () => {
  const projects = [{ id: 1, title: "Website Design" }];

  render(<ProjectList projects={projects} searchTerm="website" />);
  expect(screen.getByText("Website Design")).toBeInTheDocument();
});
