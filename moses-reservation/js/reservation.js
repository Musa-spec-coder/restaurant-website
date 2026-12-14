// =====================================
// MYCADE RESTAURANT RESERVATION SYSTEM
// =====================================

// GET FORM ELEMENTS

const reservationForm = document.getElementById("reservationForm");

const message = document.getElementById("message");

const dateInput = document.getElementById("date");

// SET MINIMUM RESERVATION DATE TO TODAY

const today = new Date();

const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
  .toISOString()
  .split("T")[0];

dateInput.min = localToday;

// HANDLE FORM SUBMISSION

reservationForm.addEventListener("submit", function (event) {
  // Prevent page from refreshing
  event.preventDefault();

  // GET CUSTOMER INFORMATION

  const fullName = document.getElementById("fullName").value.trim();

  const email = document.getElementById("email").value.trim();

  const phone = document.getElementById("phone").value.trim();

  const guests = document.getElementById("guests").value;

  const date = document.getElementById("date").value;

  const time = document.getElementById("time").value;

  const requests = document.getElementById("requests").value.trim();

  // VALIDATE FORM DATA

  if (!fullName || !email || !phone || !guests || !date || !time) {
    showMessage("Please fill in all required fields.", "error");

    return;
  }

  // VALIDATE EMAIL

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(email)) {
    showMessage("Please enter a valid email address.", "error");

    return;
  }

  // VALIDATE PHONE NUMBER

  const phonePattern = /^[0-9+\s()-]{7,20}$/;

  if (!phonePattern.test(phone)) {
    showMessage("Please enter a valid phone number.", "error");

    return;
  }

  // PREVENT PAST DATES

  if (date < localToday) {
    showMessage("Please select a future date.", "error");

    return;
  }

  // CREATE RESERVATION OBJECT

  const reservation = {
    id: Date.now(),

    fullName: fullName,

    email: email,

    phone: phone,

    guests: guests,

    date: date,

    time: time,

    requests: requests,

    status: "Pending",

    createdAt: new Date().toISOString(),
  };

  // SAVE RESERVATION IN LOCAL STORAGE

  try {
    const existingReservations = JSON.parse(
      localStorage.getItem("mycadeReservations") || "[]",
    );

    existingReservations.push(reservation);

    localStorage.setItem(
      "mycadeReservations",
      JSON.stringify(existingReservations),
    );
  } catch (error) {
    showMessage("Unable to save your reservation in this browser.", "error");

    return;
  }

  // DISPLAY SUCCESS MESSAGE

  showMessage(
    "Thank you, " +
      fullName +
      "! Your reservation request has been saved. " +
      "Please wait for confirmation from Mycade.",
    "success",
  );

  // RESET FORM

  reservationForm.reset();

  dateInput.min = localToday;
});

// MESSAGE DISPLAY FUNCTION

function showMessage(text, type) {
  message.textContent = text;

  message.className = type;
}
