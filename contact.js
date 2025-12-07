// Listen for form submission
document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault(); // Prevent default form submission

    // Collect form data
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value;
    const message = document.getElementById("message").value.trim();

    // Simple email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        alert("Please enter a valid email address.");
        return;
    }

    // Check for empty fields
    if (!name || !email || !subject || !message) {
        alert("Please fill out all fields before submitting.");
        return;
    }

    // Create a submission object
    const submission = { name, email, subject, message, date: new Date().toLocaleString() };

    // Get existing submissions from localStorage
    let submissions = JSON.parse(localStorage.getItem("contactSubmissions")) || [];

    // Add new submission
    submissions.push(submission);

    // Save back to localStorage
    localStorage.setItem("contactSubmissions", JSON.stringify(submissions));

    // Log submissions for demonstration
    console.log(submissions);

    // Show success message
    alert("Message sent successfully!");

    // Reset the form
    this.reset();
});
