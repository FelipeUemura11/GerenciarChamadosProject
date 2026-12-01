import { useEffect, useState } from "react";
import { Chamado } from "../types/Chamado";
import axios from "axios";

export function Alterar() {
    const [chamados, setChamados] = useState<Chamado[]>([]);

    useEffect(() => {
        carregarFuncionarios();
    }, []);

    const carregarFuncionarios = async () => {
        try {
            const response = await axios.get<Chamado[]>(`$/api/chamado/listar`);
            setChamados(response.data);
        } catch (error) {
            console.error("Erro ao carregar os chamados:", error);
        }
    };

    const handleEdit = (id: number) => {
        axios.put(`http://localhost/api/chamado/${id}`);
    };

    return (
        <div>
            <h1>Lista de chamado</h1>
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
                    {chamados.map((chamado) => (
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
                            <td>
                                <button onClick={() => handleEdit(chamado.id)}>
                                    Editar
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
