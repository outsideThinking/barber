export const scrollToSection = (target) => {
  const section = document.getElementById(target);
  if (section) section.scrollIntoView({ behavior: 'smooth', block: 'start' });
};
