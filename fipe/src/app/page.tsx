"use client"
import { useEffect, useState } from "react"
import "./fipe/fipe.css";
  
type Marca = {
  code: string;
  name: string;
};

type Modelo ={
  code: string;
  name: string;
}

type Ano ={
  code: string;
  name: string;
}

type Veiculo={
  brand: string;
  model:string
  modelYear:string
  price:string
}
export default function Home() {

  const [marcas, setMarcas] = useState<Marca[]>([]);
  const [modelos, setModelos] = useState<Modelo[]>([]);
  const [anos, setAnos] = useState<Ano[]>([]);

  const [marcaSelecionada, setMarcaSelecionada] = useState("");
  const [modeloSelecionado, setModeloSelecionado] = useState("");
  const [anoSelecionado, setAnoSelecionado] = useState("");

const [veiculo, setVeiculo] = useState<Veiculo | null>(null);

  useEffect(() => {
    async function buscarMarcas() {
      try {
        const resposta = await fetch(`https://parallelum.com.br/fipe/api/v2/cars/brands`);
        const dados = await resposta.json();
        setMarcas(dados);
      } catch (erro) {
        console.error("Erro ao buscar marcas:", erro);
      }
    }

    buscarMarcas();
  }, []);

  useEffect(()=> {
    if(!marcaSelecionada)
      return;
      async function buscarModelos(){
        const res  = await fetch(`https://parallelum.com.br/fipe/api/v2/cars/brands/${marcaSelecionada}/models`)
        const dados = await res.json();
        setModelos(dados);
      }
      buscarModelos();
  },[marcaSelecionada])

  useEffect(() => {
  if (!modeloSelecionado) return;

  async function buscarAnos() {
    const res = await fetch(
      `https://parallelum.com.br/fipe/api/v2/cars/brands/${marcaSelecionada}/models/${modeloSelecionado}/years`
    );

    const dados = await res.json();
    setAnos(dados);
  }

    buscarAnos();
  }, [modeloSelecionado]);
  async function buscarVeiculo(){
    if (!marcaSelecionada || !modeloSelecionado || !anoSelecionado) {
      alert("Preencha tudo");
      return;
    }
    const res = await fetch(`https://parallelum.com.br/fipe/api/v2/cars/brands/${marcaSelecionada}/models/${modeloSelecionado}/years/${anoSelecionado}`)
    const dados = await res.json();
    setVeiculo(dados);
  }

  return (
    <main className="container">
      <h1>Consulta FIPE</h1>

      <div className="campo">
        <label>Marca</label>

        <select
          value={marcaSelecionada}
          onChange={(e) => {
            setMarcaSelecionada(e.target.value);
            setModeloSelecionado("");
            setAnoSelecionado("");
            setModelos([]);
            setAnos([]);
            setVeiculo(null);
          }}
        >
          <option value="">Selecione uma marca</option>

          {marcas.map((marca) => (
            <option key={marca.code} value={marca.code}>
              {marca.name}
            </option>
          ))}
        </select>
        <select value={modeloSelecionado} onChange={(e) => setModeloSelecionado(e.target.value)} disabled={!marcaSelecionada}  
          /* so vai dx selecionar um modelo caso tenha uma marca selecionada */ 
          >
          <option value="">Selecione um modelo</option>

          {modelos.map((modelo) => (
            <option key={modelo.code} value={modelo.code}>
              {modelo.name}
            </option>
          ))}
        </select>
        <select value={anoSelecionado}onChange={(e) => setAnoSelecionado(e.target.value)}
        >
          <option value="">Selecione o ano</option>

          {anos.map((ano) => (
            <option key={ano.code} value={ano.code}>
              {ano.name}
            </option>
          ))}
        </select>
        <button onClick={buscarVeiculo}>Pesquisar</button>
      </div>
          
      {veiculo && (
      <div>
        <p><strong>Marca:</strong> {veiculo.brand}</p>
        <p><strong>Modelo:</strong> {veiculo.model}</p>
        <p><strong>Ano:</strong> {veiculo.modelYear}</p>
        <p><strong>Preço:</strong> {veiculo.price}</p>
      </div>
    )}
    </main>
  );
  
}
