import sharp from 'sharp'

const fotos = {
  rio: 'Rio_de_Janeiro_(Cidade)',
  noronha: 'Fernando_de_Noronha',
  gramado: 'Gramado',
  lencois: 'Parque_Nacional_dos_Lençóis_Maranhenses'
}

const headers = {
  'User-Agent': 'portal-viagens-ebac/1.0 (https://github.com/GabrielAlb155)'
}

for (const [nome, artigo] of Object.entries(fotos)) {
  const resumo = await fetch(
    `https://pt.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(artigo)}`,
    { headers }
  )
  const dados = await resumo.json()
  const miniatura = dados.thumbnail.source

  let foto = await fetch(miniatura.replace(/\/\d+px-/, '/960px-'), { headers })
  if (!foto.ok) foto = await fetch(miniatura, { headers })
  if (!foto.ok) throw new Error(`${nome}: erro ${foto.status}`)

  await sharp(Buffer.from(await foto.arrayBuffer()))
    .resize(800, 480, { fit: 'cover' })
    .webp({ quality: 75 })
    .toFile(`public/imagens/${nome}.webp`)

  console.log(`${nome}.webp criada`)
}