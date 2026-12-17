
const steps = document.querySelectorAll(".form-step");

const nextBtn = document.getElementById("next-btn");
const prevBtn = document.getElementById("prev-btn");
const submitBtn = document.getElementById("submit-btn");

const progressFill = document.getElementById("progress-fill");
const stepText = document.getElementById("step-text");
const progressPercent = document.getElementById("progress-percent");

const form = document.getElementById("multi-step-form");
const summary = document.getElementById("summary");

const STORAGE_KEY = "multiStepFormData";

let currentStep = 0;

// Save form data automatically
function saveProgress() {

    const data = {
        fullName: document.getElementById("full-name").value,
        email: document.getElementById("email").value,
        username: document.getElementById("username").value,
        country: document.getElementById("country").value,
        phone: document.getElementById("phone").value,
        currentStep: currentStep
    };

    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

// Restore saved information
function restoreProgress() {

    const savedData = localStorage.getItem(STORAGE_KEY);

    if (!savedData) return;

    const data = JSON.parse(savedData);

    document.getElementById("full-name").value = data.fullName || "";
    document.getElementById("email").value = data.email || "";
    document.getElementById("username").value = data.username || "";
    document.getElementById("country").value = data.country || "";
    document.getElementById("phone").value = data.phone || "";

    currentStep = Math.min(
        Math.max(Number(data.currentStep) || 0, 0),
        steps.length - 1
    );
}

// Display current step
function showStep() {

    steps.forEach((step, index) => {
        step.classList.toggle("active", index === currentStep);
    });

    const progress = ((currentStep + 1) / steps.length) * 100;

    progressFill.style.width = progress + "%";
    stepText.textContent = `Step ${currentStep + 1} of ${steps.length}`;
    progressPercent.textContent = progress + "%";

    prevBtn.disabled = currentStep === 0;

    nextBtn.hidden = currentStep === steps.length - 1;
    submitBtn.hidden = currentStep !== steps.length - 1;

    if (currentStep === 3) {
        showSummary();
    }
}

// Validate current step
function validateStep() {

    const fields = steps[currentStep].querySelectorAll("input, select");

    for (const field of fields) {

        if (!field.checkValidity()) {
            field.reportValidity();
            return false;
        }

        if (field.id === "password" && field.value.length < 8) {
            alert("Password must contain at least 8 characters.");
            field.focus();
            return false;
        }
    }

    return true;
}

// Display final summary
function showSummary() {

    const fullName = document.getElementById("full-name").value;
    const email = document.getElementById("email").value;
    const username = document.getElementById("username").value;
    const country = document.getElementById("country").value;
    const phone = document.getElementById("phone").value;

    summary.innerHTML = `
        <p><strong>Full Name:</strong> ${escapeHTML(fullName)}</p>
        <p><strong>Email:</strong> ${escapeHTML(email)}</p>
        <p><strong>Username:</strong> ${escapeHTML(username)}</p>
        <p><strong>Country:</strong> ${escapeHTML(country)}</p>
        <p><strong>Phone:</strong> ${escapeHTML(phone)}</p>
    `;
}

// Safely display user-entered text
function escapeHTML(value) {
    return value.replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);
}

// Automatically save when users type or select
form.addEventListener("input", saveProgress);
form.addEventListener("change", saveProgress);

// Next button
nextBtn.addEventListener("click", () => {

    if (!validateStep()) return;

    if (currentStep < steps.length - 1) {
        currentStep++;
        showStep();
        saveProgress();
    }

});

// Previous button
prevBtn.addEventListener("click", () => {

    if (currentStep > 0) {
        currentStep--;
        showStep();
        saveProgress();
    }

});

// Submit form
submitBtn.addEventListener("click", (event) => {

    event.preventDefault();

    if (!validateStep()) {
        return;
    }

    alert("Your form has been submitted successfully! 🎉");

    localStorage.removeItem(STORAGE_KEY);

    form.reset();
    currentStep = 0;

    showStep();

});

// Restore saved data when website opens
restoreProgress();
showStep();
