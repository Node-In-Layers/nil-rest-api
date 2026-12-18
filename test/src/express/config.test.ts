import { assert } from 'chai'
import { describe, it } from 'mocha'
import { schema } from '../../../src/express/config.js'
import { RestApiNamespace } from '../../../src/common/types.js'
import { LogLevelNames } from '@node-in-layers/core'

describe('/src/express/config.ts', () => {
  describe('#schema', () => {
    it('should accept valid express configuration', () => {
      const input = {
        systemName: 'my-system',
        environment: 'test',
        [RestApiNamespace.express]: {
          port: 3000,
          urlPrefix: '/api',
          logging: {
            requestLogLevel: LogLevelNames.info,
            responseLogLevel: LogLevelNames.info,
          },
        },
      }
      const actual = schema.safeParse(input)
      assert.isTrue(actual.success)
    })
    it('should reject when express slice is omitted', () => {
      const input = {
        systemName: 'my-system',
        environment: 'test',
      }
      const actual = schema.safeParse(input)
      assert.isFalse(actual.success)
    })
    it('should reject when port is missing', () => {
      const input = {
        systemName: 'my-system',
        environment: 'test',
        [RestApiNamespace.express]: {
          urlPrefix: '/api',
        },
      }
      const actual = schema.safeParse(input)
      assert.isFalse(actual.success)
    })
    it('should reject when port is not a number', () => {
      const input = {
        systemName: 'my-system',
        environment: 'test',
        [RestApiNamespace.express]: {
          port: '3000',
        },
      }
      const actual = schema.safeParse(input)
      assert.isFalse(actual.success)
    })
  })
})
