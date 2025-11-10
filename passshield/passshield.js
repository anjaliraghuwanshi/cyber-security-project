// Password Strength Checker
const passwordInput = document.getElementById("passwordInput");
const bar = document.getElementById("bar");
const strengthText = document.getElementById("strengthText");
const entropyDisplay = document.getElementById("entropyDisplay");
const tips = document.getElementById("tips");

passwordInput.addEventListener("input", () => {
  const password = passwordInput.value;
  const { score, percentage, entropy, suggestions } = checkStrength(password);
  showStrength(score, percentage, entropy, suggestions);
});

function checkStrength(password) {
  let score = 0;
  let suggestions = [];
  const length = password.length;

  if (length >= 8) score++;
  else suggestions.push("Use at least 8 characters.");

  if (/[A-Z]/.test(password)) score++;
  else suggestions.push("Add uppercase letters.");

  if (/[0-9]/.test(password)) score++;
  else suggestions.push("Add some numbers.");

  if (/[^A-Za-z0-9]/.test(password)) score++;
  else suggestions.push("Add symbols like @, #, $, %.");

  const entropy = calcEntropy(password);
  const percentage = Math.min((score / 4) * 100 + entropy / 2, 100);
  return { score, percentage, entropy, suggestions };
}

function calcEntropy(password) {
  let charset = 0;
  if (/[a-z]/.test(password)) charset += 26;
  if (/[A-Z]/.test(password)) charset += 26;
  if (/[0-9]/.test(password)) charset += 10;
  if (/[^A-Za-z0-9]/.test(password)) charset += 32;
  const entropy = password.length * Math.log2(charset || 1);
  return Math.round(entropy);
}

 function showStrength(score, percentage, entropy, suggestions) {
  const colors = ["#ff4d4d", "#ffa500", "#ffff66", "#00e676"];
  const texts = ["Weak", "Fair", "Good", "Strong"];
  
  bar.style.width = `${percentage}%`;
  bar.style.background = colors[score - 1] || "transparent";
  strengthText.innerText = `Strength: ${texts[score - 1] || "None"} (${Math.round(percentage)}%)`;
  entropyDisplay.innerText = `Entropy: ${entropy} bits`;
  
  tips.innerHTML = suggestions.length
    ? `Tips:<br>• ${suggestions.join("<br>• ")}`
    : "✅ Great password!";
}


// ------------------------------
// Password Generator
// ------------------------------
const generateBtn = document.getElementById("generateBtn");
const copyBtn = document.getElementById("copyBtn");
const generatedPassword = document.getElementById("generatedPassword");
const lengthInput = document.getElementById("length");

generateBtn.addEventListener("click", () => {
  const length = parseInt(lengthInput.value);
  const lower = document.getElementById("includeLower").checked;
  const upper = document.getElementById("includeUpper").checked;
  const numbers = document.getElementById("includeNumbers").checked;
  const symbols = document.getElementById("includeSymbols").checked;
  generatedPassword.value = generatePassword(length, lower, upper, numbers, symbols);
});

copyBtn.addEventListener("click", () => {
  if (generatedPassword.value.trim() === "") {
    alert("Generate a password first!");
    return;
  }
  navigator.clipboard.writeText(generatedPassword.value);
  alert("✅ Password copied to clipboard!");
});

function generatePassword(length, lower, upper, numbers, symbols) {
  let charset = "";
  if (lower) charset += "abcdefghijklmnopqrstuvwxyz";
  if (upper) charset += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  if (numbers) charset += "0123456789";
  if (symbols) charset += "!@#$%^&*()_+[]{}<>?/|~";
  if (charset === "") return "Select at least one option!";
  let password = "";
  for (let i = 0; i < length; i++) {
    password += charset.charAt(Math.floor(Math.random() * charset.length));
  }
  return password;
}
