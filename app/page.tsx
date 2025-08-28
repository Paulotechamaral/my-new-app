import { getTarefas } from "../lib/tarefas";
import TarefasView from "../components/TarefasView";

export default async function Page() {

    const tarefas = await getTarefas();

    return <TarefasView tarefasIniciais={tarefas} />;
}