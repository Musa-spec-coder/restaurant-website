// ============================================
// RESTAURANT RESERVATION SYSTEM
// MEMBER 3: RESERVATIONS AND QUALITY ASSURANCE
// ============================================

// 1. GET HTML ELEMENTS

const form = document.getElementById("reservationForm");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");

const dateInput = document.getElementById("date");
const timeInput = document.getElementById("time");

const guestsInput = document.getElementById("guests");

const successMessage = document.getElementById("successMessage");

// 2. RESTAURANT OPENING HOURS

// These are example hours.
// Confirm the actual restaurant hours with your team.

const OPENING_TIME = "08:00";
const CLOSING_TIME = "22:00";

// 3. GET TODAY'S LOCAL DATE

function getLocalDate() {
  const today = new Date();

  const year = today.getFullYear();

  const month = String(today.getMonth() + 1).padStart(2, "0");

  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

// Prevent selection of past dates.

dateInput.min = getLocalDate();

// 4. DISPLAY ERROR MESSAGES

function showError(field, message) {
  const errorElement = document.getElementById(field.id + "Error");

  field.classList.add("invalid");

  field.setAttribute("aria-invalid", "true");

  errorElement.textContent = message;
}

// 5. CLEAR ERROR MESSAGES

function clearError(field) {
  const errorElement = document.getElementById(field.id + "Error");

  field.classList.remove("invalid");

  field.removeAttribute("aria-invalid");

  errorElement.textContent = "";
}

// 6. VALIDATE NAME

function validateName() {
  const name = nameInput.value.trim();

  const namePattern = /^[\p{L} ]+$/u;

  if (name === "") {
    showError(nameInput, "Name is required.");

    return false;
  }

  if (!namePattern.test(name)) {
    showError(nameInput, "Name must contain letters and spaces only.");

    return false;
  }

  clearError(nameInput);

  return true;
}

// 7. VALIDATE EMAIL

function validateEmail() {
  const email = emailInput.value.trim();

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (email === "") {
    showError(emailInput, "Email address is required.");

    return false;
  }

  if (!emailPattern.test(email)) {
    showError(emailInput, "Please enter a valid email address.");

    return false;
  }

  clearError(emailInput);

  return true;
}

// 8. VALIDATE PHONE NUMBER

function validatePhone() {
  const phone = phoneInput.value.trim();

  // Kenyan mobile numbers:
  // 07XXXXXXXX
  // 01XXXXXXXX
  // 2547XXXXXXXX
  // 2541XXXXXXXX

  const phonePattern = /^(?:0[17]\d{8}|254[17]\d{8})$/;

  if (phone === "") {
    showError(phoneInput, "Phone number is required.");

    return false;
  }

  if (!phonePattern.test(phone)) {
    showError(phoneInput, "Enter a valid Kenyan phone number.");

    return false;
  }

  clearError(phoneInput);

  return true;
}

// 9. VALIDATE DATE

function validateDate() {
  const date = dateInput.value;

  if (date === "") {
    showError(dateInput, "Reservation date is required.");

    return false;
  }

  if (date < getLocalDate()) {
    showError(dateInput, "Reservation date must be today or later.");

    return false;
  }

  clearError(dateInput);

  return true;
}

// 10. VALIDATE TIME

function validateTime() {
  const time = timeInput.value;

  if (time === "") {
    showError(timeInput, "Reservation time is required.");

    return false;
  }

  if (time < OPENING_TIME || time > CLOSING_TIME) {
    showError(timeInput, "Choose a time between 09:00 and 21:00.");

    return false;
  }

  clearError(timeInput);

  return true;
}

// 11. VALIDATE NUMBER OF GUESTS

function validateGuests() {
  const guests = guestsInput.value;

  const numberOfGuests = Number(guests);

  if (guests === "") {
    showError(guestsInput, "Number of guests is required.");

    return false;
  }

  if (
    !Number.isInteger(numberOfGuests) ||
    numberOfGuests < 1 ||
    numberOfGuests > 10
  ) {
    showError(guestsInput, "Guests must be a whole number from 1 to 10.");

    return false;
  }

  clearError(guestsInput);

  return true;
}

// 12. VALIDATE THE COMPLETE FORM

function validateForm() {
  const results = [
    validateName(),

    validateEmail(),

    validatePhone(),

    validateDate(),

    validateTime(),

    validateGuests(),
  ];

  return results.every((result) => result === true);
}

// 13. CHECK FIELDS WHEN THE USER MAKES CHANGES

nameInput.addEventListener("input", validateName);

emailInput.addEventListener("input", validateEmail);

phoneInput.addEventListener("input", validatePhone);

dateInput.addEventListener("change", validateDate);

timeInput.addEventListener("change", validateTime);

guestsInput.addEventListener("input", validateGuests);

// 14. HANDLE FORM SUBMISSION

form.addEventListener("submit", function (event) {
  // Stop the browser from submitting
  // the form before our validation.

  event.preventDefault();

  // Hide previous confirmation.

  successMessage.hidden = true;

  // Validate all required fields.

  const isValid = validateForm();

  // If any field is invalid, stop here.

  if (!isValid) {
    const firstInvalidField = form.querySelector(".invalid");

    if (firstInvalidField) {
      firstInvalidField.focus();
    }

    return;
  }

  // If all fields are valid:

  const customerName = nameInput.value.trim();

  successMessage.textContent = `Thank you, ${customerName}! Your reservation details have been submitted successfully.`;

  successMessage.hidden = false;

  // Clear the form.

  form.reset();

  // Restore the minimum date.

  dateInput.min = getLocalDate();
});
