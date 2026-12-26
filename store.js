import config from './config.js';

export const demo = !config;

// Beide Varianten: get(code), set(code, pfad, wert), listen(code, callback)
async function firebaseStore() {
  const base = 'https://www.gstatic.com/firebasejs/12.6.0/';
  const { initializeApp } = await import(base + 'firebase-app.js');
  const { getDatabase, ref, get, set, onValue } = await import(base + 'firebase-database.js');
  const db = getDatabase(initializeApp(config));
  const at = (...parts) => ref(db, ['rooms', ...parts].join('/'));
  return {
    get: async code => (await get(at(code))).val(),
    set: (code, path, value) => set(at(code, path), value),
    listen: (code, cb) => onValue(at(code), snap => cb(snap.val())),
  };
}

function demoStore() {
  const read = code => JSON.parse(localStorage.getItem('room:' + code));
  let notify = () => {};
  return {
    get: async code => read(code),
    set: async (code, path, value) => {
      const room = read(code) ?? {};
      const keys = path.split('/');
      const last = keys.pop();
      keys.reduce((o, k) => (o[k] ??= {}), room)[last] = value;
      localStorage.setItem('room:' + code, JSON.stringify(room));
      notify();
    },
    listen: (code, cb) => {
      notify = () => cb(read(code));
      addEventListener('storage', e => e.key === 'room:' + code && notify());
      notify();
    },
  };
}

export const store = demo ? demoStore() : await firebaseStore();
