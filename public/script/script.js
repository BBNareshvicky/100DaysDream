let investmentAmount = parseInt(document.getElementById("investment_amonut").innerText.replace(',', ''));
let investIndicator = document.getElementById("investIndicator");

if (investmentAmount === 10000 || investmentAmount === 25000 || investmentAmount === 50000 || investmentAmount === 100000) {
    investIndicator.style.width = "100%";
} else {
    investIndicator.style.width = "0%";
}

let balance = parseInt(document.getElementById("balance").innerText.replace(',', ''));
let balanceIndicator = document.getElementById("balanceIndicator");

let percentage = (balance / investmentAmount) * 50;
balanceIndicator.style.width = `${percentage}%`;

// message box code 

var modal = document.getElementById("myModal");
var span = document.getElementsByClassName("close")[0];
var notifyIcon = document.querySelector('.notify-icon');
var messages = [
    "Message 1: Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    "Message 2: Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    "Message 3: Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    "Message 4: Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur."
];
var deletedMessages = [];

notifyIcon.addEventListener('click', function() {
    modal.style.display = "block";
    notifyIcon.querySelector('.notify').style.display = 'none'; // Hide notification count
    var messageBox = document.getElementById('message-box');
    messageBox.innerHTML = "";
    messages.forEach(function(message, index) {
        if (!deletedMessages.includes(index)) {
            var p = document.createElement('p');
            p.textContent = message;
            var deleteButton = document.createElement('span');
            deleteButton.classList.add('delete-button');
            deleteButton.textContent = 'Delete';
            deleteButton.addEventListener('click', function() {
                messageBox.removeChild(p); // Remove the message
                deletedMessages.push(index); // Add the index to deleted messages
                if (messages.length === deletedMessages.length) {
                    modal.style.display = 'none'; // Hide modal if all messages are deleted
                }
            });
            p.appendChild(deleteButton);
            messageBox.appendChild(p);
        }
    });
});

span.onclick = function() {
    modal.style.display = "none";
};

window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = "none";
    }
};











