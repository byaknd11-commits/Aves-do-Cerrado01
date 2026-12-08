# Registro de SEO — Aves do Cerrado

## Tema e palavras-chave
- Tema: aves do Cerrado brasileiro.
- Palavra-chave principal: aves do Cerrado.
- Palavras-chave secundárias: pássaros brasileiros; biodiversidade do Cerrado; catálogo de aves do Cerrado.

## Decisões tomadas
- Cada página possui `title` e `meta description` próprios.
- Foram adicionadas canonical URLs, Open Graph, favicon e dados estruturados JSON-LD.
- O site possui duas páginas conectadas por links internos descritivos.
- O catálogo carrega `dados.json` com `fetch` e `async/await`.
- As imagens locais estão em WebP, possuem `alt`, `width`, `height` e carregamento lazy quando estão fora da primeira tela.
- `robots.txt` e `sitemap.xml` ficam na raiz do site.
- O catálogo permite busca, filtro por grupo, ordenação, resumo com `reduce` e favoritos em `localStorage`.

## Antes e depois — preencher após medir
| Métrica | Antes | Depois |
|---|---:|---:|
| Lighthouse SEO (celular) | Preencher | Meta: 95 ou mais |
| Lighthouse Acessibilidade | Preencher | Meta: 90 ou mais |
| Desempenho | Preencher | Preencher |
| Boas práticas | Preencher | Preencher |

## Como medir
1. Publique o site em uma hospedagem.
2. Abra o Chrome DevTools ou PageSpeed Insights.
3. Execute o Lighthouse em modo celular antes das alterações, se houver uma versão anterior.
4. Execute novamente depois das alterações.
5. Registre os resultados reais na tabela acima.

## Antes de publicar
- Substitua `https://seudominio.com` pelo domínio real em canonical, Open Graph, JSON-LD, `robots.txt` e `sitemap.xml`.
- Confira os nomes científicos, descrições e status de conservação com fontes atualizadas.
- Os desenhos das aves são ilustrações estilizadas, não fotografias de identificação científica.
