const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const close = document.getElementById('close-lightbox');

document.querySelectorAll('.gallery-img').forEach(img => {
  img.onclick = () => {
    lightbox.style.display = 'flex';
    lightboxImg.src = img.src;
  };
});

close.onclick = () => lightbox.style.display = 'none';

// SEARCH FILTER
document.getElementById('searchBox').addEventListener('keyup', function() {
  let filter = this.value.toLowerCase();
  document.querySelectorAll('#galleryContainer img').forEach(img => {
    let text = img.alt.toLowerCase();
    img.style.display = text.includes(filter) ? '' : 'none';
  });
});

document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();
    document.getElementById("formResponse").style.display = "block";
    this.reset();
});