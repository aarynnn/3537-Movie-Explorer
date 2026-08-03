const API_KEY = "6f78c4e4c2962c40025dc0a90fd9ce30"

const BASE_URL = "https://api.themoviedb.org/3"

const IMAGE = "https://image.tmdb.org/t/p/w500"

let searchInput = document.getElementById("searchInput")

let searchBtn = document.getElementById("searchBtn")

let message = document.getElementById("message")

let movieContainer = document.getElementById("movieContainer")

getMovies()


async function getMovies(){
    try{
        const response = await fetch(`${BASE_URL}/movie/top_rated?api_key=${API_KEY}`)


        const data = await response.json();


        displayMovies(data.results)
        console.log(data)
    }catch(error){
        console.log(error.message)
    }
}




function displayMovies(movies){
    movieContainer.innerText = "";

    movies.forEach(movie => {
        const poster = IMAGE + movie.poster_path;

        const card = document.createElement("div")

        card.innerHTML = `
        <img src = "${poster}"/>
        `
        movieContainer.appendChild(card)
    })
}f