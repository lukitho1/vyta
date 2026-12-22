# Mídia do cadastro do Vyta: créditos e como trocar

Esta pasta guarda as fotos e os vídeos das telas de cadastro (14 telas). O código só lê os arquivos pelo objeto
`ONBOARDING_MEDIA`, no começo do bloco "Cadastro em 14 telas" do `index.html`. Para trocar uma imagem, basta
substituir o arquivo com o mesmo nome; para usar outro nome, mude só o caminho nesse objeto.

## Arquivos

| Arquivo | Onde aparece | Formato |
|---|---|---|
| `hero-demo.mp4` | Tela 01 (abertura), dentro do celular | 540 x 1168, H.264, 30 quadros/s, 10 s, sem som, em loop, até 1,5 MB |
| `hero-demo-poster.webp` | Tela 01, enquanto o vídeo carrega, quando o celular bloqueia a reprodução automática e com "reduzir movimento" | 540 x 1168, WebP |
| `plano-pronto.mp4` | Tela 14 (plano pronto), no cartão do topo, mudo e em loop | 736 x 414, H.264, 5 s, sem som, até 1 MB |
| `track-peso.webp` | Emagrecimento (Telas 04 e 14) | WebP, até 900 px de largura e 120 KB |
| `track-sono.webp` | Sono | igual |
| `track-ener.webp` | Energia | igual |
| `track-ansi.webp` | Ansiedade | igual |
| `track-foco.webp` | Foco, e também a Tela 14 de quem só organiza o que já usa, sem objetivo | igual |
| `track-forca.webp` | Força | igual |
| `track-pele.webp` | Pele, cabelo e unhas | igual |
| `track-art.webp` | Articulações | igual |

Sem o vídeo da Tela 01 (erro de carregamento ou economia de dados ligada no celular), aparece um celular desenhado em
CSS, com animação leve (`ox1Mock` e as classes `.ox1-mock` no CSS). Na Tela 14, sem o vídeo (erro, economia de dados,
"reduzir movimento" ou reprodução automática bloqueada, como no modo de pouca energia do iPhone), fica a foto da trilha.

Todas as fotos das trilhas usam `object-fit: cover` com `object-position: center 25%`, para o rosto e a parte de cima
das pessoas nunca saírem do cartão.

## Créditos

Sono, Ansiedade e Força vêm do Pexels, com a licença do Pexels: uso gratuito, inclusive comercial, sem exigência de
atribuição, com permissão para editar. Não é permitido vender a foto sem alteração nem sugerir que as pessoas ou marcas
da foto apoiam o produto.

As fotos de Emagrecimento, Energia, Foco, Pele e Articulações e o vídeo da Tela 14 foram escolhidos pela equipe em
22/12. Antes do lançamento, registre aqui a fonte e a licença de cada um; nas fotos com pessoas, a licença precisa
cobrir o uso da imagem delas em um app de saúde.

| Arquivo | Imagem | Autor | Fonte e licença |
|---|---|---|---|
| `track-peso.webp` | Prato com salmão, batatas e brócolis | a registrar | a registrar |
| `track-sono.webp` | Cama com lençol branco e folha de costela-de-adão | Harry Page (Pexels) | https://www.pexels.com/photo/3231743/ |
| `track-ener.webp` | Pessoa alongando perto da janela, na luz do sol | a registrar | a registrar |
| `track-ansi.webp` | Xícara de chá com flores secas em fundo verde-claro | Feyza Daştan (Pexels) | https://www.pexels.com/photo/10584487/ |
| `track-foco.webp` | Mesa com caderno, notebook e café, vista de cima | a registrar | a registrar |
| `track-forca.webp` | Halteres na luz do sol | Anete Lusina (Pexels) | https://www.pexels.com/photo/16513597/ |
| `track-pele.webp` | Rosto de mulher com a pele na luz do sol | a registrar | a registrar |
| `track-art.webp` | Mulher fazendo afundo num gramado | a registrar | a registrar |
| `plano-pronto.mp4` | Quarto com a luz do sol entrando pela janela | a registrar | a registrar |
| `hero-demo.mp4` e poster | Gravação de tela do próprio Vyta, no modo demonstração (dados fictícios, sem foto de rosto) | equipe | próprio |

