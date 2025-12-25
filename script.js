const uploadInput = document.getElementById("card-upload");
const previewImage = document.getElementById("preview-image");
const previewName = document.getElementById("preview-name");
const previewMeta = document.getElementById("preview-meta");
const previewList = document.getElementById("preview-list");
const uploadForm = document.querySelector(".upload-form");

const previewItems = [];

uploadInput.addEventListener("change", (event) => {
  const file = event.target.files[0];
  if (!file) {
    return;
  }

  previewImage.src = URL.createObjectURL(file);
  previewName.textContent = file.name;
  previewMeta.textContent = `${(file.size / 1024).toFixed(1)} KB • ${file.type || "Afbeelding"}`;
});

uploadForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(uploadForm);
  const name = formData.get("card-name");
  const condition = formData.get("condition");
  const price = formData.get("price");

  const listItem = document.createElement("li");
  listItem.textContent = `${name} • ${condition} • €${price}`;
  previewItems.unshift(listItem);

  previewList.innerHTML = "";
  previewItems.slice(0, 3).forEach((item) => previewList.appendChild(item));

  uploadForm.reset();
  previewName.textContent = "Upload toegevoegd";
  previewMeta.textContent = "Je kaart is klaar om te verhandelen.";
});
