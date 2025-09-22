function submitForm(e) {
  e.preventDefault();
  alert("Pesan Anda telah dikirim! Terima kasih.");
}

document.addEventListener("DOMContentLoaded", function () {
  const links = document.querySelectorAll("nav a");

  links.forEach(link => {
    link.addEventListener("mouseover", () => {
      link.style.transform = "scale(1.1)";
      link.style.transition = "transform 0.3s ease";
    });

    link.addEventListener("mouseout", () => {
      link.style.transform = "scale(1)";
    });
  });
});

