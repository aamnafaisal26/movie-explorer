// Reviews (owner: Aamna). Save and show reviews and user star ratings.

// who is logged in: uses getCurrentUser() from auth.js once it exists
function reviewUser(){
    if (typeof getCurrentUser == "function"){
        return getCurrentUser();      // null if nobody is logged in
    }
    return "guest";                   // auth.js not ready yet, so allow testing
}

function getAllReviews(){
    let text = localStorage.getItem("reviews")
    if (text == null){
        return [];
    }
    return JSON.parse(text);
}
function addReview(movieId, stars, text){
    let list = getAllReviews();

    let review = {
        movieId: movieId,
        user: reviewUser(),
        stars: stars,
        text: text
    };

    // one review per user per movie: remove this user's old review first
    let newList = [];
    for (let i=0;i<list.length;i++){
        if (!(list[i].movieId == movieId && list[i].user == review.user)){
            newList.push(list[i]);
        }
    }
    newList.push(review);
    localStorage.setItem("reviews", JSON.stringify(newList));
}

function getReviews(movieId){
    let all = getAllReviews();
    let result = [];
    for (let i=0;i<all.length;i++){
        if (all[i].movieId == movieId){
            result.push(all[i]);
        }
    }
    return result;
}

function getAverageStars(movieId){
    let reviews = getReviews(movieId);
    if (reviews.length == 0){
        return null;
    }
    let total = 0;
    for (let i=0;i<reviews.length;i++){
        total = total + reviews[i].stars;
    }
    return total / reviews.length;
}

function renderReviews(movie){
    
    let box = document.getElementById("reviews-section");
    box.innerHTML = "";

    
    let heading = document.createElement("h3");
    heading.textContent = "Reviews";
    box.appendChild(heading);

    
    let avg = getAverageStars(movie.id);
    let avgText = document.createElement("p");
    if (avg == null){
        avgText.textContent = "No reviews yet";
    }
    else{
        avgText.textContent = "Average: ⭐ " + avg.toFixed(1);
    }
    box.appendChild(avgText);

    
    let reviews = getReviews(movie.id);
    for (let i=0;i<reviews.length;i++){
        let r = document.createElement("div");
        r.className = "review";
        r.textContent = reviews[i].user + " ⭐" + reviews[i].stars + ": " + reviews[i].text;
        box.appendChild(r);
    }

    // ----- the form (only if logged in) -----
    let user = reviewUser();
    if (user == null){
        let link = document.createElement("a");
        link.href = "login.html";
        link.textContent = "Log in to write a review";
        box.appendChild(link);
        return;
    }

    let form = document.createElement("div");
    form.className = "review-form";

    // stars dropdown 1 to 5 (same pattern as the genre dropdown)
    let stars = document.createElement("select");
    for (let i=5;i>=1;i--){
        let option = document.createElement("option");
        option.value = i;
        option.textContent = "⭐".repeat(i);
        stars.appendChild(option);
    }

    // text box
    let textBox = document.createElement("textarea");
    textBox.placeholder = "Write your review...";

    // submit button
    let button = document.createElement("button");
    button.textContent = "Submit review";
    button.addEventListener("click", function(){
        if (textBox.value.trim() == ""){
            alert("Please write something first.");
            return;
        }
        addReview(movie.id, Number(stars.value), textBox.value.trim());
        renderReviews(movie);          // redraw so the new review shows straight away
    });

    form.appendChild(stars);
    form.appendChild(textBox);
    form.appendChild(button);
    box.appendChild(form);
}
