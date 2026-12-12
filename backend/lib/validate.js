// only short plain strings are stored; links must be http(s) or /path
export function clean(body) {
  const out = {};
  for (const [k, v] of Object.entries(body || {})) {
    if (!/^[a-z]{1,20}$/i.test(k) || typeof v !== 'string') continue;
    const link = ['github','linkedin','facebook','photo','resume','image','link','frontend','backend','live'].includes(k);
    out[k] = link && v && !/^(https?:\/\/|\/(?!\/))/i.test(v) ? '' : v.slice(0, 3000);
  }
  return out;
}
