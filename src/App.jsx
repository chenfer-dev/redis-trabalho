import logo from "./assets/redis.webp";
function App() {
  return (
    <div className="container">
      <h1>Redis</h1>
      <h3>Banco de Dados NoSQL em Memória</h3>

        <img src={logo} alt="Redis Logo" className="logo" />

      <p>
        O Redis é um banco de dados NoSQL extremamente rápido que funciona em
        memória. Ele é muito utilizado para cache, filas e sistemas que exigem
        alta performance.
      </p>

      <h2>Características</h2>
      <ul>
        <li>Alta performance</li>
        <li>Armazenamento em memória</li>
        <li>Suporte a listas, hashes e sets</li>
        <li>Usado em sistemas modernos</li>
      </ul>

      <h2>Para que serve?</h2>
      <ul>
        <li>Cache de dados</li>
        <li>Sessões de usuários</li>
        <li>Filas e mensageria</li>
        <li>Dados temporários</li>
      </ul>

      <h2>Vantagens</h2>
      <ul>
        <li>Extremamente rápido 🚀</li>
        <li>Fácil de usar</li>
        <li>Alta escalabilidade</li>
        <li>Grande comunidade</li>
      </ul>

      <h2>Desvantagens</h2>
      <ul>
        <li>Alto uso de memória RAM</li>
        <li>Não ideal para dados permanentes</li>
      </ul>

      <h2>Links importantes</h2>
      <div className="links">
        <a href="https://redis.io" target="_blank">
          Site Oficial
        </a>

        <a href="https://github.com/redis/redis" target="_blank">
          GitHub
        </a>

        <a href="https://redis.io/docs/" target="_blank">
          Documentação
        </a>
      </div>

      <footer>
        <p>João Gabriel, Gustavo, Murilo, Samuel </p>
      </footer>
    </div>
  );
}

export default App;