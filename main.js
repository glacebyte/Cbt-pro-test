const popupUrl = document.getElementById("popupUrl");
const openUrl = document.getElementById("openUrl");
const submitUrl = document.getElementById("submitUrl");
const closeUrl = document.querySelector(".popup-close");
const submitBtn = document.getElementById("submitUrl");
const inputUrl = document.getElementById("urlInput");

openUrl.addEventListener("click", () => {
  popupUrl.hidden = false;
});

closeUrl.addEventListener("click", () => {
  popupUrl.hidden = true;
});

submitBtn.addEventListener("click", goViewport);

inputUrl.addEventListener("keypress", (e) => {
  if (e.key === "Enter") goViewport();
});

function goViewport() {
  let val = inputUrl.value.trim();
  if (!val) return;

  if (!val.toLowerCase().startsWith("http")) {
    val = "https://" + val;
  }

  sessionStorage.setItem("qrResult", val);
  window.location.href = "viewport.html";
}
