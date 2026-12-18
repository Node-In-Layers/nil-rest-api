import { assert } from 'chai'
import { describe, it } from 'mocha'
import { schema } from '../../../src/features/config.js'
import { RestApiNamespace } from '../../../src/common/types.js'

describe('/src/features/config.ts', () => {
  describe('#schema', () => {
    it('should accept valid features configuration', () => {
      const input = {
        systemName: 'my-system',
        environment: 'test',
        [RestApiNamespace.features]: {
          enabled: true,
          urlPrefix: '/v1',
          domains: ['billing'],
          featureRoutes: {
            'billing.createInvoice': {
              path: '/invoices',
              method: 'post',
            },
          },
        },
      }
      const actual = schema.safeParse(input)
      assert.isTrue(actual.success)
    })
    it('should accept when features slice is omitted', () => {
      const input = {
        systemName: 'my-system',
        environment: 'test',
      }
      const actual = schema.safeParse(input)
      assert.isTrue(actual.success)
    })
    it('should reject invalid feature route method', () => {
      const input = {
        systemName: 'my-system',
        environment: 'test',
        [RestApiNamespace.features]: {
          featureRoutes: {
            'billing.createInvoice': {
              method: 'trace',
            },
          },
        },
      }
      const actual = schema.safeParse(input)
      assert.isFalse(actual.success)
    })
  })
})
