const imageDialog = document.querySelector(".image-dialog");
const enlargedImage = document.querySelector(".dialog-image");
const imageCaption = document.querySelector(".dialog-caption");
const closeButton = document.querySelector(".dialog-close");

document.querySelectorAll(".image-button").forEach((button) => {
  button.addEventListener("click", () => {
    const image = button.querySelector("img");
    enlargedImage.src = button.dataset.image;
    enlargedImage.alt = button.dataset.alt;
    imageCaption.textContent = button.closest(".project").querySelector("h3").textContent;
    imageDialog.showModal();
    closeButton.focus();
  });
});

closeButton.addEventListener("click", () => imageDialog.close());

imageDialog.addEventListener("click", (event) => {
  if (event.target === imageDialog) imageDialog.close();
});
