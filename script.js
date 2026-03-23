function form_submit(){
    let isValid = true;

    let name = document.getElementById("name");
    let email = document.getElementById("email");
    let password = document.getElementById("password");
    let confirmpassword = document.getElementById("confirmPassword");

    let emailerror = document.getElementById("emailerror");
    let passworderror = document.getElementById("passworderror");
    let confirmpassworderror = document.getElementById("confirmpassworderror");

    // RESET ERRORS
    emailerror.innerText = "";
    passworderror.innerText = "";
    confirmpassworderror.innerText = "";

    const emailregex = /^[a-zA-Z0-9._]+@[a-zA-Z]+\.[a-zA-Z]{2,}$/;
    const passwordregex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

    if(name.value.trim() === ""){
        isValid = false;
        alert("Name is required");
    }

    if(!emailregex.test(email.value)){
        emailerror.innerText = "Invalid Email";
        isValid = false;
    }

    if(!passwordregex.test(password.value)){
        passworderror.innerText = "Password must be strong";
        isValid = false;
    }

    if(password.value !== confirmpassword.value){
        confirmpassworderror.innerText = "Passwords do not match";
        isValid = false;
    }

    if(isValid){
        name.value = "";
        email.value = "";
        password.value = "";
        confirmpassword.value = "";

        let login_msg = document.querySelector(".login-msg");
        login_msg.style.visibility = "visible";

        setTimeout(()=>{
            login_msg.style.visibility = "hidden";
        },1500);
    }
}

function focusForm(){
    document.getElementById("name").focus();
}