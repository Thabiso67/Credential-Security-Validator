// Elements
const passwordInput = document.getElementById("password");
const passwordForm = document.getElementById("passwordForm");
const checkBtn = document.getElementById("checkBtn");
const clearBtn = document.getElementById("clearBtn");
const togglePassword = document.getElementById("togglePassword");
const result = document.getElementById("result");
const gifContainer = document.getElementById("gifContainer");

// Criteria elements
const criteriaEls = {
  length: document.getElementById("c-length"),
  upper: document.getElementById("c-upper"),
  lower: document.getElementById("c-lower"),
  number: document.getElementById("c-number"),
  special: document.getElementById("c-special")
};

// Password requirements
const CRITERIA = [
  {
    key: "length",
    test: pw => pw.length >= 12
  },
  {
    key: "upper",
    test: pw => /[A-Z]/.test(pw)
  },
  {
    key: "lower",
    test: pw => /[a-z]/.test(pw)
  },
  {
    key: "number",
    test: pw => /\d/.test(pw)
  },
  {
    key: "special",
    test: pw => /[^A-Za-z0-9]/.test(pw)
  }
];

// Evaluate password
function evaluatePassword(password) {

  const met = {};
  let score = 0;

  for (const criterion of CRITERIA) {
    met[criterion.key] = criterion.test(password);

    if (met[criterion.key]) {
      score++;
    }
  }

  // Estimate strength using length and criteria
  let strength;

  if (password.length < 8 || score <= 2) {
    strength = "Weak";
  } 
  else if (
    password.length >= 12 &&
    score >= 4
  ) {
    strength = "Strong";
  } 
  else {
    strength = "Medium";
  }

  return { strength, met, score };
}

// Update checklist
function setCriterionState(element, isMet) {

  element.classList.toggle("met", isMet);
  element.classList.toggle("not-met", !isMet);

  const status = element.querySelector(".status");

  status.textContent = isMet ? "✓" : "○";
}

// Reset checklist
function resetChecklist() {

  for (const key in criteriaEls) {
    setCriterionState(criteriaEls[key], false);
  }
}

// Display results
function updateUI() {

  const password = passwordInput.value;

  // Handle empty input
  if (password.length === 0) {

    result.textContent = "Please enter a password.";
    result.className = "strength-none";

    resetChecklist();
    gifContainer.replaceChildren();

    return;
  }

  // Evaluate password
  const { strength, met, score } =
    evaluatePassword(password);

  // Display strength
  result.textContent =
    `Password Strength: ${strength} (${score}/5 criteria met)`;

  result.className = "";

  result.classList.add(
    `strength-${strength.toLowerCase()}`
  );

  // Update checklist
  for (const criterion of CRITERIA) {

    setCriterionState(
      criteriaEls[criterion.key],
      met[criterion.key]
    );
  }

  // Display GIF for strong passwords
  gifContainer.replaceChildren();

  if (strength === "Strong") {

    const gif = document.createElement("img");

    gif.src = "Images/arnold schwarzenegger flexing.gif";
    gif.alt = "Strong password celebration";
    gif.width = 120;
    gif.height = 120;

    gifContainer.appendChild(gif);
  }
}

// Check button / form submission
passwordForm.addEventListener("submit", function(event) {

  event.preventDefault();

  updateUI();
});

// Show / hide password
togglePassword.addEventListener("click", function() {

  const isHidden = passwordInput.type === "password";

  passwordInput.type = isHidden ? "text" : "password";

  togglePassword.textContent =
    isHidden ? "Hide" : "Show";
});

// Clear button
clearBtn.addEventListener("click", function() {

  passwordInput.value = "";

  result.textContent = "";
  result.className = "";

  gifContainer.replaceChildren();

  resetChecklist();

  passwordInput.type = "password";
  togglePassword.textContent = "Show";

  passwordInput.focus();
});

// Initial state
resetChecklist();
