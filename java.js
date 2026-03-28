// Add to Cart Functionality
function addToCart(productName) {
    alert(productName + " has been added to your cart!");
  }
  
  // 3D tilt effect on shoe cards
  const cards = document.querySelectorAll('.shoe-card');
  
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left; // mouse X inside card
      const y = e.clientY - rect.top;  // mouse Y inside card
  
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
  
      // Max rotation 15 degrees
      const rotateX = ((y - centerY) / centerY) * 15;
      const rotateY = ((x - centerX) / centerX) * 15;
  
      card.style.transform = `rotateX(${-rotateX}deg) rotateY(${rotateY}deg) scale(1.1)`;
    });
  
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'rotateX(0deg) rotateY(0deg) scale(1)';
    });
  });
  