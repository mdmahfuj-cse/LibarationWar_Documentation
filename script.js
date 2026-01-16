// --- CLOCK FUNCTION ---
function updateTime() {
    const now = new Date();
    const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    const dateString = now.toLocaleDateString();
    
    const clockElement = document.getElementById('clockDisplay');
    if (clockElement) {
        clockElement.innerText = `${dateString} | ${timeString}`;
    }
}

// Update clock every second
setInterval(updateTime, 1000);
updateTime(); // Initial call

// --- CONTACT FORM VALIDATION ---
document.addEventListener('DOMContentLoaded', () => {
    const archiveForm = document.getElementById('archiveForm');

    if (archiveForm) {
        archiveForm.addEventListener('submit', function(event) {
            event.preventDefault();

            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const subject = document.getElementById('subject').value.trim();
            const message = document.getElementById('message').value.trim();

            if (name === "" || email === "" || subject === "") {
                alert("Please fill in the required fields (Name, Email, Subject).");
                return;
            }

            if (!email.includes("@")) {
                alert("Please enter a valid email address.");
                return;
            }

            // Success Simulation
            alert(`Thank you, ${name}! Your submission for "${subject}" has been received. We will review your materials shortly.`);
            
            archiveForm.reset();
        });
    }
});
