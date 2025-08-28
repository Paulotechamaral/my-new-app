export type Tarefa = {
  id: number;
  titulo: string;
  
};

let tarefas : Tarefa [] = [
    {id: 1, titulo: 'Estudar JavaScript'},
    {id: 2, titulo: 'Estudar TypeScript'},
    {id: 3, titulo: 'Estudar React'},
    
];

export async function getTarefas(): Promise<Tarefa[]> {
    //simula uma chamada assíncrona
    return Promise.resolve(tarefas);
}

export function adicionarTarefa(titulo: string): Tarefa {
    const nova = { id: Date.now(), titulo };
    tarefas.push(nova);
    return nova;
}