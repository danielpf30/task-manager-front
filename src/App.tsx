import { useTasks } from "./hooks/useTasks"
function App() {
  const { tasks, loading, error } = useTasks();

  if (loading) {
    return <h1> Conectando com o Spring Boot...</h1>;
  }

  if (error) {
    return <h1> Erro na API: {error} </h1>;
  }
  return (
    <div>
      <h1> Testando conexão com o Backend</h1>
      <p>Tasks: {tasks.length} tasks encontradas no DB</p>
      {/* Componentes serão importados aqui */}
      <pre style={{ background: '#eee', padding: '10px' }}>
        {JSON.stringify(tasks, null, 2)}
      </pre>
    </div>
  )
}

export default App
