

const container = document.getElementById("teams-container");
const modal = document.getElementById("modal");
const closeBtn = document.querySelector(".close-btn");
const modalLogo = document.getElementById("modal-logo");
const modalName = document.getElementById("modal-name");
const modalCountry = document.getElementById("modal-country");
const modalFounded = document.getElementById("modal-founded");
const modalChampionships = document.getElementById("modal-championships");
const modalDrivers = document.getElementById("modal-drivers");
const modalBio = document.getElementById("modal-bio");

fetch("data/teams.json")
  .then(res => res.json())
  .then(teams => {
    teams.forEach(team => {
      const card = document.createElement("div");
      card.className = "team-card";
      card.innerHTML = `
        <img src="${team.logo}" alt="${team.name} Logo">
        <h3>${team.name}</h3>
        <p>${team.englishName}</p>
        <p>${team.country}</p>
      `;

      card.addEventListener("click", () => {
        modalLogo.src = team.logo;
        modalName.textContent = `${team.name} / ${team.englishName}`;
        modalCountry.textContent = `总部：${team.country}`;
        modalFounded.textContent = `成立年份：${team.founded}`;
        modalChampionships.textContent = `冠军次数：${team.championships}`;
        modalDrivers.textContent = team.drivers ? `现役车手：${team.drivers.join("，")}` : "";
        modalBio.textContent = team.bio;
        modal.style.display = "block";
      });

      container.appendChild(card);
    });
  });

closeBtn.addEventListener("click", () => {
  modal.style.display = "none";
});

window.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
  }
});
