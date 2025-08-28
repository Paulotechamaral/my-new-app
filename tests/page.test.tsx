import { render, screen } from "@testing-library/react";
import Page from "@/app/page";

describe("Page (Server Component + Client View)", () => {
  it("renderiza a lista de tarefas inicial", async () => {
    // Server Components retornam um JSX de forma assíncrona
    const ui = await Page();
    render(ui);

    expect(screen.getByText(/Lista de Tarefas/i)).toBeInTheDocument();
    expect(screen.getByText("Estudar Next.js 15")).toBeInTheDocument();
    expect(screen.getByText("Fazer exercícios de TypeScript")).toBeInTheDocument();
  });
});
