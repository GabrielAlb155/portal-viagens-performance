import type { ReactNode } from 'react'
import Link from 'next/link'
import BotaoTema from '@/components/BotaoTema'
import styles from './Layout.module.css'

type Props = {
  children: ReactNode
}

const Layout = ({ children }: Props) => (
  <div className={styles.container}>
    <header className={styles.header}>
      <span className={styles.logo}>Portal de Viagens</span>
      <nav className={styles.nav}>
        <Link href="/">Início</Link>
        <Link href="/destinos">Destinos</Link>
      </nav>
      <BotaoTema />
    </header>
    <main className={styles.main}>{children}</main>
    <footer className={styles.footer}>
      <p>Portal de Viagens - Imagens: Wikipédia / Wikimedia Commons</p>
    </footer>
  </div>
)

export default Layout