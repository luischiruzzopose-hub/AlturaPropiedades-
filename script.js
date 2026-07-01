const header = document.getElementById('header');
const nav = document.getElementById('nav');
const menuBtn = document.getElementById('menuBtn');

window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 50);
});

menuBtn.addEventListener('click', () => nav.classList.toggle('active'));
document.querySelectorAll('.nav a').forEach(a => a.addEventListener('click', () => nav.classList.remove('active')));

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.16 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

let counted = false;
const statObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !counted) {
      counted = true;
      document.querySelectorAll('[data-count]').forEach(counter => {
        const target = Number(counter.dataset.count);
        let current = 0;
        const step = Math.max(1, Math.ceil(target / 70));
        const tick = () => {
          current += step;
          if (current >= target) current = target;
          counter.textContent = target === 98 ? `${current}%` : `+${current}`;
          if (current < target) requestAnimationFrame(tick);
        };
        tick();
      });
    }
  });
});
document.querySelectorAll('.stats').forEach(el => statObserver.observe(el));

const properties = {
  apto1: {
    type: 'Comprar · Apartamento',
    title: 'Penthouse con terraza panorámica',
    location: 'Pocitos · Montevideo',
    price: 'USD 420.000',
    details: ['3 dormitorios', '2 baños', '145 m²', 'Terraza', 'Garaje'],
    desc: 'Apartamento luminoso de estilo moderno, con una terraza amplia, cocina integrada y ambientes diseñados para disfrutar una vida urbana con máxima comodidad.',
    imgs: ['apto1-02.webp','apto1-01.webp','apto1-03.webp','apto1-04.webp','apto1-05.webp','apto1-06.webp','apto1-07.webp']
  },
  apto2: {
    type: 'Alquilar · Apartamento',
    title: 'Apartamento con vista al mar',
    location: 'Punta del Este',
    price: 'USD 1.850 / mes',
    details: ['2 dormitorios', '2 baños', '95 m²', 'Vista al mar', 'Amueblado'],
    desc: 'Apartamento cálido y funcional con terraza, vista abierta, living comedor cómodo y espacios ideales para una estadía elegante cerca de la costa.',
    imgs: ['apto2-01.webp','apto2-02.webp','apto2-03.webp','apto2-04.webp','apto2-05.webp','apto2-06.webp','apto2-07.webp']
  },
  casa1: {
    type: 'Alquilar · Casa',
    title: 'Casa mediterránea con jardín',
    location: 'Carrasco · Montevideo',
    price: 'USD 3.600 / mes',
    details: ['4 dormitorios', '3 baños', '280 m²', 'Piscina', 'Jardín'],
    desc: 'Residencia con carácter clásico, amplios espacios exteriores, piscina y ambientes sociales perfectos para vivir con privacidad y confort.',
    imgs: ['casa1-01.webp','casa1-02.webp','casa1-03.webp','casa1-04.webp','casa1-05.webp','casa1-06.webp','casa1-07.webp']
  },
  casa2: {
    type: 'Comprar · Casa',
    title: 'Villa de diseño con piscina',
    location: 'Barra de Carrasco · Montevideo',
    price: 'USD 890.000',
    details: ['5 dormitorios', '4 baños', '360 m²', 'Piscina', 'Diseño moderno'],
    desc: 'Propiedad de arquitectura contemporánea, grandes ventanales, cocina premium, piscina y una estética minimalista ideal para una vida de alto nivel.',
    imgs: ['casa2-01.webp','casa2-02.webp','casa2-03.webp','casa2-04.webp','casa2-05.webp','casa2-06.webp','casa2-07.webp']
  }
};

const modal = document.getElementById('propertyModal');
const modalGallery = document.getElementById('modalGallery');
const modalType = document.getElementById('modalType');
const modalTitle = document.getElementById('modalTitle');
const modalLocation = document.getElementById('modalLocation');
const modalDetails = document.getElementById('modalDetails');
const modalPrice = document.getElementById('modalPrice');
const modalDesc = document.getElementById('modalDesc');
const modalClose = document.getElementById('modalClose');
const modalBackdrop = document.getElementById('modalBackdrop');

function openProperty(key) {
  const p = properties[key];
  if (!p) return;
  modalType.textContent = p.type;
  modalTitle.textContent = p.title;
  modalLocation.textContent = p.location;
  modalPrice.textContent = p.price;
  modalDesc.textContent = p.desc;
  modalDetails.innerHTML = p.details.map(d => `<span>${d}</span>`).join('');
  modalGallery.innerHTML = p.imgs.map(img => `<img src="assets/${img}" alt="${p.title}">`).join('');
  modal.classList.add('active');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}
function closeModal() {
  modal.classList.remove('active');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

document.querySelectorAll('.property-card').forEach(card => {
  card.addEventListener('click', () => openProperty(card.dataset.property));
});
modalClose.addEventListener('click', closeModal);
modalBackdrop.addEventListener('click', closeModal);
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

document.getElementById('contactForm').addEventListener('submit', (e) => {
  e.preventDefault();
  alert('Consulta enviada. En una web real este formulario llegaría al correo de la inmobiliaria.');
});
