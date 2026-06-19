document.addEventListener("DOMContentLoaded", () => {
  // 1. Navbar Active Link & Hamburger Menu
  const sections = document.querySelectorAll("section");
  const navLinks = document.querySelectorAll(".navbar a");
  const hamburgerMenu = document.querySelector(".hamburger-menu");
  const navbar = document.querySelector(".navbar");

  hamburgerMenu.addEventListener("click", () => {
    navbar.classList.toggle("active");
    hamburgerMenu.querySelector("i").classList.toggle("fa-bars");
    hamburgerMenu.querySelector("i").classList.toggle("fa-times");
  });

  window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (pageYOffset >= sectionTop - sectionHeight / 3) {
        current = section.getAttribute("id");
      }
    });

    navLinks.forEach((a) => {
      a.classList.remove("active");
      if (a.getAttribute("href").substring(1) === current) {
        a.classList.add("active");
      }
    });

    // Menutup navbar saat scroll di mobile
    if (navbar.classList.contains("active") && window.innerWidth <= 768) {
      navbar.classList.remove("active");
      hamburgerMenu.querySelector("i").classList.add("fa-bars");
      hamburgerMenu.querySelector("i").classList.remove("fa-times");
    }
  });

  // 2. Efek Typing pada Hero Section
  const typed = new Typed(".typing-text", {
    strings: ["Network Engineer", "Web Developer"],
    typeSpeed: 100,
    backSpeed: 60,
    loop: true,
  });

  // 3. Scroll Reveal Animations (Mengambil kendali penuh untuk animasi muncul)
  ScrollReveal({
    distance: "80px",
    duration: 2000,
    delay: 200,
    reset: true,
  });

  ScrollReveal().reveal(".hero-content, .heading", { origin: "top" });
  ScrollReveal().reveal(".hero-image, .portfolio-box", { origin: "bottom" });
  ScrollReveal().reveal(".about-img", { origin: "left" });
  ScrollReveal().reveal(".about-content", { origin: "right" });
  ScrollReveal().reveal(".skill-card", { origin: "top", interval: 100 });

  // Tambahan Reveal untuk Kartu Sertifikat
  ScrollReveal().reveal(".certificate-card", {
    origin: "bottom",
    interval: 150,
  });

  ScrollReveal().reveal(".contact form", { origin: "bottom" });

  // 4. Handle Pengiriman Email via Web3Forms (Tanpa Database & Reload)
  const form = document.getElementById("contact-form");
  const result = document.getElementById("form-result");
  const btnSubmit = document.getElementById("form-btn");

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      // Ubah tampilan tombol saat proses loading
      btnSubmit.disabled = true;
      btnSubmit.innerText = "Mengirim...";
      result.style.color = "var(--text-color)";
      result.innerText = "Mohon tunggu sebentar...";

      const formData = new FormData(form);
      const object = Object.fromEntries(formData);
      const json = JSON.stringify(object);

      fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: json,
      })
        .then(async (response) => {
          let res = await response.json();
          if (response.status == 200) {
            result.style.color = "#58a6ff"; // Warna sukses biru main-color
            result.innerText = "Pesan berhasil dikirim! Terima kasih.";
            form.reset(); // Reset form jika sukses
          } else {
            console.log(response);
            result.style.color = "#ff7b72"; // Warna merah error
            result.innerText = res.message;
          }
        })
        .catch((error) => {
          console.log(error);
          result.style.color = "#ff7b72";
          result.innerText = "Terjadi kesalahan jaringan, coba lagi nanti.";
        })
        .then(() => {
          // Kembalikan status tombol ke semula
          btnSubmit.disabled = false;
          btnSubmit.innerText = "Kirim Pesan";
          setTimeout(() => {
            result.innerText = "";
          }, 5000); // Pesan status hilang otomatis setelah 5 detik
        });
    });
  }
});
