function Spinner({ texto = 'Carregando...' }) {
  return (
    <div style={styles.container}>
      <div style={styles.spinner}>
        <div style={styles.ring}></div>
        <div style={styles.ringDois}></div>
        <div style={styles.ringTres}></div>
      </div>
      <p style={styles.texto}>{texto}</p>
    </div>
  );
}

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '40px',
    gap: '16px',
  },
  spinner: {
    position: 'relative',
    width: '60px',
    height: '60px',
  },
  ring: {
    position: 'absolute',
    inset: 0,
    border: '4px solid transparent',
    borderTop: '4px solid #22c55e',
    borderRadius: '50%',
    animation: 'spin 1s linear infinite',
  },
  ringDois: {
    position: 'absolute',
    inset: '6px',
    border: '4px solid transparent',
    borderTop: '4px solid #3b82f6',
    borderRadius: '50%',
    animation: 'spin 1.5s linear infinite reverse',
  },
  ringTres: {
    position: 'absolute',
    inset: '12px',
    border: '4px solid transparent',
    borderTop: '4px solid #f59e0b',
    borderRadius: '50%',
    animation: 'spin 2s linear infinite',
  },
  texto: {
    color: '#9ca3af',
    fontSize: '14px',
    animation: 'pulse 1.5s ease-in-out infinite',
  },
  
};

export default Spinner;
