const passwordInput = document.getElementById("password");
const feedback = document.getElementById("feedback");

if(passwordInput){
passwordInput.addEventListener("input", function(){

let value = passwordInput.value;
let rules = 0;

if(value.length >= 8) rules++;
if(/[0-9]/.test(value)) rules++;
if(/[!@#$%^&*]/.test(value)) rules++;

if(rules <= 1){
feedback.textContent = "Weak";
feedback.className = "text-red-600 font-semibold";
}
else if(rules === 2){
feedback.textContent = "Medium";
feedback.className = "text-orange-500 font-semibold";
}
else{
feedback.textContent = "Strong";
feedback.className = "text-green-600 font-semibold";
}

});
}

function togglePassword(){
const pass = document.getElementById("password");
pass.type = pass.type === "password" ? "text" : "password";
}