import { renderHook } from "@testing-library/react";
import { useContadorDeTarefas } from "@/hooks/useContadorDeTarefas";

describe("useContadorDeTarefas", () => {
  it("retorna o total correto", () => {
    const tarefas = [
      { id: 1, titulo: "A" },
      { id: 2, titulo: "B" },
      { id: 3, titulo: "C" },
    ];
    const { result, rerender } = renderHook(({ list }) => useContadorDeTarefas(list), {
      initialProps: { list: tarefas },
    });

    expect(result.current).toBe(3);

    // muda a lista e confere memoização por dependência
    rerender({ list: tarefas.slice(0, 2) });
    expect(result.current).toBe(2);
  });
});
