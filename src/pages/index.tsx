import Head from 'next/head'
import Link from 'next/link'
import styles from '@/styles/Home.module.css'

export default function Home() {
  return (
    <>
      <Head>
        <title>Início | Portal de Viagens</title>
      </Head>
      <section className={styles.apresentacao}>
        <h1>Descubra o seu próximo destino</h1>
        <p>Conheça lugares incríveis do Brasil e planeje sua próxima viagem.</p>
        <Link href="/destinos" className={styles.botao}>
          Ver destinos
        </Link>
      </section>
    </>
  )
}