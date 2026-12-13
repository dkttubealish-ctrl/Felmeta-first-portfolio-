
// Mobile-friendly navigation and smooth scrolling
document.querySelectorAll('.navbar a').forEach(link => {
  link.addEventListener('click', function(event) {
    const target = document.querySelector(this.getAttribute('href'));

    if (target) {
      event.preventDefault();
      target.scrollIntoView({
        behavior: 'smooth'
      });
    }
  });
});

// Welcome message in the browser console
console.log("Welcome to FELMETA Portfolio!");
console.log("Thanks for visiting my website.");
