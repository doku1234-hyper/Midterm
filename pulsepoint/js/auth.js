function login(){

const id = document.getElementById("practitionerId").value;
const password = document.getElementById("password").value;

/* Demo users with passwords */
const users = {
    nurse01: {
        password: "Nurse@123",
        role: "nurse"
    },
    admin01: {
        password: "Admin@123",
        role: "admin"
    }
};

/* Check if user exists */
if(users[id]){

    /* Check password */
    if(users[id].password === password){

        setCookie("active_role", users[id].role);

        if(users[id].role === "nurse"){
            window.location.href = "nurse.html";
        }

        if(users[id].role === "admin"){
            window.location.href = "admin.html";
        }

    } else {
        alert("Incorrect Password");
    }

} else {
    alert("Invalid Practitioner ID");
}

}