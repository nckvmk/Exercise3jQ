
$(document).ready(function() {
    
    // Get the current date and the day of the week
    const today = new Date();
    // In JavaScript's .getDay(), Sunday is represented by 0
    const dayOfWeek = today.getDay();

    // Select the message element using jQuery
    const $message = $('#message');

    // Check if it is Sunday (0)
    if (dayOfWeek === 0) {
        $message.text('It is Sunday!');
        $message.css('color', 'green');
    } else {
        $message.text('It is not Sunday.');
        $message.css('color', 'blue');
    }
    
});