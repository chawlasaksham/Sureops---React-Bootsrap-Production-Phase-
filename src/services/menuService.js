let menus = [
  { id: 1, name: 'Dashboard', path: '/dashboard', icon: 'dashboard' },
  { id: 2, name: 'Projects', path: '/projects', icon: 'flag' },
  { id: 3, name: 'Settings', path: '/settings', icon: 'tools' },
];
let nextId = 4;

export function getMenus() {
  return [...menus];
}

export function addMenu(menu) {
  const newMenu = { ...menu, id: nextId++ };
  menus.push(newMenu);
  return newMenu;
}

export function updateMenu(menu) {
  menus = menus.map(m => (m.id === menu.id ? menu : m));
  return menu;
}

export function deleteMenu(id) {
  menus = menus.filter(m => m.id !== id);
}
