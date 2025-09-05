document.getElementById('registrationForm').addEventListener('submit', function(event) {
    event.preventDefault(); // Prevent default form submission

       // Validate Name
    const name = document.getElementById("name").value;
    if (name.trim() === '') {
        document.getElementById("nameError").textContent = "Name is required.";
        isValid = false;
    }

    // Validate Email
    let email = document.getElementById("email").value;
       if (email.indexOf(" ") !== -1) {
        document.getElementById("emailError").textContent = "Invalid email format.";
        isValid = false;
    }

    // Validate Password
    const password = document.getElementById("password").value;
    if (password.length < 8) {
        document.getElementById("passwordError").textContent = 'Password must be at least 8 characters.';
        isValid = false;
    }

    // Validate Date of Birth
    const date = document.getElementById("date").value;
    if (date === " ") {
        document.getElementById("dateError").textContent = "Date of birth is required.";
        isValid = false;
    }

    // Validate CNIC No. (Pakistan specific format)
    const cnic = document.getElementById("cnic").value;
   if (cnic.length === 13) {            
        document.getElementById("cnicError").textContent = "Enter your complete 13 digit CNIC no.";
        isValid = false;
    }

    // Validate Dropdown
    let qualification = document.getElementById("qual").value;
    if (qualification === " ") {
        document.getElementById("qualError").textContent = "Please select your qualification.";
        isValid = false;
    }

       // Validate Radio Button (Gender)
    let genderMale = document.getElementById("male");
    let genderFemale = document.getElementById("female");
    if (!genderMale.checked && !genderFemale.checked) {
        document.getElementById("genderError").textContent = "Please select your gender.";
        isValid = false;
    }

    // Validate Checkbox (Terms and Conditions)
    let terms = document.getElementById("terms");
    if (!terms.checked) {
        document.getElementById("termsError").textContent = "You must agree to the terms and conditions.";
        isValid = false;
    }

    if (isValid) {
        alert("Form submitted successfully!");
        // Here you would typically send the form data to a server
        this.submit(); // Uncomment to actually submit the form if validation passes
    }
});