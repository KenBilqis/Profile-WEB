document.addEventListener('DOMContentLoaded', function () {
  const darkModeToggle = document.getElementById('darkModeToggle');

  const savedTheme = localStorage.getItem('theme');

  if (savedTheme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
  } else {
    document.documentElement.setAttribute('data-theme', 'light');
  }

  darkModeToggle.addEventListener('click', function () {
    const currentTheme = document.documentElement.getAttribute('data-theme');

    if (currentTheme === 'light') {
      document.documentElement.setAttribute('data-theme', 'dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.setAttribute('data-theme', 'light');
      localStorage.setItem('theme', 'light');
    }
  });

  const progressBars = document.querySelectorAll('.progress');

  const animateProgress = () => {
    progressBars.forEach((bar) => {
      const rect = bar.getBoundingClientRect();
      if (rect.top <= window.innerHeight && rect.bottom >= 0) {
        bar.style.animation = 'progress-load 1.5s ease-out forwards';
      }
    });
  };

  animateProgress();

  window.addEventListener('scroll', animateProgress);

  const profileImage = document.querySelector('.profile-image');
  if (profileImage) {
    profileImage.addEventListener('mouseenter', () => {
      document.querySelectorAll('.sparkle').forEach((sparkle) => {
        sparkle.style.animation = 'sparkle 0.5s forwards';
      });
    });
  }
});
