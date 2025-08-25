document.getElementById('rsvp-form').addEventListener('submit', function(event) {
    event.preventDefault();

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const attending = document.getElementById('attending').value;
    const message = document.getElementById('message').value;

    // Basic validation (can be improved)
    if (!name || !email) {
        alert('Please fill in all required fields.');
        return;
    }

    // Simulate form submission (replace with actual API call)
    setTimeout(function() {
        document.getElementById('rsvp-message').textContent = 'Thank you, ' + name + '! Your RSVP has been received.';
        document.getElementById('rsvp-form').reset();
    }, 500);
});