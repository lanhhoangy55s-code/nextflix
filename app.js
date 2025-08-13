const movies = [
  {
      title: "Wind Breaker",
      year: 2024,
      genre: ["Hành động", "Anime"],
      poster: "https://image.lag.vn/upload/news/23/03/31/manga-wind-breaker-chuyen-the-anime-2_MUNS.jpg",
      description: "Những học sinh bất hảo bảo vệ thị trấn của mình.",
      director: "Toshifumi Akai",
      cast: "Shoya Chiba; Yuichi Nakamura"
  },
  {
      title: "Attack on Titan",
      year: 2023,
      genre: ["Hành động", "Fantasy"],
      poster: "https://w0.peakpx.com/wallpaper/483/153/HD-wallpaper-armored-and-attack-t-attack-titan-armored-titan-thumbnail.jpg",
      description: "Cuộc chiến chống lại Titan khổng lồ.",
      director: "Higuchi Shinji",
      cast: "Haruma Miura; Kiko Mizuhara; Kanata Hongō"
  },
  {
      title: "Your Name",
      year: 2016,
      genre: ["Lãng mạn", "Anime"],
      poster: "https://i.pinimg.com/474x/47/e2/e5/47e2e54bf6031adabce88e9fe58c1bd6.jpg",
      description: "Hai người lạ kết nối qua giấc mơ kỳ bí.",
      director: "Shinkai Makoto",
      cast: "Kamiki Ryunosuke; Kamishiraishi Mone;"
  }
];

const movieList = document.getElementById("movie-list");
const searchInput = document.getElementById("search-input");
const themeToggle = document.getElementById("theme-toggle");

const modal = document.getElementById("movie-modal");
const closeModalBtn = document.getElementById("close-modal");
const modalPoster = document.getElementById("modal-poster");
const modalTitle = document.getElementById("modal-title");
const modalYear = document.getElementById("modal-year");
const modalGenre = document.getElementById("modal-genre");
const modalDescription = document.getElementById("modal-description");
const modalDirector = document.getElementById("modal-director");
const modalCast = document.getElementById("modal-cast");

function renderMovies(list) {
  movieList.innerHTML = "";
  list.forEach(movie => {
      const card = document.createElement("div");
      card.className = "movie-card";
      card.innerHTML = `<img src="${movie.poster}" alt="${movie.title}">`;
      card.addEventListener("click", () => openModal(movie));
      movieList.appendChild(card);
  });
}

function openModal(movie) {
  modal.style.display = "flex";
  modalPoster.src = movie.poster;
  modalTitle.textContent = movie.title;
  modalYear.textContent = movie.year;
  modalGenre.textContent = movie.genre.join(", ");
  modalDescription.textContent = movie.description;
  modalDirector.textContent = movie.director;
  modalCast.textContent = movie.cast;
}

closeModalBtn.addEventListener("click", () => modal.style.display = "none");
window.addEventListener("click", e => {
  if (e.target === modal) modal.style.display = "none";
});

function filterMovies() {
  const term = searchInput.value.toLowerCase();
  const filtered = movies.filter(m => m.title.toLowerCase().includes(term));
  renderMovies(filtered);
}

searchInput.addEventListener("input", () => {
  clearTimeout(searchInput.timer);
  searchInput.timer = setTimeout(filterMovies, 300);
});

if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark-mode");
}

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  localStorage.setItem("theme", document.body.classList.contains("dark-mode") ? "dark" : "light");
});

renderMovies(movies);
