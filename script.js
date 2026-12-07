document.querySelectorAll(".current-year").forEach(el => el.textContent = new Date().getFullYear());

document.querySelectorAll(".demo-form").forEach(form => {
  form.addEventListener("submit", event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const feedback = form.querySelector(".form-feedback");
    if (feedback) feedback.textContent = "Thank you! Your details have been accepted in this demo.";
    form.reset();
  });
});
