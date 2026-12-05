import { filmesIniciais } from './filmes.js';
import {
  mediaNotas,
  contagemPorStatus,
  ordenarPorNota
} from './estatisticas.js';

const filmesOrdenados = ordenarPorNota(filmesIniciais);

console.log('Média das notas:', mediaNotas(filmesIniciais));
console.log('Contagem por status:', contagemPorStatus(filmesIniciais));
console.log('Filmes ordenados por nota:', filmesOrdenados);
console.log('Array original após ordenar:', filmesIniciais);
