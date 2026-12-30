export default function decorate(block) {
  const list = document.createElement('ul');
  [...block.children].forEach((row) => {
    if (!row.textContent.trim()) return;
    const item = document.createElement('li');
    const image = row.querySelector('picture') || row.querySelector('img');
    if (image) item.append(image.closest('a') || image);
    [...row.children].forEach((cell, index) => {
      if (!cell.textContent.trim()) return;
      if (index === 2) cell.classList.add('product-price');
      item.append(cell);
    });
    list.append(item);
  });
  block.replaceChildren(list);
}
