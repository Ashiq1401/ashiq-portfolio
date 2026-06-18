// Main JavaScript file for Premium Islamic Marriage Portfolio Website

document.addEventListener('DOMContentLoaded', () => {
  // Check if profileData is available
  if (!window.profileData) {
    console.error("Profile data not loaded. Please ensure profile.js is referenced correctly.");
    return;
  }

  const data = window.profileData;

  // Initialize page content
  initHero(data);
  initAbout(data);
  initFamily(data);
  initGallery(data);
  initContact(data);

  // Setup interactions
  setupScrollReveal();
  setupActiveNavHighlight();
  setupLightbox(data.gallery);
});

/**
 * Populate Hero Section
 */
function initHero(data) {
  // Logo Text
  const logoText = document.getElementById('logo-text');
  if (logoText) {
    // Extract first name or keep as configured
    logoText.textContent = data.name.split(' ')[1] || data.name.split(' ')[0] || "Ashiq";
  }

  // Portrait Photo
  const heroPortrait = document.getElementById('hero-portrait');
  if (heroPortrait) {
    heroPortrait.src = data.portraitUrl;
    heroPortrait.alt = `${data.name} - Portrait`;
  }

  // Name
  const heroName = document.getElementById('hero-name');
  if (heroName) heroName.textContent = data.name;

  // Title
  const heroTitle = document.getElementById('hero-title');
  if (heroTitle) heroTitle.textContent = data.title;

  // Location
  const heroLocation = document.getElementById('hero-location');
  if (heroLocation) heroLocation.textContent = data.location;

  // Philosophy
  const heroPhilosophy = document.getElementById('hero-philosophy');
  if (heroPhilosophy) heroPhilosophy.textContent = `"${data.philosophy}"`;
}

/**
 * Populate About Me Section
 */
function initAbout(data) {
  // Personal Introduction
  const aboutIntro = document.getElementById('about-intro');
  if (aboutIntro) aboutIntro.textContent = data.about.introduction;

  // Profile Details Grid
  const aboutDetailsContainer = document.getElementById('about-details-container');
  if (aboutDetailsContainer) {
    aboutDetailsContainer.innerHTML = ''; // Clear fallback content

    data.about.details.forEach(item => {
      const row = document.createElement('div');
      row.className = 'flex flex-col sm:flex-row py-4 border-b border-bordergray last:border-b-0 transition-all duration-300 hover:translate-x-1';
      
      row.innerHTML = `
        <span class="w-full sm:w-1/3 text-xs tracking-widest text-softgray uppercase font-sans font-medium mb-1 sm:mb-0">${item.label}</span>
        <span class="w-full sm:w-2/3 text-base text-charcoal font-sans font-light">${item.value}</span>
      `;
      aboutDetailsContainer.appendChild(row);
    });
  }
}

/**
 * Populate Family Section
 */
function initFamily(data) {
  // Family Values Statement
  const familyValues = document.getElementById('family-values');
  if (familyValues) familyValues.textContent = `"${data.family.valuesStatement}"`;

  // Family Members List
  const familyList = document.getElementById('family-list');
  if (familyList) {
    familyList.innerHTML = ''; // Clear fallback content

    data.family.members.forEach(member => {
      const card = document.createElement('div');
      card.className = 'bg-secondary border border-bordergray/50 rounded-2xl p-6 transition-all duration-500 hover:shadow-lg hover:-translate-y-1';
      
      card.innerHTML = `
        <h4 class="text-lg text-accent font-sans font-medium tracking-wide mb-2">${member.relation}</h4>
        <p class="text-charcoal font-sans font-light leading-relaxed">${member.details}</p>
      `;
      familyList.appendChild(card);
    });
  }
}

/**
 * Populate Gallery Section
 */
function initGallery(data) {
  const galleryGrid = document.getElementById('gallery-grid');
  if (galleryGrid) {
    galleryGrid.innerHTML = ''; // Clear fallback content

    data.gallery.forEach((photo, index) => {
      const wrapper = document.createElement('div');
      wrapper.className = 'group relative overflow-hidden rounded-2xl border border-bordergray bg-secondary aspect-[4/5] cursor-pointer reveal';
      wrapper.setAttribute('data-index', index);

      wrapper.innerHTML = `
        <img 
          src="${photo.url}" 
          alt="${photo.title}" 
          class="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          loading="lazy"
        />
        <!-- Elegant Subtle Overlay -->
        <div class="absolute inset-0 bg-gradient-to-t from-charcoal/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6">
          <span class="text-xs uppercase tracking-wider text-primary font-sans font-medium mb-1">${photo.title}</span>
          <p class="text-sm text-primary/90 font-serif italic">${photo.caption}</p>
        </div>
        <!-- Static Label for Mobile (So touch users see it) -->
        <div class="absolute bottom-3 left-3 bg-primary/90 border border-bordergray backdrop-blur-sm px-3 py-1 rounded-full pointer-events-none sm:hidden">
          <span class="text-[10px] uppercase tracking-wider text-charcoal font-sans font-medium">${photo.title}</span>
        </div>
      `;
      galleryGrid.appendChild(wrapper);
    });
  }
}

