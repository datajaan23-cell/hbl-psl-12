const teams = [
  {
    id: 'islamabad-united',
    name: 'Islamabad United',
    city: 'Islamabad',
    logo: 'assets/teams/transparent/islamabad-united.png',
    profile: 'The capital city franchise. Squad announcements will be added when confirmed.',
    players: ['Kieron Pollard', 'M. Nabi', 'Glenn Maxwell', 'Marnus Labuschagne', 'Alex Hales'],
    directSigned: [
      'Naseem Shah',
      'Haris Rauf',
      'David Malan',
      'Shadab Khan',
      'Imad Waseem',
      'Salman Ali Agha',
      'Azam Khan',
      'Hassan Ali',
      'Faheem Ashraf',
      'Waseem Jr.'
    ]
  },
  {
    id: 'karachi-kings',
    name: 'Karachi Kings',
    city: 'Karachi',
    logo: 'assets/teams/transparent/karachi-kings.png',
    profile: 'The Karachi franchise. Squad announcements will be added when confirmed.',
    players: ['Glenn Phillips', 'Shimron Hetmyer', 'David Warner', 'Adam Zampa', 'Jonny Bairstow'],
    directSigned: [
      'Dale Steyn',
      'Finn Allen',
      'Nissanka',
      'Rutherford',
      'Jason Holder',
      'Shan Masood',
      'Usama Mir',
      'Joe Root',
      'Mir Hamza',
      'Abbas Afridi'
    ]
  },
  {
    id: 'lahore-qalandars',
    name: 'Lahore Qalandars',
    city: 'Lahore',
    logo: 'assets/teams/transparent/lahore-qalandars.png',
    profile: 'The Lahore franchise. Squad announcements will be added when confirmed.',
    players: ['M. Amir', 'Adil Rashid', 'Virat Kohli', 'Sikandar Raza', 'Jason Roy'],
    directSigned: [
      'Fakhar Zaman',
      'Zaman Khan',
      'Abdullah Shafique',
      'Ali Raza',
      'Asif Ali',
      'Husnain Talat',
      'Shaheen Shah Afridi',
      'Mutafizur Rehman',
      'Ubaid Shah',
      'M. Farooq'
    ]
  },
  {
    id: 'multan-sultans',
    name: 'Multan Sultans',
    city: 'Multan',
    logo: 'assets/teams/transparent/multan-sultans.png',
    profile: 'The Multan franchise. Squad announcements will be added when confirmed.',
    players: ['Jofra Archer', 'Steve Smith', 'Lockie Ferguson', 'Trent Boult', 'Rashid Khan'],
    directSigned: [
      'Andre Russel',
      'Sahibzada Farhan',
      'Ihsanullah',
      'Harry Brook',
      'M. Nawaz',
      'Lachlan Shaw',
      'Josh Philippe',
      'M. Shahzad',
      'Arshad Iqbal',
      'Delano Potgieter'
    ]
  },
  {
    id: 'peshawar-zalmi',
    name: 'Peshawar Zalmi',
    city: 'Peshawar',
    logo: 'assets/teams/transparent/peshawar-zalmi.png',
    profile: 'The Peshawar franchise. Squad announcements will be added when confirmed.',
    players: ['Mitchell Starc', 'Travis Head', 'Mitchell Marsh', 'David Miller', 'Moeen Ali'],
    directSigned: [
      'Babar Azam',
      'Aaron Hardie',
      'Iftikhar Ahmed',
      'Sufyan Moqeem',
      'Abdul Samad',
      'M. Haris',
      'Shahnawaz Dahani',
      'James Vinces',
      'Aamir Jamal',
      'Shoriful Islam'
    ]
  },
  {
    id: 'quetta-gladiators',
    name: 'Quetta Gladiators',
    city: 'Quetta',
    logo: 'assets/teams/transparent/quetta-gladiators.png',
    profile: 'The Quetta franchise. Squad announcements will be added when confirmed.',
    players: ['Pat Cummins', 'Josh Hazlewood', 'Ben Stokes', 'Emilio Gay', 'Colin Munro'],
    directSigned: [
      'Abrar Ahmed',
      'Usman Tariq',
      'Sarfaraz Ahmed',
      'Saud Shakeel',
      'Nafay',
      'Chapman',
      'Rilee Rossouw',
      'Sean Abbott',
      'Danish',
      'Hasan Nawaz'
    ]
  },
  {
    id: 'hyderabad-kingsmen',
    name: 'Hyderabad Kingsmen',
    city: 'Hyderabad',
    logo: 'assets/teams/transparent/hyderabad-kingsmen.png',
    profile: 'The Hyderabad franchise. Squad announcements will be added when confirmed.',
    players: ['Kusal Mendis', 'Rahmanullah Gurbaz', 'Martin Guptill', 'Kamindu Mendis', 'Kane Williamson'],
    directSigned: [
      'Saim Ayub',
      'Maaz Sadaqat',
      'AB de Villiers',
      'Hunain Shah',
      'Arafat Minhas',
      'Kusal Perera',
      'Irfan Khan Niazi',
      'M. Ali',
      'Sharjeel Khan',
      'Matthew Wade'
    ]
  },
  {
    id: 'rawalpindi-pindiz',
    name: 'Rawalpindi Pindiz',
    city: 'Rawalpindi',
    logo: 'assets/teams/transparent/pindiz.png',
    profile: 'The Rawalpindi franchise. Squad announcements will be added when confirmed.',
    players: [
      'Matt Henry',
      'Tabraiz Shamsi',
      'Marco Jansen',
      'Liam Livingstone',
      'Nahid Rana'
    ],
    directSigned: [
      'M. Rizwan',
      'Sam Billings',
      'Jake Fraser-McGurk',
      'Yasir Khan',
      'Kamran Ghulam',
      'Shazaib Khan',
      'Fawad Ali',
      'Asif Afridi',
      'Dian Forrester',
      'Laurie Evans'
    ]
  }
];

