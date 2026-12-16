import { useState, useEffect } from 'react';
import { api } from '../../services/api';
import './Admin.css';


const GENERO_LABELS = {
  COMEDIA: "Comédia",
  DRAMA: "Drama",
  TERROR: "Terror",
  ROMANCE: "Romance",
  FICCAO_CIENTIFICA: "Ficção Científica",
  ANIMACAO: "Animação",
  DOCUMENTARIO: "Documentário",
  SUSPENSE: "Suspense",
  DORAMA: "Dorama",
  ESPORTE: "Esporte",
  CULT: "Cult",
  AVENTURA: "Aventura",
  MUSICAL: "Musical",
};

export const AdminFilmes = () => {
  const [filmes, setFilmes] = useState([]);

  const carregarFilmes = async () => {
    try {
      setFilmes(await api.filmes.listar());
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    carregarFilmes();
  }, []);

  const excluir = async (filme) => {
    if (!window.confirm(`Excluir "${filme.titulo}"?`)) return;

    try {
      await api.filmes.deletar(filme.id);
      carregarFilmes();
    } catch (err) {
      alert(err.message);
    }
  };

  const [mostrarModal, setMostrarModal] = useState(false);
  const [editando, setEditando] = useState(null);
  const [titulo, setTitulo] = useState('');
  const [descricao, setDescricao] = useState('');
  const [genero, setGenero] = useState('ACAO');
  const [duracao, setDuracao] = useState('');
  const [arquivo, setArquivo] = useState(null);

  const abrirNovo = () => {
    setEditando(null);
    setTitulo('');
    setDescricao('');
    setGenero('ACAO');
    setDuracao('');
    setArquivo(null);
    setMostrarModal(true);
  };

  const abrirEdicao = (filme) => {
    setEditando(filme);
    setTitulo(filme.titulo);
    setDescricao(filme.descricao || '');
    setGenero(filme.genero);
    setDuracao(filme.duracaoMinutos);
    setArquivo(null);
    setMostrarModal(true);
  };

  const salvar = async (e) => {
    e.preventDefault();
    const dados = { titulo, descricao, genero, duracaoMinutos: Number(duracao) };

    try {
      let salvo;
      if (editando) {
        salvo = await api.filmes.atualizar(editando.id, dados);
      } else {
        salvo = await api.filmes.criar(dados);
      }

      if (arquivo) {
        await api.filmes.uploadImagem(salvo.id, arquivo);
      }

      setMostrarModal(false);
      carregarFilmes();
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="container">
      <div className="page-header">
        <h2 className="page-title">Gerenciar Filmes</h2>
        <button onClick={abrirNovo} className="btn btn-primary">Adicionar Filme</button>
      </div>

      <div className="glass admin-table-card">
        <div className="table-responsive">
          <table className="custom-table">
            <thead>
              <tr>
                <th>Pôster</th>
                <th>Título</th>
                <th>Gênero</th>
                <th>Duração</th>
                <th className="table-cell-right">Ações</th>
              </tr>
            </thead>
            <tbody>
              {filmes.map((filme) => (
                <tr key={filme.id}>
                  <td>
                    <div className="admin-film-thumb">
                      {filme.urlPoster && <img src={filme.urlPoster} alt="" />}
                    </div>
                  </td>
                  <td className="table-cell-bold">{filme.titulo}</td>
                  <td><span className="badge badge-primary">{GENERO_LABELS.genero(filme.genero)}</span></td>
                  <td>{filme.duracaoMinutos} min</td>
                  <td className="table-cell-right">
                    <div className="table-actions">
                      <button onClick={() => abrirEdicao(filme)} className="btn btn-secondary admin-btn-sm">Editar</button>
                      <button onClick={() => excluir(filme)} className="btn btn-danger admin-btn-sm">Excluir</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {mostrarModal && (
        <div className="modal-overlay">
          <div className="modal-content glass">
            <div className="modal-header">
              <h3 className="modal-title">{editando ? 'Editar Filme' : 'Novo Filme'}</h3>
              <button onClick={() => setMostrarModal(false)} className="modal-close">&times;</button>
            </div>

            <form onSubmit={salvar}>
              <div className="form-group">
                <label htmlFor="titulo">Título</label>
                <input id="titulo" type="text" className="form-control" required
                  value={titulo} onChange={(e) => setTitulo(e.target.value)} />
              </div>

              <div className="form-group">
                <label htmlFor="genero">Gênero</label>
                <select id="genero" className="form-control"
                  value={genero} onChange={(e) => setGenero(e.target.value)}>
                  {GENERO_LABELS.map((g) => (
                    <option key={g.valor} value={g.valor}>{g.nome}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="duracao">Duração (minutos)</label>
                <input id="duracao" type="number" min="1" className="form-control" required
                  value={duracao} onChange={(e) => setDuracao(e.target.value)} />
              </div>

              <div className="form-group">
                <label htmlFor="descricao">Descrição</label>
                <textarea id="descricao" className="form-control"
                  value={descricao} onChange={(e) => setDescricao(e.target.value)} />
              </div>

              <div className="form-group">
                <label htmlFor="poster">Pôster</label>
                <input id="poster" type="file" accept="image/*" className="form-control"
                  onChange={(e) => setArquivo(e.target.files[0])} />
              </div>

              <div className="modal-actions">
                <button type="button" onClick={() => setMostrarModal(false)} className="btn btn-secondary">Cancelar</button>
                <button type="submit" className="btn btn-primary">Salvar</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminFilmes;