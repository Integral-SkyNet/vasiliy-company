// Configuring Tailwind
tailwind.config = {
  theme: {
    extend: {
      colors: {
        neon: {
          blue: '#3b82f6',
          orange: '#f97316'
        },
        graphite: '#050816'
      },
      boxShadow: {
        'neon-blue': '0 0 25px rgba(59,130,246,0.6)',
        'neon-orange': '0 0 25px rgba(249,115,22,0.6)'
      },
      backgroundImage: {
        'hero-car': "url('https://images.pexels.com/photos/1545743/pexels-photo-1545743.jpeg?auto=compress&cs=tinysrgb&w=1600')"
      }
    }
  }
};

// Handling form submissions and smooth scrolling
document.querySelectorAll('button').forEach(button => {
  button.onclick = (event) => {
    if (event.currentTarget.getAttribute('onclick') !== null) {
      document.getElementById(event.currentTarget.getAttribute('onclick').split('(')[1].split(')')[0])
        .scrollIntoView({behavior: 'smooth'});
    }
  }
});

// Display the current year in the footer
document.getElementById('year').textContent = new Date().getFullYear();