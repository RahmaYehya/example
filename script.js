
    const uname = /^[A-Za-z ]{3,50}$/;
    const email = /^[A-Za-z0-9._%+-]+@[a-z]+\.[a-z]{2,4}$/;
    const numb = /^(010|011|012|015)[0-9]{8}$/;
    const img = /^[A-Za-z0-9]+\.(png|jpg)$/;
    const pass = /^(?=.*[!@#$%^&*():"{}<>;]).{8,}$/;


    const regForm = document.getElementById("regForm");

    function clearErrors() {
        const errors = document.querySelectorAll(".msg-error");
        errors.forEach(err => err.innerText = "");
    }

    regForm.onsubmit = function (e) {
        e.preventDefault();
        clearErrors();

        let valid = true;

        const username = regForm['username'].value.trim();
        const userEmail = regForm['email'].value.trim();
        const userPhone = regForm['phone'].value.trim();
        const userImg = regForm['img'].value.trim();
        const userPass = regForm['password'].value;
        const confirmPass = regForm['cpassword'].value;

        if (!uname.test(username)) {
            document.getElementById("username-error").innerText = "Invalid username";
            valid = false;
        }

        if (!email.test(userEmail)) {
            document.getElementById("email-error").innerText = "Invalid email";
            valid = false;
        }

        if (userPhone && !numb.test(userPhone)) {
            document.getElementById("phone-error").innerText = "Invalid phone number";
            valid = false;
        }

        if (!img.test(userImg)) {
            document.getElementById("img-error").innerText = "Invalid image name";
            valid = false;
        }

        if (!pass.test(userPass)) {
            document.getElementById("password-error").innerText = "Password too weak";
            valid = false;
        }

        if (userPass !== confirmPass) {
            document.getElementById("confirm-error").innerText = "Passwords do not match";
            valid = false;
        }

        if (valid) {
            
            window.location.href = "todo.html";
        }
    }

    
    regForm['username'].onkeyup = function () {
        const val = regForm['username'].value.trim();
        const msg = document.getElementById("username-error");
        if (!uname.test(val)) {
            msg.innerText = "The username should contain only characters (at least 3)";
            msg.style.color = "red";
        } else {
            msg.innerText = "Valid";
            msg.style.color = "green";
        }
    }

    regForm['email'].onkeyup = function () {
        const val = regForm['email'].value.trim();
        const msg = document.getElementById("email-error");
        if (!email.test(val)) {
            msg.innerText = "Invalid";
            msg.style.color = "red";
        } else {
            msg.innerText = "Valid";
            msg.style.color = "green";
        }
    }

    regForm['phone'].onkeyup = function () {
        const val = regForm['phone'].value.trim();
        const msg = document.getElementById("phone-error");
        if (!numb.test(val)) {
            msg.innerText = "phone number should be 11 number startes with 01";
            msg.style.color = "red";
        } else {
            msg.innerText = "Valid";
            msg.style.color = "green";
        }
    }

    regForm['password'].onkeyup = function () {
        const val = regForm['password'].value;
        const msg = document.getElementById("password-error");
        if (!pass.test(val)) {
            msg.innerText = "The password should contains (Uppercase,Lowercase,Numbers and special characters)";
            msg.style.color = "red";
        } else {
            msg.innerText = "Valid";
            msg.style.color = "green";
        }
    }

    regForm['img'].onkeyup = function () {
        const val = regForm['img'].value.trim();
        const msg = document.getElementById("img-error");
        if (!img.test(val)) {
            msg.innerText = "Invalid";
            msg.style.color = "red";
        } else {
            msg.innerText = "Valid";
            msg.style.color = "green";
        }
    }
