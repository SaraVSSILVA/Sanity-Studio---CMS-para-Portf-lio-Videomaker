export default {
  name: 'portfolio',
  title: 'Portfólio',
  type: 'document',
  fields: [
    { name: 'title_pt', title: 'Título (PT)', type: 'string' },
    { name: 'title_it', title: 'Titolo (IT)', type: 'string' },

    { name: 'description_pt', title: 'Descrição (PT)', type: 'text' },
    { name: 'description_it', title: 'Descrizione (IT)', type: 'text' },

    { name: 'videoUrl', title: 'URL do Vídeo', type: 'url' },
    { name: 'thumbnail', title: 'Thumbnail', type: 'image' },

    {
      name: 'categoria',
      title: 'Categoria',
      type: 'string',
      options: {
        list: [
          { title: 'Esportes', value: 'esportes' },
          { title: 'Viagens', value: 'viagens' }
        ]
      }
    }
  ]
}
