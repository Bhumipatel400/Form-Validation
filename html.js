function validateForm() {

    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;
    let age = document.getElementById("age").value;

    if (password !== confirmPassword) {
        alert("Passwords do not match!");
        return false;
    }

    if (password.length < 6) {
        alert("Password must be at least 6 characters");
        return false;
    }

    if (age !== "" && (age < 1 || age > 120)) {
        alert("Enter valid age");
        return false;
    }

    alert("Form submitted successfully 🎉");
    return true;
}