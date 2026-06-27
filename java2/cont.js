const form = document.querySelector("#contactForm");
const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const messageInput = document.querySelector("#message");
const statusText = document.querySelector("#status");



window.addEventListener("load", () => {

    nameInput.value =
        localStorage.getItem("name") || "";

    emailInput.value =
        localStorage.getItem("email") || "";

    messageInput.value =
        localStorage.getItem("message") || "";

});


function saveData() {

    localStorage.setItem(
        "name",
        nameInput.value
    );

    localStorage.setItem(
        "email",
        emailInput.value
    );

    localStorage.setItem(
        "message",
        messageInput.value
    );
}



form.addEventListener("submit", (event) => {

    event.preventDefault();

    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (
        nameInput.value.trim() === "" ||
        emailInput.value.trim() === "" ||
        messageInput.value.trim() === ""
    ) {

        statusText.textContent =
            "Заполните все поля!";

        statusText.style.color = "red";

        return;
    }

    if (
        !emailPattern.test(emailInput.value)
    ) {

        statusText.textContent =
            "Некорректный e-mail!";

        statusText.style.color = "red";

        return;
    }

    statusText.textContent =
        "Сообщение успешно отправлено!";

    statusText.style.color = "green";

    form.reset();

    localStorage.removeItem("name");
    localStorage.removeItem("email");
    localStorage.removeItem("message");

});