const teamById = new Map(teams.map(team => [team.id, team]));
const teamGrid = document.getElementById('team-grid');
const squadGrid = document.getElementById('squad-grid');
const pointsBody = document.getElementById('points-body');
const dialog = document.getElementById('team-dialog');
const teamFilter = document.getElementById('team-filter');

teamGrid.innerHTML = teams.map(team => `
  <article class="team-card">
    <button class="team-card-profile" type="button" data-team="${team.id}" aria-label="View ${team.name} profile">
      <img src="${team.logo}" alt="" />
      <span>${team.name}</span>
      <small>${team.city}</small>
    </button>
    <h3 class="team-card-squad-title">Squad · ${(team.players.length + (team.directSigned?.length || 0))}</h3>
    <ul class="team-card-player-list">${[...team.players, ...(team.directSigned || [])].map(player => `<li>${player}</li>`).join('')}</ul>
  </article>
`).join('');

squadGrid.innerHTML = teams.map(team => `
  <article class="squad-card">
    <img class="squad-logo" src="${team.logo}" alt="${team.name} logo" />
    <strong>${team.name}</strong>
    <h3>Squad</h3>
    ${team.players
      ? `<ul class="squad-player-list">${team.players.map(player => `<li>${player}</li>`).join('')}</ul>`
      : '<span>To be announced</span>'}
  </article>
`).join('');

pointsBody.innerHTML = teams.map((team, index) => `
  <tr>
    <td>${index + 1}</td>
    <td><div class="table-team"><img src="${team.logo}" alt="" /><strong>${team.name}</strong></div></td>
    <td>0</td><td>0</td><td>0</td><td>0</td><td class="points">0</td><td>—</td>
  </tr>
`).join('');

teamFilter.insertAdjacentHTML('beforeend', teams.map(team =>
  `<option value="${team.id}">${team.name}</option>`
).join(''));

teamGrid.addEventListener('click', event => {
  const card = event.target.closest('[data-team]');
  if (!card) return;
  const team = teamById.get(card.dataset.team);
  if (!team) return;

  document.getElementById('dialog-logo').src = team.logo;
  document.getElementById('dialog-logo').alt = `${team.name} logo`;
  document.getElementById('dialog-city').textContent = `Franchise · ${team.city}`;
  document.getElementById('dialog-name').textContent = team.name;
  document.getElementById('dialog-description').textContent = team.profile;
  dialog.showModal();
});

document.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target === dialog) dialog.close();
});

