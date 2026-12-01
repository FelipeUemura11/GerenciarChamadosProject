import { useState } from "react";
import { Chamado } from "../types/Chamado";

export function Cadastrar() {
    const [descricao, setDescricao] = useState("");

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();

        const chamado = {
            descricao: descricao,
        };

        fetch("http://localhost:5000/api/chamado/cadastrar", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(chamado),
        })
            .then((resposta) => {
                if (!resposta.ok) throw new Error(`Erro ${resposta.status}`);
                return resposta.json();
            })
            .then((criado: Chamado) => {
                console.log("Chamado cadastrado:", criado);
                setDescricao("");
            })
            .catch((erro) => console.error("Erro ao cadastrar:", erro));
    }

    return (
        <div>
            <h1>Cadastrar</h1>
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Descricao:</label>
                    <input
                        value={descricao}
                        onChange={(e) => setDescricao(e.target.value)}
                        required
                    />
                </div>
                <button onClick={handleSubmit} type="submit">
                    Cadastrar
                </button>
            </form>
        </div>
    );
}