As fotos anteriores dessas cinco trilhas (Pexels) ficaram guardadas na pasta do projeto, fora do site.

## Como trocar uma foto

1. Use foto ou vídeo com licença para uso comercial (banco de imagens com licença clara; nunca imagens de busca ou de
   redes sociais sem a licença do autor). Estilo do Vyta: luz natural, minimalista, paleta neutra ou botânica, sem
   marcas, sem remédios, seringas ou frascos.
2. Exporte em WebP com até 900 px de largura e até 120 KB. Fotos sem pessoas podem ser 4:3 (900 x 675). Fotos com
   pessoas podem manter a proporção (retrato): o cartão recorta com `center 25%`, que deixa o rosto e a parte de cima à
   vista. O texto da trilha fica embaixo, sobre um degradê escuro.
3. Substitua o arquivo com o mesmo nome nesta pasta.
4. Se o recorte ficar ruim, ajuste `pos` da trilha em `ONBOARDING_MEDIA.tracks` (é o `object-position` do CSS; hoje
   todas usam `'center 25%'`; `'center 10%'` mostra mais da parte de cima).
5. Atualize a tabela de créditos acima.

Na pasta do projeto (fora do site) há uma ferramenta que faz a conversão: ponha o original em
`referencias/fotos_cadastro_originais/` com o nome da trilha no começo (ex.: `sono_123456.jpg`) e rode
`python ferramentas/fotos_cadastro.py sono`. Lá também fica a escolha entre recortar em 4:3 ou manter a proporção.

## Como trocar os vídeos

- Tela 01, regravar com o app atualizado: `python ferramentas/video_abertura/gravar.py` (passo a passo para deixar o
  navegador de teste pronto em `testes/cadastro14/LEIA.md`, na pasta do projeto).
- Tela 01, vídeo feito por fora: exporte em 540 x 1168 (ou outra medida na proporção 540:1168), H.264, sem som, até
  1,5 MB e com "fast start":
  `ffmpeg -i entrada.mov -vf "fps=30,scale=540:1168,format=yuv420p" -c:v libx264 -crf 26 -profile:v main -movflags +faststart -an hero-demo.mp4`
  e gere o quadro parado: `ffmpeg -i hero-demo.mp4 -frames:v 1 -c:v libwebp -quality 80 hero-demo-poster.webp`.
- Tela 14: até 5 s, sem som, H.264, até 1 MB:
  `ffmpeg -i original.mp4 -t 5 -an -c:v libx264 -crf 23 -profile:v main -pix_fmt yuv420p -movflags +faststart plano-pronto.mp4`.
- Nenhum vídeo pode mostrar dados reais de ninguém, nome de remédio com dose de outra pessoa, preço, marca ou link.

## Depoimentos (Tela 13)

Desde 22/12, por decisão dos donos, a Tela 13 mostra dois exemplos ilustrativos (Camila R. e Rafael M., nomes
fictícios), com avatar só com as iniciais e a legenda "Exemplos ilustrativos da versão piloto. Em breve, relatos reais
de quem usa o Vyta." acima dos cartões. Ficam na lista `PILOT_TESTIMONIALS` com `exemplo:true`; a legenda aparece
enquanto houver um exemplo na tela. Relato real, com autorização por escrito de quem escreveu, entra sem `exemplo`:
`{texto:'Frase curta.',autor:'Primeiro nome e inicial',ini:'AB',trilha:'sono'}`. Nunca foto de pessoa real num
exemplo, nunca promessa de resultado de saúde.

## Publicar

A pasta `assets/onboarding/` precisa ir junto com o `index.html` (no GitHub, enviar em `assets/onboarding`). O
`sw.js` guarda as fotos para abrir sem internet e deixa os vídeos sempre pela rede.
