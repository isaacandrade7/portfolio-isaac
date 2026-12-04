async function fetchProfileData() {
  const response = await fetch('./profile-data.json');
  return await response.json();
}

function updateProfileInfo(profile) {
  document.getElementById('profile.name').innerText = profile.info.name;
  document.getElementById('profile.job').innerText = profile.info.job;
  document.getElementById('profile.location').innerText = profile.info.location;
  document.getElementById('profile.photo').src = profile.info.photo;
}

function updateList(id, items, render) {
  document.getElementById(id).innerHTML = items.map(render).join('');
}

(async () => {
  const profile = await fetchProfileData();
  updateProfileInfo(profile);
  updateList('profile.skills.hardSkills', profile.skills.hardSkills, s => `<li>${s}</li>`);
  updateList('profile.skills.softSkills', profile.skills.softSkills, s => `<li>${s}</li>`);
  updateList('profile.languages', profile.languages, l => `<li>${l}</li>`);
  updateList('profile.portfolio', profile.portfolio, p => `
    <li>
      <h3 class="${p.github ? 'github' : ''}">${p.name}</h3>
      <a href="${p.url}" target="_blank" rel="noopener">${p.url}</a>
    </li>`);
  updateList('profile.professionalExperience', profile.professionalExperience, e => `
    <li>
      <h3>${e.name}</h3>
      <span>${e.period}</span>
      <p>${e.description}</p>
    </li>`);
})();
