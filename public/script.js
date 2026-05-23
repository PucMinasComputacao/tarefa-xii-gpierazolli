const API_KEY = "6f6a846e752805d5d15b97e63749eebd";

const BASE_URL = "https://api.themoviedb.org/3";
const IMAGE_URL = "https://image.tmdb.org/t/p/w500";

const movieList = document.getElementById("movie-list");
const message = document.getElementById("message");
const searchInput = document.getElementById("search");
const btnSearch = document.getElementById("btnSearch");

async function fetchMovies(query = "") {

  try {

    showMessage("Carregando filmes...");

    let url = "";

    if (query) {
      url = `${BASE_URL}/search/movie?api_key=${API_KEY}&language=pt-BR&query=${query}`;
    } else {
      url = `${BASE_URL}/movie/popular?api_key=${API_KEY}&language=pt-BR`;
    }

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("Erro na requisição");
    }

    const data = await response.json();

    showMessage("");

    return data.results;

  } catch (error) {

    showMessage("Erro ao carregar filmes");

    console.error(error);

    return [];
  }
}

function createMovieCard(movie) {

  const card = document.createElement("div");
  card.classList.add("movie-card");

  const image = document.createElement("img");

  if (movie.poster_path) {
    image.src = IMAGE_URL + movie.poster_path;
  } else {
    image.src = "";
  }

  const title = document.createElement("h2");
  title.textContent = movie.title;

  const year = document.createElement("p");
  year.textContent =
    "Ano: " + (movie.release_date?.split("-")[0] || "Não informado");

  const rating = document.createElement("p");
  rating.textContent = "Nota: " + movie.vote_average;

  const overview = document.createElement("p");

  overview.textContent =
    movie.overview.substring(0, 120) + "...";

  card.appendChild(image);
  card.appendChild(title);
  card.appendChild(year);
  card.appendChild(rating);
  card.appendChild(overview);

  return card;
}

function renderMovies(movies) {

  movieList.innerHTML = "";

  if (movies.length === 0) {

    showMessage("Nenhum filme encontrado");

    return;
  }

  movies.forEach(movie => {

    const card = createMovieCard(movie);

    movieList.appendChild(card);
  });
}

function showMessage(text) {
  message.textContent = text;
}

async function init() {

  const movies = await fetchMovies();

  renderMovies(movies);
}

btnSearch.addEventListener("click", async () => {

  const query = searchInput.value;

  const movies = await fetchMovies(query);

  renderMovies(movies);
});

init();
  