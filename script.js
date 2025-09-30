const form = document.getElementById('registrationForm');
const usernameInput = document.getElementById('username');
const usernameError = document.getElementById('usernameError');
const emailInput = document.getElementById('email');
const emailError = document.getElementById('emailError');
const passwordInput = document.getElementById('password');
const passwordError = document.getElementById('passwordError');
const confirmPasswordInput = document.getElementById('confirmPassword');
const confirmPasswordError = document.getElementById('confirmPasswordError');

usernameInput.addEventListener('input', function() {
    if (usernameInput.validity.valueMissing) {
        usernameInput.setCustomValidity('Username is required.');
    } else if (usernameInput.validity.tooShort) {
        usernameInput.setCustomValidity('Username must be at least 3 characters.');
    } else {
        usernameInput.setCustomValidity('');
    }

    usernameError.textContent = usernameInput.validationMessage;
});

form.addEventListener('submit', function(event) {
    event.preventDefault();
    if (!usernameInput.validity.valid) {
        usernameError.textContent = usernameInput.validationMessage;
    // } else {
    //     alert("Form is valid so far");
    }
});

emailInput.addEventListener('input', function() {
    if (emailInput.validity.valueMissing) {
        emailInput.setCustomValidity('Email is required.');
    } else if (emailInput.validity.typeMismatch) {
        emailInput.setCustomValidity('Please enter a valid email.'); 
    } else {
        emailInput.setCustomValidity('');
    }

    emailError.textContent =emailInput.validationMessage;
})

form.addEventListener('submit',function (event){
    event.preventDefault();
    
    if (!usernameInput.validity.valid) {
    usernameError.textContent = usernameInput.validationMessage;
    }

    if (!emailInput.validity.valid) {
        emailError.textContent = emailInput.validationMessage;
    }
});

passwordInput.addEventListener('input', function () {
    if (passwordInput.validity.valueMissing) {
        passwordInput.setCustomValidity('Password is required');
    } else if (passwordInput.validity.patternMismatch) {
        passwordInput.setCustomValidity ('Password must be at least 8 characters long and include uppercase, lowercase, and a number.');
    } 
      else {
        passwordInput.setCustomValidity('');
    } passwordError.textContent = passwordInput.validationMessage;
}); 

form.addEventListener('submit', function (event) {
    event.preventDefault();
    if (!passwordInput.validity.valid) {
        passwordError.textContent = passwordInput.validationMessage;
    }
});

confirmPasswordInput.addEventListener('input', function () {
    if (confirmPasswordInput.value !== passwordInput.value) {
        confirmPasswordInput.setCustomValidity('Passwords do not match.');
    } else {
        confirmPasswordInput.setCustomValidity('');
    }

    confirmPasswordError.textContent = confirmPasswordInput.validationMessage;
});

form.addEventListener('submit', function (event) {
    event.preventDefault();

    if (!confirmPasswordInput.validity.valid) {
        confirmPasswordError.textContent = confirmPasswordInput.validationMessage;
    }
});

form.addEventListener('submit', function (event) {
    event.preventDefault();

    if (
        usernameInput.validity.valid &&
        emailInput.validity.valid &&
        passwordInput.validity.valid &&
        confirmPasswordInput.validity.valid
    ) {
        alert("✅ Registration successful! All fields are valid.");
    }
});