import { useEffect, useState } from "react";
import { Chamado } from "../types/Chamado";

export function ListarNaoResolvidos() {
    const [chamado, setChamados] = useState<Chamado[]>([]);

    useEffect(() => {
        fetch("http://localhost:5000/api/chamado/naoresolvidos")
            .then((resposta) => resposta.json())
            .then((dados: Chamado[]) => setChamados(dados))
            .catch((erro) => console.error("Erro ao listar os chamado:", erro));
    }, []);

    return (
        <div>
            <h1>Lista de chamados NAO RESOLVIDOS</h1>
            <table>
                <thead>
                    <tr>
                        <th>Id</th>
                        <th>Descricao</th>
                        <th>Criado em</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody>
                    {chamado.map((chamado) => (
                        <tr key={chamado.id}>
                            <td>{chamado.id}</td>
                            <td>{chamado.descricao}</td>
                            <td>{chamado.criadoEm}</td>
                            <td>{chamado.status}</td>
                            <td>
                                {new Date(chamado.criadoEm).toLocaleString(
                                    "pt-BR",
                                )}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
