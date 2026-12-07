
function createMovieCard(movie){
let card = document.createElement("div");
card.className = "movie-card";
let img=document.createElement("img");
img.src=movie.poster;
img.alt=movie.title;
let body = document.createElement("div");
body.className = "card-body";
let title = document.createElement("h3");
title.className = "card-title";
title.textContent = movie.title;
let year=document.createElement("p");
year.className="card-meta";
year.textContent=movie.year;
let rating=document.createElement("p");
rating.className="card-rating";
rating.textContent="⭐ " + movie.rating.toFixed(1);
let genres=document.createElement("div");
genres.className="card-genres";
for (let i=0;i<movie.genres.length;i++){
    let tag=document.createElement("span");
    tag.className="genre-tag";
    tag.textContent=movie.genres[i];
    genres.appendChild(tag);
}



body.appendChild(title);      
card.appendChild(img);
body.appendChild(year);  
body.appendChild(rating);     
body.appendChild(genres);
card.appendChild(body);  
if (typeof toggleWatchlist == "function"){
    let btn=document.createElement("button");
    btn.className="watchlist-btn";
    if (isInWatchlist(movie.id)){
        btn.textContent="✓ In Watchlist";
        btn.classList.add("added");
    }
    else{
        btn.textContent="+ Watchlist";
    }
    btn.addEventListener("click", function(event){
        event.stopPropagation();
        toggleWatchlist(movie.id);
        if (isInWatchlist(movie.id)){
            btn.textContent="✓ In Watchlist";
            btn.classList.add("added");
        }
        else{
            btn.textContent="+ Watchlist";
            btn.classList.remove("added");
        }
        if (typeof updateWatchlistCount == "function"){
            updateWatchlistCount();
        }
    });
    body.appendChild(btn);
}
card.addEventListener("click", function(){
    showDetails(movie);
});
return card;
}
function renderMovies(list, gridId){
    let grid=document.getElementById(gridId);
    grid.innerHTML="";
    for (let i=0;i<list.length;i++){
        let card=createMovieCard(list[i]);
        grid.appendChild(card);
    }
}

function showDetails(movie){
    let body=document.getElementById("modal-body");
    body.innerHTML="";

    let img=document.createElement("img");
    img.src=movie.poster;
    img.alt=movie.title;

    let title=document.createElement("h2");
    title.textContent=movie.title;

    let info=document.createElement("p");
    info.className="card-meta";
    info.textContent=movie.year+" · ⭐ "+movie.rating.toFixed(1);

    let genres=document.createElement("div");
    genres.className="card-genres";
    for (let i=0;i<movie.genres.length;i++){
        let tag=document.createElement("span");
        tag.className="genre-tag";
        tag.textContent=movie.genres[i];
        genres.appendChild(tag);
    }

    let desc=document.createElement("p");
    desc.textContent=movie.description;

    let reviews=document.createElement("div");
    reviews.id="reviews-section";

    body.appendChild(img);
    body.appendChild(title);
    body.appendChild(info);
    body.appendChild(genres);
    body.appendChild(desc);
    body.appendChild(reviews);

    document.getElementById("details-modal").style.display="flex";

    renderReviews(movie);
}

function hideDetails(){
    document.getElementById("details-modal").style.display="none";
}
