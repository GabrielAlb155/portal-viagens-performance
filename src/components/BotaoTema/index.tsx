import { useState } from 'react'
import styles from '@/components/Layout/Layout.module.css'

export default function BotaoTema() {
  const [escuro, setEscuro] = useState(false)

  function alternar() {
    document.documentElement.dataset.tema = escuro ? 'claro' : 'escuro'
    setEscuro(!escuro)
  }

  return (
    <button type="button" className={styles.tema} onClick={alternar}>
      {escuro ? 'Modo claro' : 'Modo escuro'}
    </button>
  )
}
