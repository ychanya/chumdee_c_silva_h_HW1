export function fetchData() {  

    gsap.registerPlugin(ScrollToPlugin);

    const charactersList = document.querySelector("#character-list");
    const movieTemplate = document.querySelector("#movie-template");
    const movieCon = document.querySelector(".movie-wrapper");
    const loader = document.querySelector("#loader");
    // Define base URL in a single place, so it can be updated easily if the API changes!!!
    const baseUrl = "https://swapi.info/api";

    function getCharacters() {
        loader.classList.toggle("hidden");
        fetch(`${baseUrl}/people`)
        
        .then(results => results.json())
        .then(function(results){

            // console.log(results);      
            loader.classList.toggle("hidden");

            charactersList.innerHTML = "";

            results.forEach(character => {
                const li = document.createElement("li");
                const a = document.createElement("a");
                const i = document.createElement("i");

                a.textContent = character.name;
                a.href = "#movie-con";
                i.className = "fa-solid fa-angle-right";

                li.appendChild(a);
                li.appendChild(i);

                charactersList.appendChild(li);

                li.addEventListener("click", () => {
                    getMovies(character.films);
                });
            });
        })
        .catch(function(error){
            console.log(error);
            loader.classList.toggle("hidden");
            const errorMsg = document.createElement("p");
            errorMsg.textContent = "Oops! Something went wrong. Please check your internet connection or try again later.";
            charactersList.appendChild(errorMsg);
        });
    }

    function getMovies(movieUrls){

        movieCon.innerHTML = ""; 

        movieUrls.forEach(url => {
            // console.log(url);
            fetch(url)
            .then(res => res.json())
            .then(function(movie){
                const clone = movieTemplate.content.cloneNode(true);
                const movieHeading = clone.querySelector(".movie-heading");
                const movieEpisode = clone.querySelector(".movie-episode");
                const movieRelease = clone.querySelector(".movie-release");
                const movieDirector =  clone.querySelector(".movie-director");
                const movieOpeningCrawl = clone.querySelector(".movie-opening-crawl");

                movieHeading.innerHTML = movie.title;
                movieEpisode.innerHTML = `#Episode ${movie.episode_id}`;
                movieRelease.innerHTML = `<i class="fa-solid fa-video"></i> ${movie.release_date}`;
                movieDirector.innerHTML = `<i class="fa-solid fa-user"></i> ${movie.director}`;
                
                const img = clone.querySelector(".movie-img");
                img.src = `images/posters/poster_${movie.episode_id}.jpg`;
                img.alt = movie.title;

                movieOpeningCrawl.innerHTML = movie.opening_crawl;
                
                movieCon.appendChild(clone);
            })
            .catch(function(error){
                console.log(error);
                movieCon.innerHTML = "<li class='error'>Movie details are currently unavailable. Please try again later.</li>";
            });
        });
        
        gsap.to(window, {
            duration: 1,         
            scrollTo: { 
                y: "#movie-con",
                offsetY: 120
            }, 
            ease: "power2.inOut"   
        });
    }

    getCharacters();
}