const menuButton = document.querySelector('.menu-toggle');
const siteMenu = document.getElementById('site-menu');
menuButton.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') !== 'true';
  menuButton.setAttribute('aria-expanded', String(open));
  siteMenu.hidden = !open;
});

siteMenu.addEventListener('click', event => {
  if (event.target.closest('a')) {
    siteMenu.hidden = true;
    menuButton.setAttribute('aria-expanded', 'false');
  }
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !siteMenu.hidden) {
    siteMenu.hidden = true;
    menuButton.setAttribute('aria-expanded', 'false');
  }
});

const ticketInput = document.getElementById('ticket-image-input');
const ticketImage = document.getElementById('ticket-image');
const ticketFrame = document.getElementById('ticket-image-frame');
const ticketEmpty = document.getElementById('ticket-empty');
const ticketRemoveButton = document.getElementById('remove-ticket-image');
const ticketFileName = document.getElementById('ticket-file-name');
const ticketMessage = document.getElementById('ticket-message');
const ticketStoreName = 'ticket-images';
let ticketImageUrl = null;

function openTicketDatabase() {
  return new Promise((resolve, reject) => {
    if (!('indexedDB' in window)) {
      reject(new Error('This browser does not support saved ticket images.'));
      return;
    }

    const request = window.indexedDB.open('psl12-ticket-gallery', 1);
    request.onupgradeneeded = () => {
      if (!request.result.objectStoreNames.contains(ticketStoreName)) {
        request.result.createObjectStore(ticketStoreName);
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error('Could not open ticket image storage.'));
    request.onblocked = () => reject(new Error('Ticket image storage is busy. Close other site tabs and try again.'));
  });
}

async function getSavedTicket() {
  const database = await openTicketDatabase();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction(ticketStoreName, 'readonly');
    const request = transaction.objectStore(ticketStoreName).get('ticket');
    request.onsuccess = () => {
      database.close();
      resolve(request.result || null);
    };
    request.onerror = () => {
      database.close();
      reject(request.error || new Error('Could not read the saved ticket image.'));
    };
    transaction.onabort = () => {
      database.close();
      reject(transaction.error || new Error('Could not read the saved ticket image.'));
    };
  });
}

async function saveTicket(record) {
  const database = await openTicketDatabase();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction(ticketStoreName, 'readwrite');
    transaction.objectStore(ticketStoreName).put(record, 'ticket');
    transaction.oncomplete = () => {
      database.close();
      resolve();
    };
    transaction.onerror = () => {
      database.close();
      reject(transaction.error || new Error('Could not save the ticket image.'));
    };
    transaction.onabort = () => {
      database.close();
      reject(transaction.error || new Error('Could not save the ticket image.'));
    };
  });
}

async function deleteSavedTicket() {
  const database = await openTicketDatabase();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction(ticketStoreName, 'readwrite');
    transaction.objectStore(ticketStoreName).delete('ticket');
    transaction.oncomplete = () => {
      database.close();
      resolve();
    };
    transaction.onerror = () => {
      database.close();
      reject(transaction.error || new Error('Could not remove the saved ticket image.'));
    };
    transaction.onabort = () => {
      database.close();
      reject(transaction.error || new Error('Could not remove the saved ticket image.'));
    };
  });
}

function setTicketMessage(message, state = '') {
  ticketMessage.textContent = message;
  ticketMessage.dataset.state = state;
}

function displayTicket(record) {
  if (ticketImageUrl) URL.revokeObjectURL(ticketImageUrl);
  ticketImageUrl = URL.createObjectURL(record.blob);
  ticketImage.src = ticketImageUrl;
  ticketFrame.hidden = false;
  ticketEmpty.hidden = true;
  ticketRemoveButton.hidden = false;
  ticketFileName.textContent = record.name;
}

