import { collection, getDocs, query, where } from 'firebase/firestore';
import { db } from './firebase';

export async function listarAvaliacoes(produtoId) {
  const consulta = query(collection(db, 'avaliacoes'), where('produtoId', '==', Number(produtoId)));
  const resultado = await getDocs(consulta);
  return resultado.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
}
