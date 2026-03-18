// ==========================================
// 1. DOM ELEMENT SELECTIONS
// ==========================================
const form = document.getElementById("registrationForm");
const firstName = document.getElementById("firstName");
const middleName = document.getElementById("middleName");
const lastName = document.getElementById("lastName");
const course = document.getElementById("course");
const password = document.getElementById("password");
const gender = document.getElementsByName("gender");
const terms = document.getElementById("terms");

const strengthMeter = document.getElementById("strengthMeter");
const strengthText = document.getElementById("strengthText");
const termsLink = document.getElementById("termsLink");
const termsBox = document.getElementById("termsBox");

// Review Modal Elements
const reviewModal = document.getElementById("reviewModal");
const reviewName = document.getElementById("reviewName");
const reviewCourse = document.getElementById("reviewCourse");
const reviewGender = document.getElementById("reviewGender");
const editBtn = document.getElementById("editBtn");
const confirmBtn = document.getElementById("confirmBtn");

// Success Modal Elements
const successModal = document.getElementById("successModal");
const closeSuccessBtn = document.getElementById("closeSuccessBtn");

const nameRegex = /^[A-Za-z\s]+$/;

// ==========================================
// 2. UTILITY & FORMATTING FUNCTIONS
// ==========================================

// Display or hide error messages
function showError(input, message) {
    const formGroup = input.closest(".form-group");
    const errorDisplay = formGroup.querySelector(".error");
    if (errorDisplay) errorDisplay.innerHTML = message;
}

// Auto-format names (Letters only, Title Case, no double spaces)
function autoFormatAndValidateName(inputField, isRequired) {
    inputField.addEventListener("input", function() {
        // Remove non-letters and replace multiple spaces with a single space
        this.value = this.value.replace(/[^A-Za-z\s]/g, '').replace(/\s{2,}/g, ' ');
        
        // Capitalize the first letter of each word
        this.value = this.value.split(" ").map(word => 
            word ? word.charAt(0).toUpperCase() + word.slice(1).toLowerCase() : ""
        ).join(" ");
        
        validateName(this, isRequired);
    });
}

// ==========================================
// 3. VALIDATION LOGIC
// ==========================================

function validateName(input, isRequired) {
    const value = input.value.trim();
    if (!isRequired && value === "") {
        showError(input, "");
        return true;
    }
    if (value === "") {
        showError(input, "This field is required");
        return false;
    }
    if (!nameRegex.test(value)) {
        showError(input, "Only letters allowed");
        return false;
    }
    showError(input, "");
    return true;
}

function validatePassword() {
    const val = password.value;
    
    // Clear checklist if empty
    if (val.length === 0) {
        showError(password, "This field is required");
        return false;
    }

    const lengthValid = val.length >= 8;
    const upperValid = /[A-Z]/.test(val);
    const lowerValid = /[a-z]/.test(val);
    const numberValid = /\d/.test(val);
    const specialValid = /[@$!%*?&]/.test(val);

    let message = "";
    message += lengthValid ? "<span style='color: #28a745;'>✅ Min 8 chars</span><br>" : "<span style='color: #dc3545;'>❌ Min 8 chars</span><br>";
    message += upperValid  ? "<span style='color: #28a745;'>✅ 1 Uppercase</span><br>" : "<span style='color: #dc3545;'>❌ 1 Uppercase</span><br>";
    message += lowerValid  ? "<span style='color: #28a745;'>✅ 1 Lowercase</span><br>" : "<span style='color: #dc3545;'>❌ 1 Lowercase</span><br>";
    message += numberValid ? "<span style='color: #28a745;'>✅ 1 Number</span><br>" : "<span style='color: #dc3545;'>❌ 1 Number</span><br>";
    message += specialValid? "<span style='color: #28a745;'>✅ 1 Special char</span>"  : "<span style='color: #dc3545;'>❌ 1 Special char</span>";

    if (lengthValid && upperValid && lowerValid && numberValid && specialValid) {
        showError(password, "<span style='color: #28a745;'>✅ Perfect Password!</span>");
        return true;
    }
    
    showError(password, message);
    return false;
}

function checkPasswordStrength(val) {
    let strength = 0;
    if (val.length >= 8) strength += 1;
    if (/[A-Z]/.test(val)) strength += 1;
    if (/\d/.test(val)) strength += 1;
    if (/[@$!%*?&]/.test(val)) strength += 1;

    if (val.length === 0) {
        strengthMeter.style.width = "0%";
        strengthText.textContent = "";
    } else if (strength <= 2) {
        strengthMeter.style.width = "33%";
        strengthMeter.style.backgroundColor = "#dc3545"; 
        strengthText.textContent = "Weak";
        strengthText.style.color = "#dc3545";
    } else if (strength === 3) {
        strengthMeter.style.width = "66%";
        strengthMeter.style.backgroundColor = "#ffc107"; 
        strengthText.textContent = "Medium";
        strengthText.style.color = "#ffc107";
    } else if (strength === 4) {
        strengthMeter.style.width = "100%";
        strengthMeter.style.backgroundColor = "#28a745"; 
        strengthText.textContent = "Strong";
        strengthText.style.color = "#28a745";
    }
}

