"use client";

import { useState } from "react";
import type { Tarefa } from "../lib/tarefas";
import { useContadorDeTarefas } from "../hooks/useContadorDeTarefas";
import NovaTarefa from "./NovaTarefa";

type Props = {
    tarefasIniciais: Tarefa[];
};

export default function TarefasView({ tarefasIniciais }: Props) {
    const [tarefas, setTarefas] = useState<Tarefa[]>(tarefasIniciais);
    const contador = useContadorDeTarefas(tarefas);

    function handleAdicionar(nova: Tarefa) {
        setTarefas((prev) => [nova, ...prev]);
    }

    return (
        <section>
            <h1>Minhas Tarefas</h1>
            <p>Total de tarefas: {contador}</p>
            <ul>
                {tarefas.map((t) => (
                    <li key={t.id}>{t.titulo}</li>
                ))}
            </ul>

            <NovaTarefa onAdicionar={handleAdicionar} />
        </section>
    );
}