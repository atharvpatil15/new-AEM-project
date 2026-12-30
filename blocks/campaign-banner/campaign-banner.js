export default function decorate(block) {
  const row = block.firstElementChild;
  if (!row) return;

  const image = row.querySelector('img');
  const media = image?.closest('picture') || image;
  const copy = document.createElement('div');
  copy.className = 'campaign-copy';
  media?.remove();

  [...row.children].forEach((cell) => {
    if (cell.textContent.trim()) copy.append(...cell.childNodes);
  });
  const title = copy.querySelector('h1, h2');
  if (title?.previousElementSibling?.matches('p')) {
    title.previousElementSibling.classList.add('campaign-kicker');
  }
  copy.querySelector('p:last-child a[href]')?.classList.add('campaign-link');
  block.replaceChildren(copy);
  if (!image || (image.complete && !image.naturalWidth)) return;
  image.loading = 'eager';
  image.fetchPriority = 'high';
  image.addEventListener('error', () => media.remove(), { once: true });
  media.classList.add('campaign-image');
  block.append(media);
}
