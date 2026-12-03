const buttons = document.querySelectorAll(".source-button");

buttons.forEach(function(button) {
    button.addEventListener("click", function() {

        const content = button.nextElementSibling;

        content.hidden = !content.hidden;

        const copyButton = content.querySelector(".copy-button");
        copyButton.textContent = "コピー";

    });
});

const copyButtons = document.querySelectorAll(".copy-button");

copyButtons.forEach(function(button) {

    button.addEventListener("click", async function() {

        const sourceItem = button.closest(".source-item");
        const code = sourceItem.querySelector("code").textContent;

        await navigator.clipboard.writeText(code);

        button.textContent = "コピーしました！";

    });

});