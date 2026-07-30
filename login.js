const toggle = document.getElementById("togglePassword");
const password = document.getElementById("password");

toggle.addEventListener("click", function () {

    if(password.type === "password"){

        password.type = "text";

        toggle.classList.remove("bi-eye-slash");

        toggle.classList.add("bi-eye");

    }else{

        password.type = "password";

        toggle.classList.remove("bi-eye");

        toggle.classList.add("bi-eye-slash");

    }

});
