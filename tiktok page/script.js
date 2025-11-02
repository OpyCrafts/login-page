var emailError = document.getElementById('email-error');
var textError = document.getElementById('text-error');

function validateEmail() {
    var email = document.getElementById('login-email').value;

    if(email.length == 0){
        emailError.innerHTML = 'Eail is required';
        return false
    }
    if(!email.match(/^[A-Za-z]\._\-[0-9]*[\.][a-z]{2,4}$/)){
        emailError.innerHTML = 'whrite your full email';
        return false
    }
    emailError.innerHTML = 'valid';
    return true;
}

function validatepass() {
    var password = document.getElementById('loginpass').value;

    if(password.length == 0){
        textError.innerHTML = 'email is required';
        return false;
    }
    if(!password.match(/[^A-Za-z]*\s{A-Za-z}*&/)){
        textError.innerHTML = 'whrite your full email';
        return false;
    }
     textError.innerHTML = 'valid';
     return true;
}