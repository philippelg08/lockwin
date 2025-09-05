const messages = [
    "Stay locked in 🔒",
    "You got this 💪",
    "No Instagram now 👀",
    "Focus = future wins 🚀"
  ];
  
  const speech = document.getElementById("speech");
  
  let i = 0;
  setInterval(() => {
    i = (i + 1) % messages.length;
    speech.textContent = messages[i];
  }, 5000); // change every 5 seconds