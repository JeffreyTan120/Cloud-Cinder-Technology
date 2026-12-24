// The "Showcases" menu in every page's header. A new showcase gets one line here; then rebuild every page.
export const PAGES = [
  ['', 'The dragon in the cloud'],
  ['drift/', 'A small cloud stopped by'],
  ['train/', 'The night train'],
  ['planet/', 'A very small planet'],
  ['inside/', 'Inside the cinder'],
];
export const CSS = `.sh { position: relative; font-size: 13px; } .sh summary { list-style: none; cursor: pointer; padding: 13px 0; color: rgba(255,255,255,.84); text-shadow: 0 1px 14px rgba(3,6,9,.7); } .sh summary::-webkit-details-marker { display: none; } .sh summary:hover, .sh[open] summary { color: #fff; }
  .sh nav { position: absolute; right: -14px; top: 46px; display: grid; min-width: 232px; padding: 8px 0; background: rgba(9,12,17,.86); border: 1px solid rgba(255,255,255,.14); border-radius: 14px; -webkit-backdrop-filter: blur(14px); backdrop-filter: blur(14px); } .sh nav a { display: block; padding: 12px 18px; font-size: 14px; text-decoration: none; color: rgba(255,255,255,.86); border: 0; text-shadow: none; white-space: nowrap; } .sh nav a:hover, .sh nav a:focus-visible { color: #fff; background: rgba(255,255,255,.07); } .sh nav a[aria-current] { color: #ffb070; }`;
export const menu = here => `<details class="sh" id="sh"><summary>Showcases</summary><nav aria-label="Showcases">${PAGES.map(([p, t]) => `<a href="${p === here ? './' : (here ? '../' : '') + p || './'}"${p === here ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</nav></details>`;
export const JS = `<script>addEventListener('pointerdown', e => { const d = document.getElementById('sh'); if (d.open && !d.contains(e.target)) d.open = false; }, true); addEventListener('keydown', e => { if (e.key === 'Escape') document.getElementById('sh').open = false; });</script>`;
export const fill = (html, here) => html.replace('/*{{MENUCSS}}*/', CSS).replace('{{MENU}}', menu(here)).replace('{{MENUJS}}', JS);
