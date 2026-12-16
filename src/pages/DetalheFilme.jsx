


import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import './DetalheFilme.css';
import { Estrelas } from '../components/Estrelas';
import { useAuth } from '../_context/AuthContext';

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

export const DetalheFilme = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [filme, setFilme] = useState(null);
  const [loading, setLoading] = useState(true);
    const [avaliacoes, setAvaliacoes] = useState([]);
     const  { user } = useAuth();
     const [nota, setNota] = useState(0);
  const [comentario, setComentario] = useState('');

  const carregarDados = async () => {
    setLoading(true);
    try {
      setFilme(await api.filmes.buscarPorId(id));
    } catch {
      navigate('/');
      return;
    }
    setLoading(false);
  };

    const carregarAvaliacoes = async () => {
    try {
      setAvaliacoes(await api.avaliacoes.listar(id));
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    carregarDados();
    carregarAvaliacoes();
  }, [id]);
    const enviarAvaliacao = async (e) => {
    e.preventDefault();

    if (nota === 0 || !comentario) {
      alert('Escolha uma nota e escreva um comentário.');
      return;
    }

    try {
      await api.avaliacoes.criar(id, { nota, comentario });
      setNota(0);
      setComentario('');
      carregarAvaliacoes();
    } catch (err) {
      alert(err.message);
    }
  };

    const media = avaliacoes.length > 0
    ? avaliacoes.reduce((soma, a) => soma + a.nota, 0) / avaliacoes.length
    : 0;

  
  if (loading) return <div className="container detalhe-loading"><p>Carregando...</p></div>;
  if (!filme) return null;

  return (
        <div className="container detalhe-container">
      <Link to="/" className="detalhe-back">← Voltar ao catálogo</Link>

      <div className="glass detalhe-card">
        <div className="detalhe-poster">
          {filme.urlPoster ? (
            <img src={filme.urlPoster} alt={`Pôster: ${filme.titulo}`} />
          ) : (
            <div className="detalhe-poster-fallback">
              <span className="detalhe-poster-emoji">🎬</span>
              <span className="detalhe-poster-filmtitle">{filme.titulo}</span>
            </div>
          )}
        </div>

        <div className="detalhe-info">
             {avaliacoes.length > 0 && (
            <div className="detalhe-rating-row">
              <Estrelas nota={Math.round(media)} />
              <span className="detalhe-rating-number">{media.toFixed(1)}</span>
              <span className="detalhe-rating-count">({avaliacoes.length} avaliações)</span>
            </div>
          )}
          <div>
            <span className="badge badge-primary detalhe-genre-badge">
              {GENERO_LABELS [filme.genero] || filme.genero}
            </span>
            <h1 className="detalhe-title">{filme.titulo}</h1>
            <p className="detalhe-duration">⏱ {filme.duracaoMinutos} minutos</p>
          </div>

          <p className="detalhe-description">{filme.descricao || 'Sem descrição disponível.'}</p>

          <Link to={`/sessoes?filmeId=${filme.id}`} className="btn btn-primary">
            Ver Sessões e Comprar Ingresso
          </Link>
        </div>
      </div>
            <div className="detalhe-grid">
        <section>
          <h2 className="detalhe-section-title">Deixe sua avaliação</h2>
                    {user ? (
            <form onSubmit={enviarAvaliacao} className="glass detalhe-form">
              <div>
                <label className="detalhe-form-label">Sua nota</label>
                <Estrelas nota={nota} aoEscolher={setNota} />
              </div>

              <div className="form-group">
                <label htmlFor="comentario">Seu comentário</label>
                <textarea id="comentario" className="form-control detalhe-textarea"
                  value={comentario} onChange={(e) => setComentario(e.target.value)} />
              </div>

              <button type="submit" className="btn btn-primary detalhe-submit-btn">Enviar avaliação</button>
            </form>
          ) : (
            <div className="glass detalhe-login-prompt">
              <p>Faça login para avaliar este filme.</p>
              <Link to="/login" className="btn btn-primary">Entrar</Link>
            </div>
          )}
        </section>

        <section>
          <h2 className="detalhe-section-title">Avaliações</h2>

          {avaliacoes.length === 0 && (
            <div className="glass detalhe-empty-state">
              <p>Ainda não há avaliações para este filme.</p>
            </div>
          )}

          <div className="detalhe-reviews-list">
            {avaliacoes.map((avaliacao) => (
              <div key={avaliacao.id} className="review-card glass">
                <div className="review-card-header">
                  <div className="review-card-meta">
                    <div className="review-card-name">{avaliacao.usuarioNome}</div>
                  </div>
                  <Estrelas nota={avaliacao.nota} />
                </div>
                <p className="review-card-comment">{avaliacao.comentario}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default DetalheFilme;








export const FilmeCard = ({ id, titulo, genero, duracaoMinutos, urlPoster, descricao }) => {
    return (
        <div className="movie-card glass glass-hover">
            {/* <div className="movie-poster-wrapper">
                <img 
                src={urlPoster} 
                alt={`Pôster do filme ${titulo}`}
                className="movie-poster" 
                />
            </div> */}

            <div className="movie-poster-wrapper">
                {urlPoster ? (
                    <img src={urlPoster} alt={`Pôster do filme ${titulo}`} className="movie-poster" />) : (
                    <div className="movie-poster-fallback">
                        <span>{titulo}</span>
                    </div>
                )}
            </div>

            <div className="movie-info">
                <h3 className="movie-title">{titulo}</h3>
                <span className="badge badge-primary movie-badge">{genero}</span>
                <p className="movie-description">{descricao}</p>
                <div className="movie-meta movie-meta--bottom">
                    <span>{duracaoMinutos} min</span>
                    <Link to={`/filmes/${id}`} className="movie-details-link">Ver detalhes &gt;</Link>
                </div>

            </div>
        </div>
    );
};

