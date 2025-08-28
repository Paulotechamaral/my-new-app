"use client";

import { useState } from "react";
import { adicionarTarefa, Tarefa } from "../lib/tarefas";

type Props = {
  onAdicionar: (tarefa: Tarefa) => void;
};

export default function NovaTarefa({ onAdicionar }: Props) {
  const [titulo, setTitulo] = useState("");
  const [erro, setErro] = useState(""); // novo estado para mensagens de erro

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!titulo.trim()) {
      setErro("Por favor, digite uma tarefa antes de adicionar.");
      return;
    }
    const nova = adicionarTarefa(titulo);
    onAdicionar(nova);
    setTitulo("");
    setErro(""); // limpa o erro depois de adicionar
  }

  return (
    <form onSubmit={handleSubmit} aria-label="form-nova-tarefa">
      <input
        placeholder="Digite a nova tarefa"
        value={titulo}
        onChange={(e) => setTitulo(e.target.value)}
      />
      <button type="submit">Adicionar</button>

      {erro && <p style={{ color: "red", marginTop: "8px" }}>{erro}</p>}
    </form>
  );
}
