import { useState } from 'react';
import { usePersonagens, useBusca } from './hooks/usePersonagens';
import CardPersonagem from './components/CardPersonagem';
import Spinner from './components/spinner';
import "./index.css"



function App() {
  const [page, setPage] = useState(1);
  const [busca, setBusca] = useState('');
  const [termoBusca, setTermoBusca] = useState('');

  const { data: todos, isLoading: loadingTodos } = usePersonagens(page);
  const { data: filtrados, isLoading: loadingBusca } = useBusca(termoBusca);

  const dados = termoBusca ? filtrados : todos;
  const loading = termoBusca ? loadingBusca : loadingTodos;

  function handleBusca(e) {
    e.preventDefault();
    setTermoBusca(busca);
    setPage(1);
  }

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px' }}>
      <h1>Rick and Morty</h1>

      <form onSubmit={handleBusca} style={{ marginBottom: '20px' }}>
        <input
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          placeholder="Buscar personagem..."
          style={{ padding: '8px', marginRight: '8px', width: '250px' }}
        />
        <button type="submit">Buscar</button>
        {termoBusca && (
          <button type="button" onClick={() => { setTermoBusca(''); setBusca(''); }}>
            Limpar
          </button>
        )}
      </form>

      {loading ? <Spinner texto="Carregando personagens..." /> : (
        <>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
            gap: '16px',
          }}>
            {dados?.results?.map((p) => (
              <CardPersonagem key={p.id} personagem={p} />
            ))}
          </div>

          {!termoBusca && (
            <div style={{ marginTop: '20px', textAlign: 'center' }}>
              <button
                onClick={() => setPage((p) => p - 1)}
                disabled={!dados?.info?.prev}
              >
                Anterior
              </button>
              <span> Página {page} de {dados?.info?.pages} </span>
              <button
                onClick={() => setPage((p) => p + 1)}
                disabled={!dados?.info?.next}
              >
                Próxima
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default App;
