


import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import './DetalheFilme.css';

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

  useEffect(() => {
    carregarDados();
  }, [id]);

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

