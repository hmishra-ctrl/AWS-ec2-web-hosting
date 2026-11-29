document.getElementById("contactForm").addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  const feedback = document.getElementById("formFeedback");

  if (name === "" || email === "" || message === "") {
    feedback.style.color = "red";
    feedback.textContent = "Please fill in all fields.";
    return;
  }

  if (!email.includes("@") || !email.includes(".")) {
    feedback.style.color = "red";
    feedback.textContent = "Please enter a valid email address.";
    return;
  }

  feedback.style.color = "green";
  feedback.textContent = "Thank you, " + name + "! Your message has been received.";
  document.getElementById("contactForm").reset();
});
