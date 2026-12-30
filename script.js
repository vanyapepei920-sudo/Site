const chat = document.getElementById("chat");
const messages = document.getElementById("messages");
const suggestions = document.getElementById("suggestions");
const input = document.getElementById("messageInput");

function openChat() {
  chat.classList.add("open");
  chat.setAttribute("aria-hidden", "false");
  document.getElementById("chatLauncher").hidden = true;
  setTimeout(() => input.focus(), 200);
}

function closeChat() {
  chat.classList.remove("open");
  chat.setAttribute("aria-hidden", "true");
  document.getElementById("chatLauncher").hidden = false;
}

["openChat", "openChatFooter", "chatLauncher"].forEach((id) => {
  document.getElementById(id).addEventListener("click", openChat);
});

document.getElementById("closeChat").addEventListener("click", closeChat);

function addMessage(text, type = "bot") {
  const message = document.createElement("div");
  message.className = `message ${type}`;
  message.textContent = text;
  messages.appendChild(message);
  messages.scrollTop = messages.scrollHeight;
}

function botResponse(text) {
  const value = text.toLowerCase();

  if (value.includes("заказ") && (value.includes("измен") || value.includes("отмен"))) {
    return "Чтобы изменить или отменить заказ, нужен его номер. Отправьте номер в формате ORD-12345.";
  }
  if (value.includes("достав") || value.includes("трек") || value.includes("статус")) {
    return "Для проверки доставки сообщите номер заказа. Номер трека появляется после передачи посылки в службу доставки.";
  }
  if (value.includes("возврат") || value.includes("вернуть")) {
    return "Я могу объяснить процесс возврата. Назовите причину и номер заказа — либо возьмите помощь оператора.";
  }
  if (value.includes("оплат") || value.includes("списал") || value.includes("карта")) {
    return "Опишите проблему и прикрепите дату, сумму и последние 4 цифры карты. Не отправляйте полный номер или CVV.";
  }
  if (value.includes("оператор") || value.includes("человек") || value.includes("специалист")) {
    return "Передаю запрос оператору.";
  }

  return "Я не нашёл точного ответа. Номер заказа, тема вопроса или краткое описание проблемы помогут мне уточнить решение.";
}

function showOperatorCard() {
  const card = document.createElement("div");
  card.className = "operator-card";
  card.innerHTML =
    "<strong>Связь с оператором</strong>" +
    "<p>Демо-режим: в рабочем сайте после отправки запрос появится у операторов поддержки.</p>" +
    '<button type="button">Запросить оператора</button>';
  card.querySelector("button").addEventListener("click", () => {
    card.querySelector("button").disabled = true;
    card.querySelector("button").textContent = "Запрос отправлен";
  });
  messages.appendChild(card);
  messages.scrollTop = messages.scrollHeight;
}

function sendMessage(text) {
  const value = text.trim();
  if (!value) return;

  addMessage(value, "user");
  suggestions?.remove();

  setTimeout(() => {
    const reply = botResponse(value);
    addMessage(reply);

    if (
      value.toLowerCase().includes("оператор") ||
      value.toLowerCase().includes("человек") ||
      value.toLowerCase().includes("специалист")
    ) {
      showOperatorCard();
    } else {
      setTimeout(showOperatorCard, 350);
    }
  }, 550);
}

document.getElementById("composer").addEventListener("submit", (event) => {
  event.preventDefault();
  sendMessage(input.value);
  input.value = "";
});

suggestions.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  sendMessage(button.dataset.topic);
});
