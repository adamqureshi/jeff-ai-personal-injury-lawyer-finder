document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("#lead-form");
  const zipInput = form?.querySelector('input[name="zip"]');
  const placeholderAddress = "replace@jeffai.com";

  if (zipInput) {
    zipInput.addEventListener("input", () => {
      zipInput.value = zipInput.value.replace(/[^0-9-]/g, "").slice(0, 10);
    });
  }

  if (!form) return;

  const helper = document.createElement("p");
  helper.className = "form-meta";
  helper.style.display = "none";
  form.appendChild(helper);

  form.addEventListener("submit", (event) => {
    if (form.action.includes(placeholderAddress)) {
      event.preventDefault();
      helper.style.display = "block";
      helper.textContent = "Quick setup step: replace replace@jeffai.com in index.html with your real lead inbox before the form can go live.";
      helper.style.color = "#7a3d00";
      helper.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  });

  if (form.action.includes(placeholderAddress)) {
    console.warn("JEFF AI lead form not configured yet. Update replace@jeffai.com in index.html before going live.");
  }
});
