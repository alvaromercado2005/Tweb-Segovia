/* menu.js – collapsible main menu on mobile; without JavaScript the full menu stays visible */

// Get the ☰ button and the menu from the page
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-menu');

if (toggle && nav) {
  // Close the menu and mark it as collapsed for screen readers
  const closeMenu = () => {
    nav.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
  };

  // Toggle .is-open and keep aria-expanded in sync so screen readers know the menu state
  toggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  // Close the menu after a link is chosen
  nav.addEventListener('click', (event) => {
    if (event.target.closest('a')) closeMenu();
  });

  // Escape closes the open menu and returns focus to the button
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && nav.classList.contains('is-open')) {
      closeMenu();
      toggle.focus();
    }
  });

  // has-js tells the CSS the script works, so the menu can be folded behind the button
  document.documentElement.classList.add('has-js');
}
