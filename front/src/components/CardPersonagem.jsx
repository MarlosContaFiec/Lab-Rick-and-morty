import { useState } from 'react';
import { useEpisodios } from '../hooks/useEpisodios';
import CardEpisodio from './CardEpisodio';

function CardPersonagem({ personagem }) {
  const [expandido, setExpandido] = useState(false);
  const { data: episodios, isLoading } = useEpisodios(
    expandido ? personagem.episode : null
  );

  const statusCor = {
    Alive: '#22c55e',
    Dead: '#ef4444',
    unknown: '#9ca3af',
  };

  return (
    <div style={styles.card}>
      {/* Imagem */}
      <img
        src={personagem.image}
        alt={personagem.name}
        style={styles.imagem}
      />

      {/* Informações */}
      <div style={styles.info}>
        <h3 style={styles.nome}>{personagem.name}</h3>
        <p>
          <span style={{ color: statusCor[personagem.status] }}>●</span>
          {' '}{personagem.status} — {personagem.species}
        </p>
        <p style={styles.label}>Origem: {personagem.origin.name}</p>
        <p style={styles.label}>Local: {personagem.location.name}</p>

        {/* Botão expandir */}
        <button
          onClick={() => setExpandido(!expandido)}
          style={styles.botao}
        >
          {expandido ? '▲ Fechar episódios' : '▼ Ver episódios'}
        </button>

        {/* Lista de episódios */}
        {expandido && (
          <div style={styles.episodios}>
            {isLoading ? (
              <p>Carregando episódios...</p>
            ) : (
              episodios?.map((ep) => (
                <CardEpisodio key={ep.id} episodio={ep} />
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  card: {
    border: '1px solid #333',
    borderRadius: '12px',
    overflow: 'hidden',
    background: '#1a1a2e',
    transition: 'transform 0.2s',
  },
  imagem: {
    width: '100%',
    height: '200px',
    objectFit: 'cover',
    display: 'block',
  },
  info: {
    padding: '12px',
  },
  nome: {
    margin: '0 0 8px 0',
    fontSize: '18px',
  },
  label: {
    color: '#9ca3af',
    fontSize: '14px',
    margin: '2px 0',
  },
  botao: {
    marginTop: '8px',
    padding: '6px 12px',
    background: '#333',
    color: '#fff',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    width: '100%',
  },
  episodios: {
    marginTop: '10px',
    borderTop: '1px solid #333',
    paddingTop: '10px',
    maxHeight: '300px',
    overflowY: 'auto',
  },
};

export default CardPersonagem;
