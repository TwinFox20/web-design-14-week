const theme = document.getElementById("theme");

const changeTheme = () =>
  document.documentElement.className = theme.value;

theme.onchange = changeTheme;
changeTheme()

const form = document.getElementById("feedback_form");

const username = document.getElementById("username");
const email = document.getElementById("email");
const topic = document.getElementById("topic");
const message = document.getElementById("message");
const agreement = document.getElementById("agreement");

const result = document.getElementById("result");

function showError(input, errorId, text) {
  const errorElement = document.getElementById(errorId);
  input.classList.add("invalid");
  input.classList.remove("valid");
  input.setAttribute("aria-invalid", "true");
  errorElement.textContent = text;
}

function clearError(input, errorId) {
  const errorElement = document.getElementById(errorId);
  input.classList.remove("invalid");
  input.classList.add("valid");
  input.setAttribute("aria-invalid", "false");
  errorElement.textContent = "";
}

function validateName() {
  const nameValue = username.value.trim();

  if (nameValue.length < 2) {
    showError(username, "nameError", "Введите имя (минимум 2 символа)");
    return false;
  }
  clearError(username, "nameError");
  return true;
}

username.onchange = validateName;

function validateEmail() {
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const emailValue = email.value.trim();
  if(!emailPattern.test(emailValue)) {
    showError(email, "emailError", "Введите корректный email")
    return false;
  }
  clearError(email, "emailError");
  return true;
}

email.onchange = validateEmail;

function validateTopic() {
  const topicValue = topic.value;
  if (topicValue === "") {
    showError(topic, "topicError", "Выберите тему обращения");
    return false;
  }
  clearError(topic, "topicError");
  return true;
}

topic.onchange = validateTopic;

function validateMessage() {
  const messageValue = message.value.trim();
  if(messageValue.length < 20) {
    showError(message, "messageError", "Слишком короткое сообщение");
    return false;
  }
  else if(messageValue.length > 500) {
    showError(message, "messageError", "Слишком длинное сообщение");
    return false;
  }
  clearError(message, "messageError");
  return true;
}

message.onchange = validateMessage;

const selectedContact = () => document.querySelector('input[name="contact"]:checked');

function validateAgreement() {
  if(!agreement.checked) {
    showError(agreement, "agreementError", "Необходимо согласие на обработку данных");
    return false;
  }
  clearError(agreement, "agreementError");
  return true;
}

agreement.onchange = validateAgreement;

form.addEventListener("submit", event => {
  event.preventDefault();
  const isFormValid =
    validateName() &&
    validateEmail() &&
    validateTopic() &&
    validateMessage() &&
    validateAgreement();
  if(isFormValid) {
    console.log("Все данные корректны!");
  } else {
    console.log("Форма содержит ошибки!");
  }
});
