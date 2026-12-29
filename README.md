# Portal de Viagens - Otimização de Performance

Portal em Next.js e TypeScript com destinos do Brasil, usado como base para um exercício de análise e otimização de performance.

## Gargalos identificados
- Imagens carregadas de um servidor externo (Wikimedia), sem conversão nem redimensionamento pelo Next (`unoptimized`).
- Dependência da API da Wikipédia para montar a página de destinos.
- Imagens reserva citadas no código, mas inexistentes no projeto.

## Melhorias aplicadas
- Fotos baixadas, redimensionadas (800x480) e convertidas para WebP (`scripts/baixar-imagens.mjs`).
- Entrega otimizada em AVIF/WebP com `next/image`, `sizes` e qualidade 60.
- Primeira imagem com carregamento prioritário e as demais com lazy loading.
- Remoção da busca na API e do código sem uso.
- Minificação de HTML, CSS e JS pelo build de produção do Next.
- Não havia bibliotecas pesadas para substituir.
- Extra: botão de modo claro/escuro.

## Comparativo (Lighthouse, Mobile, página /destinos)
| Métrica | Antes | Depois |
|---|---|---|
| Desempenho | 99 | 99 |
| First Contentful Paint | 0,9 s | 0,6 s |
| Speed Index | 0,9 s | 0,6 s |
| Largest Contentful Paint | 2,1 s | 2,2 s |
| Total Blocking Time | 10 ms | 20 ms |
| Cumulative Layout Shift | 0 | 0 |

O maior ganho foi no FCP e no Speed Index (cerca de 33%). O LCP e o TBT ficaram praticamente estáveis, pois o projeto já partia de uma nota alta.

### Antes
![Relatório antes](relatorios/antes.png)

### Depois
![Relatório depois](relatorios/depois.png)

## Como executar
```bash
npm ci
npm run build
npm run start
```
Acesse http://localhost:3000
