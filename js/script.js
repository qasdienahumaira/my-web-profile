
const contactForm = document.getElementById("contactForm");
const messageBox = document.getElementById("formMessage");
const resetBtn = document.querySelector(".btn-reset");
const messageInput = document.getElementById("message");
const charCount = document.getElementById("charCount");


if (messageInput && charCount) {
  messageInput.addEventListener("input", function () {
    const currentLength = messageInput.value.length;
    charCount.textContent = `${currentLength} / 300 characters`;
  });
}

contactForm.addEventListener("submit", function (event) {
  // Prevent the browser from reloading or showing HTTP 405
  event.preventDefault();

  const fullname = document.getElementById("fullname").value.trim();
  const email = document.getElementById("email").value.trim();
  const phoneInput = document.getElementById("phone");
  const phone = phoneInput ? phoneInput.value.trim() : "";
  const purposeSelect = document.getElementById("purpose");
  const purposeText = purposeSelect.options[purposeSelect.selectedIndex].text;
  const message = messageInput.value.trim();


  messageBox.className = "";


  if (fullname === "" || email === "" || message === "") {
    messageBox.textContent = "Please fill in your full name, email, and message.";
    messageBox.className = "msg-error";
    return;
  }

  
  if (!email.includes("@") || !email.includes(".")) {
    messageBox.textContent = "Please enter a valid email address (e.g., name@email.com).";
    messageBox.className = "msg-error";
    return;
  }


  if (phone !== "") {
    const phonePattern = /^[0-9-]+$/;
    const digitCount = phone.replace(/-/g, "").length;
    if (!phonePattern.test(phone) || digitCount < 9) {
      messageBox.textContent = "Please enter a valid phone number (digits and hyphens only, at least 9 digits).";
      messageBox.className = "msg-error";
      return;
    }
  }

  
  if (message.length < 10) {
    messageBox.textContent = "Your message must be at least 10 characters long.";
    messageBox.className = "msg-error";
    return;
  }


  messageBox.textContent = `Thank you, ${fullname}! Your "${purposeText}" message has been received.`;
  messageBox.className = "msg-success";
  contactForm.reset();
  if (charCount) {
    charCount.textContent = "0 / 300 characters";
  }
});


resetBtn.addEventListener("click", function () {
  messageBox.textContent = "";
  messageBox.className = "";
  if (charCount) {
    charCount.textContent = "0 / 300 characters";
  }
});
