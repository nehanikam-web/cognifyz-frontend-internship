// Task 4: change the page background colour when the button is clicked
const colors = ['#fff7fb', '#ffe0ee', '#d9f6f8', '#fff2cc', '#e8dcf5', '#ffe3d8'];
let index = 0;
const button = document.getElementById('colorBtn');

button.addEventListener('click', function () {
  index = (index + 1) % colors.length;          // go to the next colour, then loop
  document.body.style.backgroundColor = colors[index];
  button.textContent = 'Colour ' + (index + 1) + ' of ' + colors.length + ' (click again)';
});