/**
 * Populate Contact Section
 */
function initContact(data) {
  // Parent Contact Number
  const parentNum = document.getElementById('parent-number');
  if (parentNum) parentNum.textContent = data.contact.parentContactNumber;

  // WhatsApp Link
  const waBtn = document.getElementById('whatsapp-btn');
  if (waBtn) waBtn.href = data.contact.whatsappLink;

  // Email
  const emailLink = document.getElementById('email-link');
  if (emailLink) {
    emailLink.href = `mailto:${data.contact.emailAddress}`;
    emailLink.textContent = data.contact.emailAddress;
  }

  // Biodata Download Button
  const downloadBtn = document.getElementById('download-btn');
  if (downloadBtn) {
    downloadBtn.href = data.contact.biodataUrl;
  }
}

/**
 * Setup Active Navbar Highlighting & Smooth Scroll Adjustments
 */
function setupActiveNavHighlight() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  const observerOptions = {
    root: null,
    rootMargin: '-30% 0px -60% 0px', // Trigger highlight when section occupies middle-top viewport
    threshold: 0
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
            link.setAttribute('aria-current', 'page');
          } else {
            link.classList.remove('active');
            link.removeAttribute('aria-current');
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach(section => observer.observe(section));

  // Add click listener for custom smooth scroll offsets if needed
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('href');
      const targetSection = document.querySelector(targetId);
      
      if (targetSection) {
        const headerOffset = 80; // height of sticky navbar
        const elementPosition = targetSection.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.scrollY - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
}

/**
 * Setup Scroll Reveal (Fade-in-up) Animations
 */
function setupScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        revealObserver.unobserve(entry.target); // Reveal only once
      }
    });
  }, {
    root: null,
    rootMargin: '0px 0px -10% 0px', // Trigger slightly before entering viewport fully
    threshold: 0.05
  });

  reveals.forEach(element => {
    revealObserver.observe(element);
  });
}

/**
 * Setup Lightbox for Gallery
 */
function setupLightbox(galleryData) {
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const closeBtn = document.getElementById('lightbox-close');
  const prevBtn = document.getElementById('lightbox-prev');
  const nextBtn = document.getElementById('lightbox-next');
  
  let currentIndex = 0;

  // Open Lightbox
  const galleryGrid = document.getElementById('gallery-grid');
  if (galleryGrid) {
    galleryGrid.addEventListener('click', (e) => {
      const item = e.target.closest('[data-index]');
      if (!item) return;

      currentIndex = parseInt(item.getAttribute('data-index'), 10);
      openAtIndex(currentIndex);
    });
  }

  function openAtIndex(index) {
    if (index < 0 || index >= galleryData.length) return;
    
    currentIndex = index;
    const photo = galleryData[index];

    lightboxImg.src = photo.url;
    lightboxImg.alt = photo.title;
    lightboxTitle.textContent = photo.title;
    lightboxCaption.textContent = photo.caption;

    // Show Lightbox with transition
    lightbox.classList.remove('invisible', 'opacity-0');
    lightbox.classList.add('flex', 'opacity-100');
    document.body.style.overflow = 'hidden'; // Disable page scrolling
    
    // Focus close button for accessibility
    closeBtn.focus();
  }

  // Close Lightbox
  function closeLightbox() {
    lightbox.classList.add('opacity-0');
    lightbox.classList.remove('opacity-100');
    setTimeout(() => {
      lightbox.classList.add('invisible');
      lightbox.classList.remove('flex');
    }, 400); // matches transition time
    document.body.style.overflow = ''; // Enable page scrolling
  }

  // Navigate Lightbox
  function showNext() {
    currentIndex = (currentIndex + 1) % galleryData.length;
    openAtIndex(currentIndex);
  }

  function showPrev() {
    currentIndex = (currentIndex - 1 + galleryData.length) % galleryData.length;
    openAtIndex(currentIndex);
  }

  // Event Listeners
  closeBtn.addEventListener('click', closeLightbox);
  nextBtn.addEventListener('click', showNext);
  prevBtn.addEventListener('click', showPrev);

  // Click on background overlay to close
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox || e.target.closest('.lightbox-backdrop')) {
      closeLightbox();
    }
  });

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (lightbox.classList.contains('invisible')) return;

    if (e.key === 'Escape') {
      closeLightbox();
    } else if (e.key === 'ArrowRight') {
      showNext();
    } else if (e.key === 'ArrowLeft') {
      showPrev();
    }
  });
}
