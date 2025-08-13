// If the GTM dataLayer doesn't exist, create it
window.dataLayer = window.dataLayer || [];

// Grab the form and the message display area
const leadForm = document.getElementById('leadForm');
const messageBox = document.getElementById('message');

// Run this when the form is submitted
leadForm.addEventListener('submit', function (event) {
    event.preventDefault(); // Stop the form from refreshing the page

    // Trim form values
    const formData = {
        firstName: document.getElementById('firstName').value.trim(),
        lastName: document.getElementById('lastName').value.trim(),
        email: document.getElementById('email').value.trim(),
        phone: document.getElementById('phone').value.trim()
    };

    // Send the form data to GTM
    dataLayer.push({
        event: 'lead_form_submitted',
        lead_first_name: formData.firstName,
        lead_last_name: formData.lastName,
        lead_email: formData.email,
        lead_phone: formData.phone
    });

    // Send form to Zapier webhook
    fetch("https://hooks.zapier.com/hooks/catch/24157922/u6dr737/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
            firstName: formData.firstName,
            lastName: formData.lastName,
            email: formData.email,
            phone: formData.phone
        })
    })
    .then(response => response.text())
    .then(data => {
        console.log("Data sent to Zapier:", data);
        messageBox.textContent = "Form submitted successfully!";
        messageBox.classList.remove('hidden');
        leadForm.reset();
    })
    .catch(error => {
        console.error("Error sending to Zapier:", error);
        messageBox.textContent = "There was an error submitting the form. Please try again.";
        messageBox.classList.remove('hidden');
    });

});
