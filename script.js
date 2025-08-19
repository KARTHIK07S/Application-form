document.getElementById("registrationForm").addEventListener("submit", function(event) {
  event.preventDefault(); // stop page refresh

  let name = document.getElementById("fullname").value;
  let email = document.getElementById("email").value;
  let phone = document.getElementById("phone").value;

  if (name.trim() === "" || email.trim() === "" || phone.trim() === "") {
    alert("❌ Please fill all required fields!");
    return;
  }

  alert("✅ Registration Successful! Welcome, " + name + " 🎉");
  this.reset(); // clear form after success
});
