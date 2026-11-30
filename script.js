const images = [
  "Images/1.jpeg",
  "Images/2.jpeg",
  "Images/3.jpeg",
  "Images/4.jpeg",
  "Images/5.jpeg",
  "Images/6.jpeg",
];

let index = 0;

const galleryImage = document.getElementById("galleryImage");
const caption = document.getElementById("imageCaption");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

function showImage() {
  galleryImage.src = images[index];
  caption.textContent = "Image " + (index + 1) + " of " + images.length;
}

nextBtn.addEventListener("click", function () {
  index = index + 1;
  if (index > 5) {
    index = 0;
  }
  showImage();
});

prevBtn.addEventListener("click", function () {
  index = index - 1;
  if (index < 0) {
    index = 5;
  }
  showImage();
});
