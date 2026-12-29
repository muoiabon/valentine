// Messages displayed when clicking No
const messages = [
    "Are you sure?",
    "Really sure?",
    "Think again!",
    "Please reconsider!",
    "Last chance!",
    "Don't do this to me!",
    "You're breaking my heart!",
    "I'll be very sad!",
    "Please say YES! 🥺"
];

let messageIndex = 0;
let yesScale = 1;


// Handle No button
function handleNoClick() {

    const noButton = document.querySelector(".no-button");
    const yesButton = document.querySelector(".yes-button");

    // Change No button text
    noButton.textContent = messages[messageIndex];

    messageIndex = (messageIndex + 1) % messages.length;

    // Make Yes button bigger
    yesScale = Math.min(yesScale * 1.25, 10);

    yesButton.style.transform = `scale(${yesScale})`;
}


// Handle Yes button
function handleYesClick() {

    window.location.href = "yes_page.html";

}
