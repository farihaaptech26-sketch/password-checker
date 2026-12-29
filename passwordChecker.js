let button = document.getElementById("btn");

button.addEventListener("click", () => {

    let password = document.getElementById("pass").value;
    let result = document.getElementById("result");

    let verify = /^[A-Za-z](?=.*[0-9])(?=.*[^A-Za-z0-9]).+$/;

    if (password.trim() === "") {
        result.innerHTML = "Enter Password";

    } else if (!verify.test(password)) {
        result.innerHTML = "Password must start with a letter and contain a number and special character";

    } else if (password.length < 5) {
        result.innerHTML = "Weak Password";

    } else if (password.length <= 8) {
        result.innerHTML = "Medium Strength Password";

    } else {
        result.innerHTML = "Strong Password";
    }

    result.style.visibility = "visible";
});

let cross = document.getElementById("cross")

cross.addEventListener("click",()=>{
       let password = document.getElementById("pass");
    let result = document.getElementById("result");

    password.value = "";
    result.style.visibility = "hidden"
})