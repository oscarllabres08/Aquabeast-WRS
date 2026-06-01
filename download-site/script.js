const DOWNLOAD_LINKS = {
  customer: "./downloads/customer-app.apk",
  seller: "./downloads/seller-app.apk",
};

const SELLER_PIN = "101819";

const customerDownloadBtn = document.getElementById("customerDownloadBtn");
const sellerDownloadBtn = document.getElementById("sellerDownloadBtn");
const pinForm = document.getElementById("pinForm");
const sellerPinInput = document.getElementById("sellerPinInput");
const pinMessage = document.getElementById("pinMessage");

customerDownloadBtn.href = DOWNLOAD_LINKS.customer;
customerDownloadBtn.setAttribute("download", "");

pinForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const enteredPin = sellerPinInput.value.trim();

  if (enteredPin !== SELLER_PIN) {
    pinMessage.textContent = "Mali ang PIN code. Hindi ma-unlock ang seller app.";
    pinMessage.className = "message error";
    sellerDownloadBtn.classList.add("hidden");
    sellerPinInput.classList.add("shake");
    sellerPinInput.addEventListener("animationend", () => sellerPinInput.classList.remove("shake"), {
      once: true,
    });
    return;
  }

  sellerDownloadBtn.href = DOWNLOAD_LINKS.seller;
  sellerDownloadBtn.setAttribute("download", "");
  sellerDownloadBtn.classList.remove("hidden");
  pinMessage.textContent = "PIN accepted. Pwede na i-download ang seller app.";
  pinMessage.className = "message success";
});
