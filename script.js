const button = document.getElementById('toggleTheme');
const container = document.querySelector('.container');
const moon = container.querySelector('.moon');
const mountain = container.querySelector('.mountain');
const clouds = container.querySelectorAll('.cloud');
const stars = container.querySelector('.stars');
const trains = container.querySelectorAll('.train-car');
const windows = container.querySelectorAll('.w-left, .w-right, .head-car-window, .end-car-window');

button.addEventListener('click', () => {
  const isNight = container.classList.contains('night');
  
  container.classList.toggle('night', !isNight);
  container.classList.toggle('day', isNight);
  
  moon.classList.toggle('night', !isNight);
  moon.classList.toggle('day', isNight);
  
  mountain.classList.toggle('night', !isNight);
  mountain.classList.toggle('day', isNight);
  
  clouds.forEach(c => {
    c.classList.toggle('night', !isNight);
    c.classList.toggle('day', isNight);
  });
  
  stars.classList.toggle('night', !isNight);
  stars.classList.toggle('day', isNight);
  
  trains.forEach(t => t.classList.toggle('night', !isNight));
  trains.forEach(t => t.classList.toggle('day', isNight));
  
  windows.forEach(w => w.classList.toggle('night', !isNight));
  windows.forEach(w => w.classList.toggle('day', isNight));
});
