import { useState } from 'react';

function CardEpisodio({ episodio }) {
  const [expandido, setExpandido] = useState(false);

  return (
    <div style={styles.card}>
      <div
        onClick={() => setExpandido(!expandido)}
        style={styles.header}
      >
        <strong>{episodio.episode}</strong>
        <span>{episodio.name}</span>
        <span style={styles.seta}>{expandido ? '▲' : '▼'}</span>
      </div>

      {expandido && (
        <div style={styles.detalhes}>
          <p><strong>Data:</strong> {episodio.air_date}</p>
          <p><strong>Personagens:</strong> {episodio.characters.length}</p>
        </div>
      )}
    </div>
  );
}

const styles = {
  card: {
    background: '#16213e',
    borderRadius: '6px',
    marginBottom: '6px',
    overflow: 'hidden',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '8px',
    cursor: 'pointer',
    gap: '8px',
  },
  seta: {
    fontSize: '10px',
    color: '#9ca3af',
  },
  detalhes: {
    padding: '0 8px 8px 8px',
    borderTop: '1px solid #333',
    fontSize: '14px',
  },
};

export default CardEpisodio;
