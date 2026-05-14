document.addEventListener('DOMContentLoaded', () => {
  // Mobile Menu Toggle
  const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
  const navLinks = document.querySelector('.nav-links');
  
  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => {
      navLinks.classList.toggle('active');
      const icon = mobileMenuBtn.querySelector('i');
      if (navLinks.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
      } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
      }
    });
  }

  // Sticky Header
  const header = document.querySelector('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // Animation on Scroll
  const animateElements = document.querySelectorAll('.fade-in-up');
  
  const checkScroll = () => {
    const triggerBottom = window.innerHeight / 5 * 4;
    
    animateElements.forEach(element => {
      const elementTop = element.getBoundingClientRect().top;
      
      if(elementTop < triggerBottom) {
        element.classList.add('visible');
      }
    });
  };
  
  window.addEventListener('scroll', checkScroll);
  checkScroll(); // Check on load

  // Counter Animation
  const counters = document.querySelectorAll('.stat-number');
  const speed = 200; // The lower the slower
  
  const animateCounters = () => {
    counters.forEach(counter => {
      const updateCount = () => {
        const target = +counter.getAttribute('data-target');
        const count = +counter.innerText;
        const inc = target / speed;
        
        if (count < target) {
          counter.innerText = Math.ceil(count + inc);
          setTimeout(updateCount, 20);
        } else {
          counter.innerText = target + (counter.getAttribute('data-plus') ? '+' : '');
        }
      };
      
      const elementTop = counter.getBoundingClientRect().top;
      const triggerBottom = window.innerHeight / 5 * 4;
      
      if(elementTop < triggerBottom && counter.innerText == '0') {
        updateCount();
      }
    });
  };
  
  window.addEventListener('scroll', animateCounters);

  // Floating Back Button Logic
  const path = window.location.pathname;
  const isHomePage = path.endsWith('index.html') || path === '/' || path.endsWith('/MISSIONS FOUNDATION/') || path.endsWith('/MISSIONS%20FOUNDATION/');
  
  if (!isHomePage) {
    const backBtn = document.createElement('button');
    backBtn.innerHTML = '<i class="fa-solid fa-arrow-left"></i> Back';
    backBtn.className = 'floating-back-btn';
    backBtn.onclick = () => {
      // If history exists, go back, else go to home
      if (document.referrer === "" || document.referrer.indexOf(window.location.host) === -1) {
        window.location.href = 'index.html';
      } else {
        window.history.back();
      }
    };
    document.body.appendChild(backBtn);
  }
});
