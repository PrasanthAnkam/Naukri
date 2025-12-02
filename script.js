// -----------------------
// LOGIN FORM VALIDATION
// -----------------------
const loginForm = document.getElementById("loginForm");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const errorMsg = document.getElementById("error-msg");

loginForm.addEventListener("submit", function(event) {
    event.preventDefault(); // Prevent page reload

    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();

    // Reset error style
    errorMsg.style.color = "red";
    errorMsg.innerText = "";

    // Log inputs to console
    console.log("Email:", email);
    console.log("Password:", password);

    // Validation: empty fields
    if (!email || !password) {
        errorMsg.innerText = "All fields are required!";
        console.log("Login Failed: Empty fields");
        return; // Stop submission
    }

    // Validation: password length
    if (password.length < 6) {
        errorMsg.innerText = "Password must be at least 6 characters!";
        console.log("Login Failed: Weak password");
        return; // Stop submission
    }

    // Success
    errorMsg.style.color = "green";
    errorMsg.innerText = "Login Successful!";
    console.log("Login Successful:", { email, password });

    // Clear inputs
    emailInput.value = "";
    passwordInput.value = "";
    emailInput.focus();
});


