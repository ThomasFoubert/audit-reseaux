// Relais de l'audit réseaux (Cloudflare Worker).
// Vérifie le code d'accès dans la base privée, puis y range les réponses.
// Variables à définir dans Cloudflare : GITHUB_TOKEN (secret), DEPOT (ex. ThomasFoubert/audit-clients), ORIGINE (ex. https://thomasfoubert.github.io)

const API = 'https://api.github.com';

function cors(env) {
  return {
    'Access-Control-Allow-Origin': env.ORIGINE || '*',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Content-Type': 'application/json; charset=utf-8',
  };
}
const reponse = (env, body, status = 200) => new Response(JSON.stringify(body), {status, headers: cors(env)});

async function gh(env, path, init = {}) {
  return fetch(`${API}/repos/${env.DEPOT}/contents/${path}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${env.GITHUB_TOKEN}`,
      Accept: 'application/vnd.github+json',
      'User-Agent': 'audit-reseaux-relais',
      ...(init.headers || {}),
    },
  });
}

const b64 = (txt) => btoa(String.fromCharCode(...new TextEncoder().encode(txt)));
const unb64 = (b) => new TextDecoder().decode(Uint8Array.from(atob(b.replace(/\n/g, '')), (c) => c.charCodeAt(0)));

function lireCSV(t) {
  const lignes = t.trim().split(/\r?\n/);
  const tete = lignes.shift().split(',');
  return lignes.map((l) => {
    const cases = l.split(',');
    return Object.fromEntries(tete.map((k, i) => [k.trim(), (cases[i] || '').trim()]));
  });
}

async function clientDuCode(env, code) {
  const r = await gh(env, 'clients.csv');
  if (!r.ok) throw new Error('base clients illisible');
  const j = await r.json();
  const clients = lireCSV(unb64(j.content));
  const c = clients.find((x) => x.code && x.code.toUpperCase() === code.toUpperCase());
  if (!c || /clos|expir/i.test(c.statut || '')) return null;
  return c;
}

export default {
  async fetch(req, env) {
    if (req.method === 'OPTIONS') return new Response(null, {headers: cors(env)});
    const url = new URL(req.url);
    try {
      if (req.method === 'GET' && url.pathname === '/code') {
        const code = (url.searchParams.get('c') || '').slice(0, 40);
        const c = code.length >= 4 ? await clientDuCode(env, code) : null;
        return reponse(env, c ? {ok: true, nom: c.nom} : {ok: false});
      }
      if (req.method === 'POST' && url.pathname === '/envoi') {
        const texte = await req.text();
        if (texte.length > 900000) return reponse(env, {ok: false, erreur: 'trop volumineux'}, 413);
        const donnees = JSON.parse(texte);
        const c = await clientDuCode(env, String(donnees.code || ''));
        if (!c) return reponse(env, {ok: false, erreur: 'code inconnu'}, 403);
        const quand = new Date().toISOString().replace(/[:.]/g, '-');
        const chemin = `audits/${c.id}/${quand}-${donnees.mode === 'express' ? 'express' : 'complet'}.json`;
        const contenu = JSON.stringify({...donnees, client: c.id, recu: new Date().toISOString()}, null, 2);
        const r = await gh(env, chemin, {
          method: 'PUT',
          headers: {'Content-Type': 'application/json'},
          body: JSON.stringify({message: `Audit reçu : ${c.id} (${donnees.mode || 'complet'})`, content: b64(contenu)}),
        });
        if (!r.ok) return reponse(env, {ok: false, erreur: 'enregistrement impossible'}, 502);
        return reponse(env, {ok: true});
      }
      return reponse(env, {ok: false, erreur: 'introuvable'}, 404);
    } catch (e) {
      return reponse(env, {ok: false, erreur: 'erreur du relais'}, 500);
    }
  },
};
