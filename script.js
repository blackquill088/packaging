const inquiryButtons = document.querySelectorAll(".js-inquiry");
const toast = document.querySelector(".toast");
let toastTimer;

function showInquiryTip() {
  toast.classList.add("is-visible");
  toast.setAttribute("aria-hidden", "false");

  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    toast.classList.remove("is-visible");
    toast.setAttribute("aria-hidden", "true");
  }, 3400);
}

inquiryButtons.forEach((button) => {
  button.addEventListener("click", showInquiryTip);
});