ticketInput.addEventListener('change', async () => {
  const file = ticketInput.files[0];
  if (!file) return;

  const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
  if (!allowedTypes.includes(file.type)) {
    ticketInput.value = '';
    setTicketMessage('Choose a JPG, PNG, or WebP image.', 'error');
    return;
  }
  if (file.size > 8 * 1024 * 1024) {
    ticketInput.value = '';
    setTicketMessage('That image is larger than 8 MB. Choose a smaller image.', 'error');
    return;
  }

  let decodedImage;
  try {
    decodedImage = await createImageBitmap(file);
  } catch {
    ticketInput.value = '';
    setTicketMessage('The selected file is not a readable image. Choose a JPG, PNG, or WebP image.', 'error');
    return;
  }
  const tooLarge = decodedImage.width * decodedImage.height > 20000000;
  decodedImage.close();
  if (tooLarge) {
    ticketInput.value = '';
    setTicketMessage('That image has too many pixels to display safely. Choose a smaller image.', 'error');
    return;
  }

  try {
    const record = { blob: file, name: file.name, savedAt: Date.now() };
    await saveTicket(record);
    displayTicket(record);
    setTicketMessage('Ticket image saved in this browser on this device.', 'success');
  } catch (error) {
    setTicketMessage(`Could not save the ticket image: ${error.message}`, 'error');
  } finally {
    ticketInput.value = '';
  }
});

ticketRemoveButton.addEventListener('click', async () => {
  ticketRemoveButton.disabled = true;
  try {
    await deleteSavedTicket();
    if (ticketImageUrl) URL.revokeObjectURL(ticketImageUrl);
    ticketImageUrl = null;
    ticketImage.removeAttribute('src');
    ticketFrame.hidden = true;
    ticketEmpty.hidden = false;
    ticketRemoveButton.hidden = true;
    ticketFileName.textContent = '';
    setTicketMessage('Ticket image removed from this browser.', 'success');
  } catch (error) {
    setTicketMessage(`Could not remove the ticket image: ${error.message}`, 'error');
  } finally {
    ticketRemoveButton.disabled = false;
  }
});

getSavedTicket().then(record => {
  if (record) {
    displayTicket(record);
    setTicketMessage('Ticket image saved in this browser on this device.', 'success');
  }
}).catch(error => {
  setTicketMessage(`Ticket image storage is unavailable: ${error.message}`, 'error');
});

const eventDates = {
  first: new Date('2027-01-01T00:00:00+05:00'),
  playoffs: new Date('2027-02-12T00:00:00+05:00'),
  final: new Date('2027-02-15T00:00:00+05:00')
};
const timeUnits = [
  ['days', 86400000],
  ['hours', 3600000],
  ['mins', 60000],
  ['secs', 1000]
];

function getTimeParts(target) {
  let remaining = Math.max(0, target.getTime() - Date.now());
  return timeUnits.map(([, duration]) => {
    const value = Math.floor(remaining / duration);
    remaining %= duration;
    return value;
  });
}

function renderCountdowns() {
  document.querySelectorAll('[data-countdown]').forEach(timer => {
    const target = eventDates[timer.dataset.countdown];
    const remaining = target.getTime() - Date.now();
    if (remaining <= 0) {
      timer.innerHTML = '<div class="timer-status">Event has started</div>';
      return;
    }
    const parts = getTimeParts(target);
    timer.innerHTML = timeUnits.map(([label], index) => `
      <div class="timer-unit"><strong>${String(parts[index]).padStart(2, '0')}</strong><span>${label}</span></div>
    `).join('');
  });

  const first = getTimeParts(eventDates.first);
  const heroCountdown = document.querySelector('[data-countdown-title="first"]');
  heroCountdown.textContent = eventDates.first.getTime() <= Date.now()
    ? 'Match started'
    : `${first[0]}d ${first[1]}h ${first[2]}m`;
}

renderCountdowns();
window.setInterval(renderCountdowns, 1000);

function makeLeagueFixtures() {
  const openingMatches = [
    ['lahore-qalandars', 'hyderabad-kingsmen'],
    ['karachi-kings', 'quetta-gladiators'],
    ['rawalpindi-pindiz', 'peshawar-zalmi'],
    ['islamabad-united', 'multan-sultans'],
    ['quetta-gladiators', 'hyderabad-kingsmen'],
    ['lahore-qalandars', 'karachi-kings']
  ];
  const rotation = teams.map(team => team.id);
  const roundRobin = [];

  for (let round = 0; round < 7; round += 1) {
    for (let pair = 0; pair < 4; pair += 1) {
      roundRobin.push([rotation[pair], rotation[7 - pair]]);
    }
    rotation.splice(1, 0, rotation.pop());
  }

  const pairings = [...openingMatches];
  for (const pair of roundRobin) {
    if (pairings.length === 42) break;
    pairings.push(pair);
  }
  for (let index = 0; pairings.length < 42; index += 1) {
    const [home, away] = roundRobin[index % roundRobin.length];
    pairings.push(index % 2 === 0 ? [away, home] : [home, away]);
  }

  const venue = 'SHAFI INTERNATIONAL CRICKET STADIUM';

  return pairings.map(([home, away], index) => {
    const date = new Date(Date.UTC(2027, 0, 1 + index));
    return {
      number: index + 1,
      dateKey: date.toISOString().slice(0, 10),
      date,
      home,
      away,
      venue
    };
  });
}