function validateCourse() {
    if (course.value === "") {
        showError(course, "Please select a course");
        return false;
    }
    showError(course, "");
    return true;
}

function validateGender() {
    const isSelected = Array.from(gender).some(g => g.checked);
    if (!isSelected) {
        showError(gender[0], "Please select a gender");
        return false;
    }
    showError(gender[0], "");
    return true;
}

function validateTerms() {
    if (!terms.checked) {
        showError(terms, "You must accept the Terms & Conditions");
        return false;
    }
    showError(terms, "");
    return true;
}

// ==========================================
// 4. EVENT LISTENERS
// ==========================================

// Initialize live formatting
autoFormatAndValidateName(firstName, true);
autoFormatAndValidateName(middleName, false);
autoFormatAndValidateName(lastName, true);

// Live validation listeners
course.addEventListener("change", validateCourse);
gender.forEach(g => g.addEventListener("change", validateGender));
terms.addEventListener("change", validateTerms);

password.addEventListener("input", function() {
    validatePassword();
    checkPasswordStrength(this.value);
});

// Terms & Conditions Interaction
if (termsLink && termsBox) {
    termsLink.addEventListener("click", function() {
        const isHidden = termsBox.style.display === "none" || termsBox.style.display === "";
        termsBox.style.display = isHidden ? "block" : "none";
    });

    // Auto-check when scrolled to bottom
    termsBox.addEventListener("scroll", function() {
        if (Math.ceil(this.scrollTop + this.clientHeight) >= this.scrollHeight) {
            terms.checked = true; 
            validateTerms(); 
        }
    });
}

// ==========================================
// 5. FORM SUBMISSION & MODALS
// ==========================================

// Main Form Submit
form.addEventListener("submit", function(e) {
    e.preventDefault();
    
    // Run all validations (saving results to variables to ensure all functions execute)
    const isFirstNameValid = validateName(firstName, true);
    const isMiddleNameValid = validateName(middleName, false);
    const isLastNameValid = validateName(lastName, true);
    const isCourseValid = validateCourse();
    const isPasswordValid = validatePassword();
    const isGenderValid = validateGender();
    const isTermsValid = validateTerms();

    const isValid = isFirstNameValid && isMiddleNameValid && isLastNameValid && 
                    isCourseValid && isPasswordValid && isGenderValid && isTermsValid;

    // Open Review Modal if valid
    if (isValid && reviewModal) {
        let fullName = `${firstName.value.trim()} ${middleName.value.trim()} ${lastName.value.trim()}`.replace(/\s+/g, ' ');
        let selectedGender = Array.from(gender).find(g => g.checked)?.value || "";

        reviewName.textContent = fullName;
        reviewCourse.textContent = course.value;
        reviewGender.textContent = selectedGender;

        reviewModal.style.display = "flex";
    }
});

// Edit Button (Hide Review Modal)
if (editBtn) {
    editBtn.addEventListener("click", () => reviewModal.style.display = "none");
}

// Confirm & Submit Button
if (confirmBtn) {
    confirmBtn.addEventListener("click", function() {
        confirmBtn.textContent = "Processing..."; 
        confirmBtn.style.opacity = "0.7";
        confirmBtn.disabled = true;
        
        setTimeout(() => {
            // Transition Modals
            reviewModal.style.display = "none";
            if (successModal) successModal.style.display = "flex";
            
            // Reset Form and UI completely
            form.reset();
            strengthMeter.style.width = "0%";
            strengthText.textContent = "";
            showError(password, ""); 
            if (termsBox) termsBox.style.display = "none";
            
            // Reset Confirm Button
            confirmBtn.textContent = "Confirm & Submit";
            confirmBtn.style.opacity = "1";
            confirmBtn.disabled = false;
        }, 1000); // 1 second simulated loading delay
    });
}

// Close Success Modal
if (closeSuccessBtn) {
    closeSuccessBtn.addEventListener("click", () => successModal.style.display = "none");
}

// Close modals when clicking outside the modal content
window.addEventListener("click", function(e) {
    if (e.target === reviewModal) reviewModal.style.display = "none";
    if (e.target === successModal) successModal.style.display = "none";
});