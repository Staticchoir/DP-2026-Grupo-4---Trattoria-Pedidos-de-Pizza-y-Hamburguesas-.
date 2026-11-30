/**
 * Pequeña capa sobre localStorage. Centraliza las claves usadas
 * para que el resto de la app no hable directo con el navegador.
 */
const KEYS = {
  ACCOUNTS: "trattoria.accounts",
  SESSION: "trattoria.session",
  ADDRESS: "trattoria.lastAddress",
  ORDERS: "trattoria.orderHistory",
};

function read(key, fallback = null) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function write(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Almacenamiento no disponible (modo privado, cuota, etc.)
  }
}

/**
 * Varias cuentas pueden vivir en el mismo navegador (registro),
 * y una de ellas puede estar "en sesión" (login) sin perder a
 * las demás así cerrar sesión no borra la cuenta, solo la
 * sesión activa.
 */
export const accountsStorage = {
  all: () => read(KEYS.ACCOUNTS, []),
  findByPhone: (phone) =>
    read(KEYS.ACCOUNTS, []).find((a) => a.phone === phone) || null,
  save: (account) => {
    const accounts = read(KEYS.ACCOUNTS, []);
    const idx = accounts.findIndex((a) => a.phone === account.phone);
    if (idx >= 0) accounts[idx] = account;
    else accounts.push(account);
    write(KEYS.ACCOUNTS, accounts);
  },
};

export const sessionStorage_ = {
  get: () => read(KEYS.SESSION, null),
  set: (phone) => write(KEYS.SESSION, phone),
  clear: () => window.localStorage.removeItem(KEYS.SESSION),
};

export const addressStorage = {
  get: () => read(KEYS.ADDRESS),
  set: (address) => write(KEYS.ADDRESS, address),
};

export const orderHistoryStorage = {
  get: () => read(KEYS.ORDERS, []),
  push: (order) => {
    const current = read(KEYS.ORDERS, []);
    write(KEYS.ORDERS, [order, ...current].slice(0, 20));
  },
};