const leagueFixtures = makeLeagueFixtures();
const playoffMatches = [
  { number: 43, date: 'Fri, 12 Feb', title: 'Qualifier', teams: '1st in table vs 2nd in table', venue: 'SHAFI INTERNATIONAL CRICKET STADIUM' },
  { number: 44, date: 'Sat, 13 Feb', title: 'Eliminator 1', teams: '3rd in table vs 4th in table', venue: 'SHAFI INTERNATIONAL CRICKET STADIUM' },
  { number: 45, date: 'Sun, 14 Feb', title: 'Eliminator 2', teams: 'Loser of Qualifier vs Winner of Eliminator 1', venue: 'SHAFI INTERNATIONAL CRICKET STADIUM' },
  { number: 46, date: 'Mon, 15 Feb', title: 'Final', teams: 'Winner of Qualifier vs Winner of Eliminator 2', venue: 'SHAFI INTERNATIONAL CRICKET STADIUM' }
];

function formatDay(date) {
  return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' });
}

function formatWeekday(date) {
  return date.toLocaleDateString('en-GB', { weekday: 'long', timeZone: 'UTC' });
}

function renderFixture(fixture) {
  const home = teamById.get(fixture.home);
  const away = teamById.get(fixture.away);
  return `
    <article class="fixture ${fixture.number === 1 ? 'is-next' : ''}">
      <div>
        <div class="fixture-teams">
          <div class="fixture-team"><img src="${home.logo}" alt="" /><span>${home.name}</span></div>
          <div class="fixture-team"><img src="${away.logo}" alt="" /><span>${away.name}</span></div>
        </div>
        <p class="fixture-meta">Match ${fixture.number} · ${fixture.venue}</p>
      </div>
    </article>
  `;
}

function renderSchedule() {
  const stage = document.querySelector('.filter-button.active').dataset.stage;
  const selectedTeam = teamFilter.value;
  const showLeague = stage !== 'playoffs';
  const showPlayoffs = stage !== 'league' && selectedTeam === 'all';
  const matchingFixtures = showLeague
    ? leagueFixtures.filter(fixture => selectedTeam === 'all' || fixture.home === selectedTeam || fixture.away === selectedTeam)
    : [];
  const groups = new Map();

  matchingFixtures.forEach(fixture => {
    if (!groups.has(fixture.dateKey)) groups.set(fixture.dateKey, []);
    groups.get(fixture.dateKey).push(fixture);
  });

  const scheduleList = document.getElementById('schedule-list');
  const groupMarkup = [...groups.values()].map(dayFixtures => {
    const day = dayFixtures[0].date;
    return `
      <section class="schedule-day">
        <h3>${formatDay(day)} <span>${formatWeekday(day)}</span></h3>
        ${dayFixtures.map(renderFixture).join('')}
      </section>
    `;
  }).join('');

  scheduleList.innerHTML = groupMarkup || (showLeague
    ? '<p class="empty-state">No league matches for this team in the sample schedule.</p>'
    : '');

  const playoffBracket = document.getElementById('playoff-bracket');
  playoffBracket.hidden = !showPlayoffs;
  document.getElementById('schedule-count').textContent =
    `${matchingFixtures.length + (showPlayoffs ? playoffMatches.length : 0)} matches shown`;
}

document.querySelectorAll('.filter-button').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.filter-button').forEach(filter => {
      const active = filter === button;
      filter.classList.toggle('active', active);
      filter.setAttribute('aria-pressed', String(active));
    });
    renderSchedule();
  });
});
teamFilter.addEventListener('change', renderSchedule);
renderSchedule();
