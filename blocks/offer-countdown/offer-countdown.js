// Require a calendar date, clock time and zone. Date.parse alone normalizes 31 February.
function deadline(value) {
  const iso = /^(\d{4}-\d{2}-\d{2})T(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d{1,3})?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)$/;
  const match = iso.exec(value);
  const end = Date.parse(value);
  if (!match || !Number.isFinite(end) || value.endsWith('-00:00')) return NaN;
  return new Date(match[1]).toISOString().startsWith(match[1]) ? end : NaN;
}

export default function decorate(block) {
  const [stamp, active, expired] = block.firstElementChild?.children || [];
  const value = stamp?.textContent.trim();
  const end = deadline(value);
  if (!Number.isFinite(end) || !active?.textContent.trim() || !expired?.textContent.trim()) {
    block.replaceChildren();
    block.hidden = true;
    return;
  }

  const message = document.createElement('div');
  message.setAttribute('role', 'status');
  const time = document.createElement('time');
  time.dateTime = value;
  time.textContent = new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    dateStyle: 'medium',
    timeStyle: 'medium',
  }).format(end);
  const copy = document.createElement('div');
  copy.append(message, 'Deadline · ', time, ' IST');

  const timer = document.createElement('div');
  timer.className = 'offer-clock';
  timer.setAttribute('aria-hidden', 'true');
  const digits = ['Days', 'Hours', 'Min', 'Sec'].map((label) => {
    const unit = document.createElement('span');
    const number = document.createElement('b');
    unit.append(number, label);
    timer.append(unit);
    return number;
  });
  block.hidden = false;
  block.replaceChildren(copy, timer);

  function update() {
    if (copy.parentElement !== block) return;
    const remaining = end - Date.now();
    if (remaining <= 0) {
      message.replaceChildren(expired);
      timer.remove();
      return;
    }
    if (!message.firstChild) message.append(active);
    const s = Math.ceil(remaining / 1000);
    const parts = [s / 86400, (s / 3600) % 24, (s / 60) % 60, s % 60];
    parts.forEach((part, i) => {
      digits[i].textContent = String(Math.floor(part)).padStart(2, '0');
    });
    window.setTimeout(update, remaining % 1000 || 1000);
  }
  update();
}
