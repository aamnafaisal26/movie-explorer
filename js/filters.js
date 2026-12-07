function getAllGenres(){
    let genres=[]
    for(let i=0;i<MOVIES.length;i++){
        for(let j=0;j<MOVIES[i].genres.length;j++){
        if(genres.includes(MOVIES[i].genres[j])){
            continue;
        }
        genres.push(MOVIES[i].genres[j]);
       
    }}
     genres.sort();
     genres.unshift("All");
     return genres;
}
let filterState = {
    search: "",      
    genre: "All",     
    sort: "rating-desc" 
}

function applyFilters(){
    let moviesfound=[]
    for(let i=0;i<MOVIES.length;i++){
        let titleMatches=MOVIES[i].title.toLowerCase().includes(filterState.search.toLowerCase());
        let genreMatches=filterState.genre=="All" || MOVIES[i].genres.includes(filterState.genre);
        if(titleMatches && genreMatches){
            moviesfound.push(MOVIES[i]);
        }
    }
    if(filterState.sort=="rating-asc"){
        moviesfound.sort(function(a,b){ return a.rating-b.rating; });
    }
    else if(filterState.sort=="rating-desc"){
        moviesfound.sort(function(a,b){ return b.rating-a.rating; });
    }
    else if(filterState.sort=="year"){
        moviesfound.sort(function(a,b){ return b.year-a.year; });
    }
    else{
        moviesfound.sort(function(a,b){ return a.title.localeCompare(b.title); });
    }
    return moviesfound;
}
function renderGenreButtons(onChange){
    let box = document.getElementById("genre-buttons");
    let select = document.createElement("select");
    select.id = "genre-select";

    let genres = getAllGenres();
    for (let i=0;i<genres.length;i++){
        let option=document.createElement("option");
        option.value=genres[i];
        option.textContent=genres[i];
        select.appendChild(option);
    }


    box.appendChild(select);
    select.addEventListener("change", function(){
    filterState.genre = select.value;
    onChange();
});

}