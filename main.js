const API_KEY = "791aa186293f79a95a844990def407a8";

const moviecard = document.querySelector(".moviecard");
const input = document.querySelector("input");
const button = document.querySelector("button");

async function getmovie() {

        const response = await fetch("https://api.themoviedb.org/3/movie/popular?api_key=791aa186293f79a95a844990def407a8");


        const data = await response.json();
         
        displaymovie(data.results);
   

}
getmovie();


function displaymovie(movies){
    moviecard.innerHTML = movies.map(movie => `
        
                <div class="movie">
        <img src="https://image.tmdb.org/t/p/w500${movie.poster_path}" alt="">
        <h2>${movie.title}</h2>
        <p><strong>Year:</strong>${movie.release_date}</p>
        <p><strong>IMDb Rating:</strong>${movie.vote_average}</p>
    </div>
        `).join("");
}

async function searchMovies(query) {
    const response = await fetch(
        `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}`
    );

    const data = await response.json();

    displaymovie(data.results);
}

button.addEventListener("click", () => {
    const query = input.value.trim();

    if (query) {
        searchMovies(query);
    } else {
        getmovie()
    }
});