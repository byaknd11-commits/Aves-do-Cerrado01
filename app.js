const busca = document.querySelector("#busca");
const grupo = document.querySelector("#grupo");
const ordem = document.querySelector("#ordem");
const soFavoritos = document.querySelector("#so-favoritos");
const lista = document.querySelector("#lista-aves");
const resumo = document.querySelector("#resumo");
const semResultados = document.querySelector("#sem-resultados");
const erro = document.querySelector("#erro");

let aves = [];
let favoritos = JSON.parse(localStorage.getItem("avesFavoritas") || "[]");

function criarElemento(tag, texto, classe) {
  const elemento = document.createElement(tag);
  if (texto !== undefined) elemento.textContent = texto;
  if (classe) elemento.className = classe;
  return elemento;
}

function salvarFavoritos() {
  localStorage.setItem("avesFavoritas", JSON.stringify(favoritos));
}

function criarCartao(ave) {
  const article = criarElemento("article", undefined, "card-ave");
  const img = document.createElement("img");
  img.src = ave.imagem;
  img.alt = ave.alt;
  img.width = 900;
  img.height = 560;
  img.loading = "lazy";
  article.append(img);

  const conteudo = criarElemento("div", undefined, "card-conteudo");
  conteudo.append(criarElemento("h3", ave.nome));
  conteudo.append(criarElemento("p", ave.nome_cientifico, "nome-cientifico"));
  conteudo.append(criarElemento("p", `${ave.grupo} • ${ave.porte_cm} cm`));
  conteudo.append(criarElemento("p", `Habitat: ${ave.habitat.ambiente}`, "detalhes"));
  conteudo.append(criarElemento("p", `Atividade: ${ave.habitat.atividade}`, "detalhes"));

  const tags = criarElemento("div", undefined, "tags");
  ave.tags.forEach(tag => tags.append(criarElemento("span", tag, "tag")));
  conteudo.append(tags);

  const botao = criarElemento("button", favoritos.includes(ave.id) ? "★ Favorita" : "☆ Favoritar", "favorito");
  botao.type = "button";
  botao.setAttribute("aria-pressed", String(favoritos.includes(ave.id)));
  botao.setAttribute("aria-label", `${favoritos.includes(ave.id) ? "Remover dos favoritos" : "Adicionar aos favoritos"}: ${ave.nome}`);
  botao.addEventListener("click", () => {
    if (favoritos.includes(ave.id)) favoritos = favoritos.filter(id => id !== ave.id);
    else favoritos.push(ave.id);
    salvarFavoritos();
    renderizar();
  });
  conteudo.append(botao);
  article.append(conteudo);
  return article;
}

function renderizar() {
  const termo = busca.value.trim().toLocaleLowerCase("pt-BR");
  let filtradas = aves.filter(ave => {
    const texto = [ave.nome, ave.nome_cientifico, ave.grupo, ...ave.tags, ave.habitat.ambiente]
      .join(" ").toLocaleLowerCase("pt-BR");
    const correspondeBusca = texto.includes(termo);
    const correspondeGrupo = grupo.value === "todos" || ave.grupo === grupo.value;
    const correspondeFavorito = !soFavoritos.checked || favoritos.includes(ave.id);
    return correspondeBusca && correspondeGrupo && correspondeFavorito;
  });

  if (ordem.value === "nome") filtradas.sort((a,b) => a.nome.localeCompare(b.nome, "pt-BR"));
  if (ordem.value === "porte-maior") filtradas.sort((a,b) => b.porte_cm - a.porte_cm);
  if (ordem.value === "porte-menor") filtradas.sort((a,b) => a.porte_cm - b.porte_cm);

  lista.replaceChildren(...filtradas.map(criarCartao));
  semResultados.hidden = filtradas.length !== 0;

  const totais = filtradas.reduce((acc, ave) => {
    acc.quantidade += 1;
    acc.somaPorte += ave.porte_cm;
    if (ave.ameacada) acc.ameacadas += 1;
    return acc;
  }, { quantidade: 0, somaPorte: 0, ameacadas: 0 });
  const media = totais.quantidade ? (totais.somaPorte / totais.quantidade).toFixed(1) : "0";
  resumo.textContent = `${totais.quantidade} ave(s) encontradas • Porte médio: ${media} cm • Espécies marcadas como ameaçadas nos dados: ${totais.ameacadas}`;
}

async function carregarAves() {
  try {
    const resposta = await fetch("dados.json");
    if (!resposta.ok) throw new Error("Falha ao carregar dados.json");
    aves = await resposta.json();
    if (!Array.isArray(aves)) throw new Error("Formato de dados inválido");
    renderizar();
    lista.setAttribute("aria-busy", "false");
  } catch (erroCarga) {
    console.error(erroCarga);
    erro.hidden = false;
    resumo.textContent = "Os dados não puderam ser carregados.";
    lista.setAttribute("aria-busy", "false");
  }
}

[busca, grupo, ordem, soFavoritos].forEach(controle => {
  controle.addEventListener(controle === busca ? "input" : "change", renderizar);
});

carregarAves();
