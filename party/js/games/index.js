import a from './a_survive.js'; import b from './b_score.js'; import c from './c_race.js'; import d from './d_brain.js'; import e from './e_team.js';
const G = [['끝까지 버티기', a], ['점수 모으기', b], ['달리기', c], ['머리와 순발력', d], ['편 나누기', e]];
export const GAMES = G.flatMap(([g, l]) => l.map(x => Object.assign(x, { g }))); export const byId = Object.fromEntries(GAMES.map(x => [x.id, x])); export const GROUPS = G.map(x => x[0]);
