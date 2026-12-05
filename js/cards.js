// Cards (owner: Aamna). Build one card from one movie object; details view.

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
rating.textContent="⭐ " + movie.rating;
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
// watchlist button (uses Mehreen's watchlist.js once it exists)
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
        event.stopPropagation();       // don't open the pop-up when the button is clicked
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
    // find the pop-up box and empty it
    let body=document.getElementById("modal-body");
    body.innerHTML="";

    // big poster
    let img=document.createElement("img");
    img.src=movie.poster;
    img.alt=movie.title;

    // title
    let title=document.createElement("h2");
    title.textContent=movie.title;

    // year and rating on one line
    let info=document.createElement("p");
    info.className="card-meta";
    info.textContent=movie.year+" · ⭐ "+movie.rating;

    // genre tags (same loop as the card)
    let genres=document.createElement("div");
    genres.className="card-genres";
    for (let i=0;i<movie.genres.length;i++){
        let tag=document.createElement("span");
        tag.className="genre-tag";
        tag.textContent=movie.genres[i];
        genres.appendChild(tag);
    }

    // description
    let desc=document.createElement("p");
    desc.textContent=movie.description;

    // empty box where reviews.js will draw the reviews
    let reviews=document.createElement("div");
    reviews.id="reviews-section";

    // put everything into the pop-up
    body.appendChild(img);
    body.appendChild(title);
    body.appendChild(info);
    body.appendChild(genres);
    body.appendChild(desc);
    body.appendChild(reviews);

    // show the pop-up
    document.getElementById("details-modal").style.display="flex";

    // show this movie's reviews inside the empty box (reviews.js)
    renderReviews(movie);
}

function hideDetails(){
    document.getElementById("details-modal").style.display="none";
}
