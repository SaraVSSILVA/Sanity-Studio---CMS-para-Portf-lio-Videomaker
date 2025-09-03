export default {
  name: 'contact',
  title: 'Contato',
  type: 'document',
  fields: [
    { name: 'email', title: 'Email', type: 'string' },
    { name: 'phone', title: 'Telefone', type: 'string' },
    { name: 'social', title: 'Redes Sociais', type: 'array', of: [{ type: 'url' }] }
  ]
}