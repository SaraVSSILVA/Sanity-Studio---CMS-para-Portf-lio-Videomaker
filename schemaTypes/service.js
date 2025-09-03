export default {
  name: 'service',
  title: 'Serviço',
  type: 'document',
  fields: [
    {
      name: 'title_pt',
      title: 'Título (Português)',
      type: 'string',
    },
    {
      name: 'title_it',
      title: 'Título (Italiano)',
      type: 'string',
    },
    {
      name: 'description_pt',
      title: 'Descrição (Português)',
      type: 'text',
    },
    {
      name: 'description_it',
      title: 'Descrição (Italiano)',
      type: 'text',
    },
    {
      name: 'image',
      title: 'Imagem',
      type: 'image',
    },
  ],
}
