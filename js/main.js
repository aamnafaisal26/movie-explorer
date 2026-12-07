document.addEventListener("DOMContentLoaded", function(){
    updateWatchlistCount();
    updateUserStatus();
    setupModal();
    if (document.getElementById("movie-grid") != null){
        setupBrowsePage();
    }
    if (document.getElementById("watchlist-grid") != null){
        setupWatchlistPage();
    }
    if (document.getElementById("login-form") != null){
        setupLoginPage();
    }
});

function updateUserStatus(){
    let box = document.getElementById("user-status");
    if (box == null){
        return;
    }
    box.innerHTML = "";
    let user = getCurrentUser();
    if (user == null){
        let link = document.createElement("a");
        link.href = "login.html";
        link.textContent = "Log in";
        box.appendChild(link);
    }
    else{
        let hello = document.createElement("span");
        hello.textContent = "Hi, " + user + " | ";
        let out = document.createElement("a");
        out.href = "#";
        out.textContent = "Log out";
        out.addEventListener("click", function(event){
            event.preventDefault();
            logOut();
            updateUserStatus();
        });
        box.appendChild(hello);
        box.appendChild(out);
    }
}

function setupModal(){
    let modal = document.getElementById("details-modal");
    if (modal == null){
        return;
    }
    document.getElementById("modal-close").addEventListener("click", hideDetails);
    modal.addEventListener("click", function(event){
        if (event.target == modal){
            hideDetails();
        }
    });
    document.addEventListener("keydown", function(event){
        if (event.key == "Escape"){
            hideDetails();
        }
    });
}

function setupBrowsePage(){
    function refresh(){
        let list = applyFilters();
        renderMovies(list, "movie-grid");
        let message = document.getElementById("empty-message");
        if (list.length == 0){
            message.textContent = "No movies match your search.";
        }
        else{
            message.textContent = "";
        }
    }

    renderGenreButtons(refresh);

    let search = document.getElementById("search-input");
    search.addEventListener("input", function(){
        filterState.search = search.value;
        refresh();
    });

    let sort = document.getElementById("sort-select");
    sort.addEventListener("change", function(){
        filterState.sort = sort.value;
        refresh();
    });

    refresh();
}

function setupWatchlistPage(){
    let movies = getWatchlistMovies();
    renderMovies(movies, "watchlist-grid");
    let message = document.getElementById("empty-message");
    if (movies.length == 0){
        message.textContent = "Your watchlist is empty.";
    }
    else{
        message.textContent = "";
    }
    let buttons = document.querySelectorAll("#watchlist-grid .watchlist-btn");
    for (let i = 0; i < buttons.length; i++){
        buttons[i].addEventListener("click", function(){
            setupWatchlistPage();
        });
    }
}

function setupLoginPage(){
    let message = document.getElementById("auth-message");

    document.getElementById("login-form").addEventListener("submit", function(event){
        event.preventDefault();
        let username = document.getElementById("login-username").value;
        let password = document.getElementById("login-password").value;
        if (logIn(username, password)){
            window.location.href = "index.html";
        }
        else{
            message.textContent = "Wrong username or password.";
        }
    });

    document.getElementById("signup-form").addEventListener("submit", function(event){
        event.preventDefault();
        let username = document.getElementById("signup-username").value;
        let password = document.getElementById("signup-password").value;
        if (signUp(username, password)){
            message.textContent = "Account created. You can log in now.";
        }
        else{
            message.textContent = "Username already taken, or a box is empty.";
        }
    });
}
