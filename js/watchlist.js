const WATCHLIST_KEY = "movieExplorerWatchlist";

function getWatchlist(){
    let text = localStorage.getItem(WATCHLIST_KEY);
    if (text == null){
        return [];
    }
    return JSON.parse(text);
}

function saveWatchlist(ids){
    localStorage.setItem(WATCHLIST_KEY, JSON.stringify(ids));
}

function isInWatchlist(id){
    return getWatchlist().includes(id);
}

function addToWatchlist(id){
    let ids = getWatchlist();
    if (!ids.includes(id)){
        ids.push(id);
        saveWatchlist(ids);
    }
    updateWatchlistCount();
}

function removeFromWatchlist(id){
    let ids = getWatchlist();
    let newIds = [];
    for (let i = 0; i < ids.length; i++){
        if (ids[i] != id){
            newIds.push(ids[i]);
        }
    }
    saveWatchlist(newIds);
    updateWatchlistCount();
}

function toggleWatchlist(id){
    if (isInWatchlist(id)){
        removeFromWatchlist(id);
    }
    else{
        addToWatchlist(id);
    }
}

function getWatchlistMovies(){
    let ids = getWatchlist();
    let movies = [];
    for (let i = 0; i < ids.length; i++){
        for (let j = 0; j < MOVIES.length; j++){
            if (MOVIES[j].id == ids[i]){
                movies.push(MOVIES[j]);
                break;
            }
        }
    }
    return movies;
}

function updateWatchlistCount(){
    let badge = document.getElementById("watchlist-count");
    if (badge != null){
        badge.textContent = getWatchlist().length;
    }
}
