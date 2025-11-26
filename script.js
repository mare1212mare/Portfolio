// Promena header pozadine pri skrolu
const header = document.getElementById('header');
const onScroll = () => {
  if (window.scrollY > 10) header.classList.add('scrolled');
  else header.classList.remove('scrolled');
};
window.addEventListener('scroll', onScroll);
onScroll();

// Mobile burger meni
const burger = document.getElementById('burger');
const links  = document.getElementById('links');
burger.addEventListener('click', () => {
  burger.classList.toggle('active');
  const open = links.classList.toggle('open');
  burger.setAttribute('aria-expanded', open ? 'true' : 'false');
});

// Aktivni link pri kliku + zatvaranje menija na mobilnom
document.querySelectorAll('.links a').forEach(a=>{
  a.addEventListener('click', e=>{
    document.querySelectorAll('.links a').forEach(x=>x.classList.remove('active'));
    e.currentTarget.classList.add('active');
    links.classList.remove('open');
    burger.classList.remove('active');
    burger.setAttribute('aria-expanded','false');
  });
});

document.addEventListener('DOMContentLoaded', () => {

  const cards = document.querySelectorAll('a.card');
  const modals = document.querySelectorAll('.modal');
  const closeButtons = document.querySelectorAll('.close-button');

  // Funkcija za otvaranje modala
  function openModal(modalId) {
      const modal = document.getElementById(modalId);
      if (modal) {
          modal.style.display = 'block';
      }
  }

  // Funkcija za zatvaranje modala
  function closeModal(modal) {
      modal.style.display = 'none';
  }

  // Event listener samo na Photoshop i Illustrator kartice
  cards.forEach(card => {
      card.addEventListener('click', (event) => {
          event.preventDefault(); 
          const category = card.getAttribute('href'); 
          
          if (category.includes('photoshop')) {
              openModal('photoshop-gallery');
          } else if (category.includes('illustrator')) {
              openModal('illustrator-gallery');
          }
      });
  });

  // Event listener za dugmae za zatvaranje modala
  closeButtons.forEach(button => {
      button.addEventListener('click', () => {
          const modal = button.closest('.modal');
          closeModal(modal);
      });
  });

  // Zatvaranjo modala klikom izvan sadržaja
  window.addEventListener('click', (event) => {
      modals.forEach(modal => {
          if (event.target === modal) {
              closeModal(modal);
          }
      });
  });
});