const query = document.querySelector('#query');
const domain = document.querySelector('#domain');
const clear = document.querySelector('#clear');
const status = document.querySelector('#status');
const results = document.querySelector('#results');
const notice = document.querySelector('#notice');
const noticeTitle = document.querySelector('#notice-title');
const noticeCopy = document.querySelector('#notice-copy');
const retry = document.querySelector('#retry');
const template = document.querySelector('#card-template');
const fields = ['title', 'employer', 'domain', 'mode', 'location', 'duration', 'description'];
let internships = [];

function showNotice(title, copy, canRetry = false) {
  noticeTitle.textContent = title;
  noticeCopy.textContent = copy;
  retry.hidden = !canRetry;
  notice.hidden = false;
}

function render() {
  const terms = query.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const matches = internships.filter((role) => {
    const searchable = fields.map((field) => role[field]).join(' ').toLowerCase();
    return (!domain.value || role.domain === domain.value)
      && terms.every((term) => searchable.includes(term));
  });

  const cards = document.createDocumentFragment();
  for (const role of matches) {
    const card = template.content.cloneNode(true);
    for (const field of card.querySelectorAll('[data-field]')) {
      field.textContent = role[field.dataset.field];
    }
    cards.append(card);
  }
  results.replaceChildren(cards);
  status.textContent = matches.length === 1 ? '1 internship' : `${matches.length} internships`;
  notice.hidden = true;
  if (!matches.length) {
    if (internships.length) {
      showNotice('No matching internships', 'Try a different keyword or clear your filters.');
    } else {
      showNotice('No internships available', 'Check back for new listings.');
    }
  }
}

async function loadInternships() {
  const returnFocus = document.activeElement === retry;
  query.disabled = domain.disabled = clear.disabled = true;
  retry.disabled = true;
  if (!returnFocus) notice.hidden = true;
  status.textContent = 'Loading internships…';

  try {
    const response = await fetch('internships.json');
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    if (!Array.isArray(data) || !data.every((role) =>
      role && fields.every((field) => typeof role[field] === 'string' && role[field].trim())
    )) throw new Error('Invalid internship records');

    internships = data;
    const domains = [...new Set(data.map((role) => role.domain))].sort();
    domain.replaceChildren(new Option('All domains', ''), ...domains.map((name) => new Option(name, name)));
    query.disabled = domain.disabled = clear.disabled = false;
    render();
    if (returnFocus) query.focus();
  } catch {
    results.replaceChildren();
    status.textContent = 'Internships could not be loaded.';
    showNotice('Listings are unavailable', 'Try loading the internships again.', true);
    retry.disabled = false;
    if (returnFocus) retry.focus();
  }
}

query.addEventListener('input', render);
domain.addEventListener('change', render);
clear.addEventListener('click', () => {
  query.value = '';
  domain.value = '';
  render();
  query.focus();
});
retry.addEventListener('click', loadInternships);
loadInternships();
