import home from './schemaTypes/home'
import service from './schemaTypes/service'
import portfolio from './schemaTypes/portfolio'
import contact from './schemaTypes/contact'
import createSchema from 'part:@sanity/base/schema-creator'
import schemaTypes from 'all:part:@sanity/base/schema-type'

export default createSchema({
  name: 'default',
  types: schemaTypes.concat([home, service, portfolio, contact])
})