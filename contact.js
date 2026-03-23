function submitForm() {
    let name = document.getElementById("name");
    let email = document.getElementById("email");
    let message = document.getElementById("message");
    let error = document.getElementById("error");

    const emailregex = /^[a-zA-Z0-9._]+@[a-zA-Z]+\.[a-zA-Z]{2,}$/;

    error.innerText = "";

    if(name.value.trim() === "" || email.value.trim() === "" || message.value.trim() === ""){
        error.innerText = "All fields are required";
        return;
    }

    if(!emailregex.test(email.value)){
        error.innerText = "Invalid Email";
        return;
    }

    error.style.color = "green";
    error.innerText = "Form submitted successfully!";

    name.value = "";
    email.value = "";
    message.value = "";
}