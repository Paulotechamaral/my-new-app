import { render, screen, fireEvent } from "@testing-library/react";
import NovaTarefa from "../components/NovaTarefa";
import { adicionarTarefa } from "../lib/tarefas";
// Remove node:test import; Jest provides describe/it globally

//Evita mexer na "API" real durante o teste
jest.mock("../lib/tarefas", () => ({
    adicionarTarefa: (titulo: string) => ({ id: "123", titulo })
}));

describe("NovaTarefa", () => {
    it("não adiciona tarefa com título vazio", () => {
        const onAdicionar = jest.fn();
        render(<NovaTarefa onAdicionar={onAdicionar} />);

        //clica sem digitar nada
        fireEvent.click(screen.getByText("Adicionar"));
        expect(onAdicionar).not.toHaveBeenCalled();
    });

    it("adiciona tarefa com título válido", () => {
        const onAdicionar = jest.fn();
        render(<NovaTarefa onAdicionar={onAdicionar} />);

        const input = screen.getByPlaceholderText("Digite a nova tarefa");
        fireEvent.change(input, { target: { value: "Nova Tarefa" } });
        fireEvent.click(screen.getByText("Adicionar"));

            expect(onAdicionar).toHaveBeenCalledWith({ id: "123", titulo: "Nova Tarefa" });
            expect((input as HTMLInputElement).value).toBe("");
        });
});

