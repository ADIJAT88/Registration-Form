// Wait for the DOM to fully load
        document.addEventListener('DOMContentLoaded', () => {
    // Select form elements using ID identifiers
    const registrationForm = document.getElementById('registrationForm');
    const usernameInput = document.getElementById('username');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const confirmPasswordInput = document.getElementById('confirmPassword');

    // Handle form submission
    registrationForm.addEventListener('submit', (event) => {
        // Prevent the default page reload
        event.preventDefault();

        // Clear previous error messages using class identifier
        clearErrors('.error-message');

        // Validate inputs
        let isValid = true;

        // 1. Username Validation
        if (usernameInput.value.trim() === '') {
            showError(usernameInput, 'Username is required.');
            isValid = false;
        }

        // 2. Email Validation
        if (!validateEmail(emailInput.value.trim())) {
            showError(emailInput, 'Please enter a valid email address.');
            isValid = false;
        }

        // 3. Password Validation
        if (passwordInput.value.length < 8) {
            showError(passwordInput, 'Password must be at least 8 characters long.');
            isValid = false;
        }

        // 4. Confirm Password Validation
        if (passwordInput.value !== confirmPasswordInput.value) {
            showError(confirmPasswordInput, 'Passwords do not match.');
            isValid = false;
        }

        // If all fields are valid, proceed with registration logic
        if (isValid) {
            const formData = {
                username: usernameInput.value.trim(),
                email: emailInput.value.trim(),
                password: passwordInput.value // In real life, never log or expose passwords!
            };

            console.log('Registration Successful! Sending data:', formData);
            alert('Registration successful!');
            
            // Optional: registrationForm.submit() or make an API fetch call here
            registrationForm.reset(); 
        }
    });

    // --- Helper Functions ---

    // Function to inject error message below the input field
    function showError(inputElement, message) {
        // Find the wrapper parent to append the error to
        const formControl = inputElement.parentElement;
        
        // Create an error element using a class identifier for styling
        const errorDisplay = document.createElement('div');
        errorDisplay.className = 'error-message'; 
        errorDisplay.innerText = message;
        
        formControl.appendChild(errorDisplay);
        inputElement.classList.add('input-error'); // Class to style the border red
    }

    // Function to clear all existing errors
    function clearErrors(errorClass) {
        const errorMessages = document.querySelectorAll(errorClass);
        errorMessages.forEach(error => error.remove());

        // Remove error borders from inputs
        const errorInputs = document.querySelectorAll('.input-error');
        errorInputs.forEach(input => input.classList.remove('input-error'));
    }

    // Regular Expression for basic email validation
    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }
})