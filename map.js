const points = [
  ['中庭', 27, 75, 'map_courtyard'], ['校舎', 64, 115, 'map_school'], ['プール', 120, -40, 'map_pool'],
  ['テニスコート', 221, -38, 'map_tennis'], ['グラウンド', 206, 81, 'map_field']
];
const list = document.querySelector('#places');
const map = document.querySelector('#terrain');
const buttons = [];
function select(index) {
  const [name, x, z] = points[index];
  document.querySelector('#label').textContent = name;
  document.querySelector('#coords').textContent = 'X ' + x + '　Z ' + z;
  buttons.forEach(([button, i]) => button.setAttribute('aria-pressed', String(i === index)));
}
points.forEach(([name, x, z, eventName], i) => {
  const number = String(i + 1).padStart(2, '0');
  const item = document.createElement('button');
  item.textContent = number + '　' + name;
  const pin = document.createElement('button');
  pin.className = 'pin';
  pin.textContent = number;
  pin.setAttribute('aria-label', name);
  pin.style.left = (x + 105.5) / 460 * 100 + '%';
  pin.style.top = (z + 90.5) / 330 * 100 + '%';
  list.append(item);
  map.append(pin);
  for (const b of [item, pin]) {
    b.dataset.gaEvent = eventName;
    buttons.push([b, i]);
    b.addEventListener('click', () => select(i));
  }
});
select(0);
