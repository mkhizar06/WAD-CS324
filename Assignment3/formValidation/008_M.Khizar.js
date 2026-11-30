
document.addEventListener("DOMContentLoaded", ()=> {
    // Get the form and the fields that need validation.
    const form = document.getElementById("propertyInquiryForm");

    const fullName = document.getElementById("fullName");
    const email = document.getElementById("email");
    const phone = document.getElementById("phone");
    const budget = document.getElementById("budget");
    const propertyType = document.getElementById("propertyType");
    const contactConsent = document.getElementById("contactConsent");
    const formStatus = document.getElementById("formStatus");

    // Two regular expressions: one for email and one for Pakistani mobile numbers.
    const emailPattern = /^[^\s@]+@[^\s@]+\.[a-z]{2,3}$/;
    const phonePattern = /^(?:(03\d{9})|(\+923\d{9}))$/;

    // Display a field error and apply the CSS error class.
    function showError(field, message) {
        field.classList.add("input-error");
        field.classList.remove("input-valid");

        const errorElement = document.getElementById(field.id + "Error");
        if (errorElement) {
            errorElement.textContent = message;
        }
    }

    // Clear the error message and remove the CSS error class.
    function clearError(field)
    {
        field.classList.remove("input-error");

        const errorElement = document.getElementById(field.id + "Error");

        if (errorElement) {
            errorElement.textContent = "";
        }
    }

    // Validate one field. The function returns true when the field is valid.
    function validateField(field) {
        const value = field.value.trim();

        if (field === fullName) {
            if (value === "") {
                showError(field, "Please enter your full name.");
                return false;
            }
            if (value.length < 3) {
                showError(field, "Name must contain at least 3 characters.");
                return false;
            }
        }

        if (field === email) {
            if (value === "") {
                showError(field, "Please enter your email address.");
                return false;
            }
            if (!emailPattern.test(value)) {
                showError(field, "Enter a valid email, for example name@example.com.");
                return false;
            }
        }

        if (field === phone) {
            if (value === "") {
                showError(field, "Please enter your mobile number.");
                return false;
            }
            if (!phonePattern.test(value)) {
                showError(field, "Use 03XXXXXXXXX or +923XXXXXXXXX format.");
                return false;
            }
        }

        if (field === budget) {
            if (value === "") {
                showError(field, "Please enter your estimated budget.");
                return false;
            }

            const numericBudget = Number(value);

            if (!Number.isFinite(numericBudget)) {
                showError(field, "Budget must be a valid number.");
                return false;
            }
            if (numericBudget < 1000000 || numericBudget > 1000000000) {
                showError(field, "Budget must be between PKR 1 million and 1 billion.");
                return false;
            }
        }

        if (field === propertyType && value === "") {
            showError(field, "Please select a property type.");
            return false;
        }

        if (field === contactConsent && !field.checked) {
            showError(field, "Please agree before submitting your enquiry.");
            return false;
        }

        clearError(field);
        return true;
    }

    // Check whether the user selected one of the purpose radio buttons.
    function validatePurpose() {
        const selectedPurpose = document.querySelector('input[name="purpose"]:checked');
        const errorElement = document.getElementById("purposeError");

        if (!selectedPurpose) {
            errorElement.textContent = "Please select Buy, Rent or Sell.";
            return false;
        }

        errorElement.textContent = "";
        return true;
    }

    // Focus event: visually highlight the field currently being used.
    const fields = [fullName, email, phone, budget, propertyType, contactConsent];

    fields.forEach(function (field) {
        field.addEventListener("focus", function () {
            field.classList.add("field-focused");
        });

        // Blur event: validate the field when the user leaves it.
        field.addEventListener("blur", function () {
            field.classList.remove("field-focused");
            validateField(field);
        });

        // Change event: revalidate after a selection/value is changed.
        field.addEventListener("change", function () {
            validateField(field);
        });
    });

    // Change event for the radio group.
    const purposeOptions = document.querySelectorAll('input[name="purpose"]');

    purposeOptions.forEach(function (option) {
        option.addEventListener("change", validatePurpose);
    });

    // Submit event: stop the browser's default submission until validation passes.
    form.addEventListener("submit", function (event) {
        event.preventDefault();

        let formIsValid = true;

        fields.forEach(function (field) {
            if (!validateField(field)) {
                formIsValid = false;
            }
        });

        if (!validatePurpose()) {
            formIsValid = false;
        }

        if (!formIsValid) {
            formStatus.textContent = "Please correct the highlighted fields and submit again.";
            formStatus.className = "form-status failure";
            alert("Your enquiry has not been submitted. Please check the highlighted fields.");
            return;
        }

        formStatus.textContent = "Your enquiry has passed validation. Thank you for contacting Khizar Real Estate & Builders!";
        formStatus.className = "form-status success";
        alert("Thank you! Your enquiry details are valid.");

        // This is a client-side assignment form. No data is sent to a server.
        form.reset();

        fields.forEach(function (field) {
            field.classList.remove("input-error", "field-focused");            const errorElement = document.getElementById(field.id + "Error");
            if (errorElement) {
                errorElement.textContent = "";
            }
        });

        document.getElementById("purposeError").textContent = "";
    });

    // Set the footer year automatically.
    document.getElementById("currentYear").textContent = new Date().getFullYear();
});