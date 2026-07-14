// Function 1: Processes the Room Booking Desk
function handleBooking(event) {
    event.preventDefault();

    const name = document.getElementById('guestName').value;
    const room = document.getElementById('roomType').value;
    const checkIn = document.getElementById('checkIn').value;
    const checkOut = document.getElementById('checkOut').value;
    
    const messageBox = document.getElementById('bookingMessage');

    // Pop open custom confirmation banner on screen
    messageBox.innerText = `☀️ Success! Thank you, ${name}. We have requested your ${room} reservation for the dates ${checkIn} to ${checkOut}. Our Alotau office will email you shortly!`;
    messageBox.style.display = "block";
    
    // Clear forms out
    document.getElementById('guestName').value = "";
    document.getElementById('checkIn').value = "";
    document.getElementById('checkOut').value = "";
}

// Function 2: Processes the New Contact Us Section Form
function handleContact(event) {
    event.preventDefault();

    const email = document.getElementById('contactEmail').value;
    const msgBox = document.getElementById('contactSuccess');

    // Show feedback popup alert
    msgBox.innerText = `✉️ Message received! We have logged your request. Our booking staff will follow up at ${email}. Thank you for contacting Driftwood Resort.`;
    msgBox.style.display = "block";

    // Clear inputs out
    document.getElementById('contactEmail').value = "";
    document.getElementById('contactMessage').value = "";
}
