const toggle = document.getElementById("menu-toggle");
const sidebar = document.getElementById("sidebar");

toggle.addEventListener("click", () => {
  sidebar.classList.toggle("active");
});
 

  // sidebar toggle 
const toggle2 = document.getElementById("menu-toggle2");
const sidebar2 = document.getElementById("sidebar");

toggle2.addEventListener("click", () => {
  sidebar2.classList.toggle("active");
});
 

fetch('skills.json')
  .then(response => response.json())
  .then(skills => {
    const container = document.getElementById('skills-container');
    skills.forEach(skill => {
      const card = document.createElement('div');
      card.className = 'skill-card';

      card.innerHTML = `
        <img src="${skill.image}" alt="${skill.name}">
        <h3>${skill.name}</h3>
        <div class="level">${skill.level}</div>
      `;

      container.appendChild(card);
    });
  })
  .catch(error => console.error('Error loading skills:', error));