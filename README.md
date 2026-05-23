[![Review Assignment Due Date](https://classroom.github.com/assets/deadline-readme-button-22041afd0340ce965d47ae6ef1cefeee28c7c493a6346c4f15d667ab976d596c.svg)](https://classroom.github.com/a/Bzc59wLb)
# Trabalho Prático - Semana 12

Nesta atividade, você vai utilizar a Fetch API para consumir dados reais de filmes a partir da The Movie DB (TMDBLinks to an external site.) e montar uma página que liste os resultados em cards, incluindo uma funcionalidade de pesquisa ou filtro. A ideia é que você pratique o fluxo completo de requisição assíncrona → tratamento dos dados → renderização no DOM → interação do usuário.

A atividade foi pensada para ser concluída em até 1h no laboratório, usando Visual Studio Code e um navegador.

 

Habilidades a serem trabalhadas
Consumo de APIs externas por meio de requisições assíncronas com Fetch API
Processamento de dados em JSON retornado pela APIs RESTful
Apresentação dinâmica de dados em páginas via manipulação do DOM
Implementação de lógicas de programação para montagem de componentes e pesquisa ou filtro de dados
Tratamento básico de erros em requisições

## Informações Gerais

- Nome: Gabriela Pinheiro Pierazolli
- Matricula: 913548

## Prints do trabalho

<<  COLOQUE A IMAGEM - TELA DE CARDS DE PRODUTOS - AQUI >>
[!Cards](images/card.png)

<<  COLOQUE A IMAGEM - TELA DE DETALHE DO PRODUTO - AQUI >>
[!Detalhe](images/detalhes.png)

<<  COLOQUE A IMAGEM - TELA DO CONSOLE - AQUI >>
[!Console](images/console.png)

## Endpoint utilizado

Foi utilizado o endpoint de filmes populares da API do TMDB: ```txt , /movie/popular

## Descrição

O projeto realiza requisições assíncronas utilizando a Fetch API para consumir dados da API do TMDB. Os dados recebidos em formato JSON são tratados no JavaScript e renderizados dinamicamente no DOM em formato de cards contendo imagem, título, nota, ano e descrição dos filmes. Também foi implementada uma funcionalidade de pesquisa por nome de filme, permitindo atualizar a listagem de forma dinâmica.
