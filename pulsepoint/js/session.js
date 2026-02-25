function setCookie(name, value) {
    document.cookie = name + "=" + value + "; path=/";
}

function getCookie(name) {
    return document.cookie
        .split("; ")
        .find(row => row.startsWith(name + "="))
        ?.split("=")[1];
}

function deleteCookie(name){
    document.cookie = name + "=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
}

function logout(){
    deleteCookie("active_role");
    window.location.href = "index.html";
}

function securityGuard(requiredRole){
    const role = getCookie("active_role");

    if(!role){
        window.location.href = "error.html";
    }

    if(role !== requiredRole){
        window.location.href = "error.html";
    }
}