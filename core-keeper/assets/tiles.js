// Tile diagram: <pre class="tiles" data-caption="…">rows of single characters</pre>
// Each character is one tile; LEGEND maps it to a colour and a label. Unknown characters render as floor.
const LEGEND = {
  '.': ['#ffffff', 'Floor'],
  '#': ['#8a8178', 'Wall'],
  'C': ['#d9a441', 'Chest'],
  'W': ['#7aa0c4', 'Crafting station'],
  'F': ['#c4683d', 'Furnace / smelter'],
  'K': ['#9bc47a', 'Cooking pot'],
  'S': ['#e6dcc8', 'Sign'],
  'P': ['#3b3b3b', 'You stand here'],
  'O': ['#f3eedf', 'Out of crafting range'],
};
document.querySelectorAll('pre.tiles').forEach(pre => {
  const rows = pre.textContent.trim().split('\n').map(r => r.trim());
  const fig = document.createElement('figure'); fig.className = 'tiles';
  const grid = document.createElement('div'); grid.className = 'tilegrid';
  grid.style.gridTemplateColumns = `repeat(${Math.max(...rows.map(r => r.length))}, 24px)`;
  const used = new Set();
  rows.forEach(r => [...r].forEach(ch => {
    const [bg, label] = LEGEND[ch] || LEGEND['.'];
    const s = document.createElement('span'); s.style.background = bg; s.title = label;
    if (ch === 'P') s.style.color = '#fff';
    if (!'.O'.includes(ch)) s.textContent = ch;
    used.add(LEGEND[ch] ? ch : '.'); grid.appendChild(s);
  }));
  const legend = document.createElement('div'); legend.className = 'legend';
  legend.innerHTML = [...used].map(ch => `<span><i style="background:${LEGEND[ch][0]}"></i>${ch === '.' ? '' : ch + ' '}${LEGEND[ch][1]}</span>`).join('');
  fig.append(grid, legend);
  if (pre.dataset.caption) { const c = document.createElement('figcaption'); c.textContent = pre.dataset.caption; fig.append(c); }
  pre.replaceWith(fig);
});
