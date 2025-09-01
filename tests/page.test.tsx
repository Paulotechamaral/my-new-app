import { render, screen } from "@testing-library/react";
import '@testing-library/jest-dom';
import Page from "@/app/page";

describe("Page (Server Component + Client View)", () => {
  it("renderiza a lista de tarefas inicial", async () => {
    // Server Components retornam um JSX de forma assíncrona
    const ui = await Page();
    render(ui);

    expect(screen.getByText("Estudar JavaScript")).toBeInTheDocument();
expect(screen.getByText("Estudar TypeScript")).toBeInTheDocument();
expect(screen.getByText("Estudar React")).toBeInTheDocument();
  });
});
