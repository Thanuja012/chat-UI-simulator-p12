let chatBox = document.getElementById("chatBox");
let input = document.getElementById("messageInput");

// Send Message
function sendMessage() {
  let text = input.value.trim();

  if (text === "") return;

  // User Message
  addMessage(text, "user");

  input.value = "";

  // Bot Reply Simulation
  setTimeout(() => {
    botReply(text);
  }, 1000);
}

// Add Message to Chat
function addMessage(text, sender) {
  let msg = document.createElement("div");
  msg.classList.add("message", sender);
  msg.textContent = text;

  chatBox.appendChild(msg);

  // Auto Scroll Down
  chatBox.scrollTop = chatBox.scrollHeight;
}

// Bot Reply Logic
function botReply(userText) {
  let reply = " I didn't understand that.";

  if (userText.toLowerCase().includes("hello")) {
    reply = "Hi there How are you?";
  }
  else if (userText.toLowerCase().includes("how are you")) {
    reply = "I'm doing great  Thanks for asking!";
  }
  else if (userText.toLowerCase().includes("bye")) {
    reply = "Goodbye  Have a nice day!";
  }
  else {
    reply = "That's interesting  Tell me more!";
  }

  addMessage(reply, "bot");
}

// Enter Key Support
input.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    sendMessage();
  }
});
