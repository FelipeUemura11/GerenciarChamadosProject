import { Link, Route, Routes } from "react-router-dom";
import { Listar } from "./pages/Listar";
import { ListarResolvidos } from "./pages/ListarResolvidos";
import { ListarNaoResolvidos } from "./pages/ListarNaoResolvidos";
import { Cadastrar } from "./pages/Cadastrar";
import { Alterar } from "./pages/Alterar";

function App() {
    return (
        <div id="app">
            <nav>
                <ul>
                    <li>
                        <Link to="/">Pagina Inicial</Link>
                    </li>
                    <li>
                        <Link to="/pages/chamado/cadastrar">Cadastrar</Link>
                    </li>
                    <li>
                        <Link to="/pages/chamado/listar">Listar</Link>
                    </li>
                    <li>
                        <Link to="/pages/chamado/alterar">Alterar</Link>
                    </li>
                    <li>
                        <Link to="/pages/chamado/resolvidos">
                            Listar Resolvidos
                        </Link>
                    </li>
                    <li>
                        <Link to="/pages/chamado/naoresolvidos">
                            Listar Nao Resolvidos
                        </Link>
                    </li>
                </ul>
            </nav>
            <Routes>
                <Route path="/" />
                <Route
                    path="/pages/chamado/cadastrar"
                    element={<Cadastrar />}
                />
                <Route path="/pages/chamado/listar" element={<Listar />} />
                <Route path="/pages/chamado/alterar" element={<Alterar />} />
                <Route
                    path="/pages/chamado/resolvidos"
                    element={<ListarResolvidos />}
                />
                <Route
                    path="/pages/chamado/naoresolvidos"
                    element={<ListarNaoResolvidos />}
                />
            </Routes>
        </div>
    );
}

export default App;
