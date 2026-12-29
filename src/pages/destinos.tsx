import Head from 'next/head'
import CardDestino from '@/components/CardDestino'
import { destinos } from '@/data/destinos'
import styles from '@/styles/Destinos.module.css'

export default function Destinos() {
  return (
    <>
      <Head>
        <title>Destinos | Portal de Viagens</title>
      </Head>
      <h1 className={styles.titulo}>Destinos</h1>
      <div className={styles.lista}>
        {destinos.map((destino, indice) => (
          <CardDestino
            key={destino.id}
            nome={destino.nome}
            imagem={destino.imagem}
            descricao={destino.descricao}
            prioridade={indice === 0}
          />
        ))}
      </div>
    </>
  )
}