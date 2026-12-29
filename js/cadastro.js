// O cadastro que ajuda a não errar, sem DOM: roda no navegador e no `node --test` (test/cadastro.test.js).
import { distancia, oficiosDe } from './busca.js';
import { semAcentoNem, lerReais, VALOR_MAX, VALOR_DEMAIS } from './logica.js';

// "antonio@gmial.con" -> "antonio@gmail.com"; '' = nada a sugerir. É só pergunta: a pessoa pode dizer que o dela está certo.
const COMUNS = ['gmail.com', 'hotmail.com', 'outlook.com', 'yahoo.com.br', 'yahoo.com', 'icloud.com', 'live.com', 'hotmail.com.br', 'outlook.com.br', 'uol.com.br', 'bol.com.br', 'terra.com.br'];
const TAMBEM_EXISTEM = ['mail.com', 'email.com', 'ymail.com', 'msn.com', 'me.com', 'mac.com', 'aol.com', 'gmx.com', 'ig.com.br', 'globo.com', 'live.com.pt', 'proton.me', 'protonmail.com'];
export function emailCerto(email) {
  const [, antes, site] = /^(.+)@([^@]+)$/.exec(String(email ?? '').trim().toLowerCase()) || [];
  if (!site || COMUNS.includes(site) || TAMBEM_EXISTEM.includes(site)) return '';
  if (site === 'gmail.com.br') return `${antes}@gmail.com`;
  const perto = COMUNS.map(c => [c.startsWith(site + '.') ? 0 : distancia(site, c, 2), c]).sort((a, b) => a[0] - b[0])[0];
  return perto[0] <= 2 ? `${antes}@${perto[1]}` : '';
}

// A categoria de quem escreveu "O que você faz"; '' = o app não conhece, a pessoa escolhe.
export const categoriaDe = oficio => oficiosDe(oficio)[0]?.lugares[0].cat.id || '';

// O nome do bairro que vai para o perfil: o da lista ou o que a pessoa escreveu em "Outro bairro"; '' = falta escolher.
export function bairroDe(escolha, escrito, bairros) {
  if (escolha !== 'outro') return Object.hasOwn(bairros, escolha ?? '') ? escolha : '';
  const t = String(escrito ?? '').replace(/\s+/g, ' ').trim().slice(0, 60);
  return t.length < 2 ? '' : Object.keys(bairros).find(b => semAcentoNem(b) === semAcentoNem(t)) ?? t;
}

// O que falta para o perfil poder ser gravado, já sem os espaços das pontas; '' = nada.
export const faltaNoPerfil = d => d.nome.length < 2 ? 'Escreva o seu nome.' : !d.bairro ? 'Escolha o seu bairro.'
  : d.papel !== 'profissional' ? '' : !d.oficio ? 'Escreva o que você faz.' : !d.cat ? 'Escolha a categoria.' : lerReais(d.a_partir) > VALOR_MAX ? VALOR_DEMAIS : '';
