
    var typed = new Typed(".auto-type",{
      strings : ["Deshan Satheesha", "UI/UX Designer", "Front - End Developer" , "Back - End Developer" , "Full - Stack Developer"],
      typeSpeed : 100,
      backSpeed : 50,
      loop : true,
      showCursor: false
    })

    // Mobile menu toggle
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (hamburger && navMenu) {
      hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
      });

      // Close menu when clicking on a link
      navLinks.forEach(link => {
        link.addEventListener('click', function() {
          hamburger.classList.remove('active');
          navMenu.classList.remove('active');
        });
      });

      // Close menu when clicking outside
      document.addEventListener('click', function(e) {
        if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
          hamburger.classList.remove('active');
          navMenu.classList.remove('active');
        }
      });
    }

    // TECHNOLOGIES
        function showCategory(category) {
            const tabs = document.querySelectorAll('.tab-btn');
            tabs.forEach(tab => tab.classList.remove('active'));
            event.target.classList.add('active');

            const sections = document.querySelectorAll('.category-section');
            sections.forEach(section => section.classList.remove('active'));

            document.getElementById(category).classList.add('active');

            const cards = document.querySelectorAll(`#${category} .tech-card`);
            cards.forEach(card => {
                card.style.animation = 'none';
                setTimeout(() => {
                    card.style.animation = '';
                }, 10);
            });
        }

        