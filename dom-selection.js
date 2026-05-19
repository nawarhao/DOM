// 1. Select all paragraph elements on the page
const paragraphs = document.querySelectorAll('p');

// 2. Loop through the NodeList and apply modern styling
paragraphs.forEach(p => {
  p.style.backgroundColor = 'yellow';
  p.style.padding = '5px'; // Optional: adds some breathing room
  p.style.borderRadius = '3px'; // Optional: makes it look a bit cleaner
});