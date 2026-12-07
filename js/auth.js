const USERS_KEY = "movieExplorerUsers";
const CURRENT_USER_KEY = "movieExplorerCurrentUser";

function getUsers(){
    let text = localStorage.getItem(USERS_KEY);
    if (text == null){
        return [];
    }
    return JSON.parse(text);
}

function signUp(username, password){
    username = username.trim();
    if (username == "" || password == ""){
        return false;
    }
    let users = getUsers();
    for (let i = 0; i < users.length; i++){
        if (users[i].username == username){
            return false;
        }
    }
    users.push({ username: username, password: password });
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
    return true;
}

function logIn(username, password){
    username = username.trim();
    let users = getUsers();
    for (let i = 0; i < users.length; i++){
        if (users[i].username == username && users[i].password == password){
            localStorage.setItem(CURRENT_USER_KEY, username);
            return true;
        }
    }
    return false;
}

function logOut(){
    localStorage.removeItem(CURRENT_USER_KEY);
}

function getCurrentUser(){
    return localStorage.getItem(CURRENT_USER_KEY);
}