import Image from 'next/image'
import type { Destino } from '@/data/destinos'
import styles from './CardDestino.module.css'

type Props = Pick<Destino, 'nome' | 'imagem' | 'descricao'> & {
  prioridade?: boolean
}

const CardDestino = ({ nome, imagem, descricao, prioridade = false }: Props) => (
  <article className={styles.card}>
    <Image
      className={styles.imagem}
      src={imagem}
      alt={`Imagem de ${nome}`}
      width={400}
      height={240}
           sizes="(max-width: 600px) 85vw, 240px"
      quality={60}
      loading={prioridade ? 'eager' : 'lazy'}
      fetchPriority={prioridade ? 'high' : 'auto'}
    />
    <div className={styles.conteudo}>
      <h2>{nome}</h2>
      <p>{descricao}</p>
    </div>
  </article>
)

export default CardDestino