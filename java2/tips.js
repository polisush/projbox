

const quoteBlock = document.getElementById("quote");

fetch("https://api.quotable.io/random")
    .then(response => response.json())
    .then(data => {
        quoteBlock.innerHTML =
            `"${data.content}" <br><br>— ${data.author}`;
    })
    .catch(() => {
        quoteBlock.innerHTML =
            "Успех — это сумма маленьких усилий, повторяемых каждый день.";
    });




const hiddenElements =
    document.querySelectorAll(".hidden");

const observer =
    new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }

        });

    }, {
        threshold: 0.2
    });

hiddenElements.forEach(element => {
    observer.observe(element);
});