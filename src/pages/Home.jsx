import { useState, useEffect } from "react";
import ProdutoCard from "../components/ProdutoCard";

function Home() {
  const [produtos, setProdutos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({
  nome: "",
  preco: "",
  descricao: "",
  imagem: ""
});

  useEffect(() => {
    setTimeout(() => {
      setProdutos([
        { nome: "Camiseta", preco: "49.90", descricao: "Confortável", imagem: "https://via.placeholder.com/150" },
        { nome: "Tênis", preco: "199.90", descricao: "Esportivo", imagem: "https://via.placeholder.com/150" }
      ]);
      setLoading(false);
    }, 2000);
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  function handleSubmit(e) {
  e.preventDefault();
  setProdutos([...produtos, { ...form }]); // Agora ele usa todos os dados do form, incluindo a imagem
  setForm({ nome: "", preco: "", descricao: "", imagem: "" });
}

  return (
    <div>
      <h1>Catálogo de Produtos</h1>
      <form onSubmit={handleSubmit}>
        <input name="nome" placeholder="Nome" value={form.nome} onChange={handleChange} required />
        <input name="preco" type="number" placeholder="Preço" value={form.preco} onChange={handleChange} required />
        <textarea name="descricao" placeholder="Descrição" value={form.descricao} onChange={handleChange} required />
        <input name="imagem" type="url" placeholder="Link da Imagem" value={form.imagem} onChange={handleChange} />
        <button type="submit">Adicionar</button>
      </form>

      {loading ? <p>Carregando...</p> : (
        <div className="grid">
          {produtos.map((p, i) => <ProdutoCard key={i} {...p} />)}
        </div>
      )}
    </div>
  );
}
export default Home;