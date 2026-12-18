import { LogLevelNames } from '@node-in-layers/core'
import { z } from 'zod'
import { RestApiNamespace } from '../common/types.js'
import type { ExpressLoggingOptions, ExpressOptions } from './types.js'

const logLevelSchema = z.enum(LogLevelNames)

const expressLoggingOptionsSchema: z.ZodType<ExpressLoggingOptions> = z.object({
  requestLogLevel: logLevelSchema,
  responseLogLevel: logLevelSchema,
  requestLogDataCallback: z
    .function({
      input: [z.unknown()],
      output: z.looseObject({}),
    })
    .optional(),
  responseLogDataCallback: z
    .function({
      input: [z.unknown()],
      output: z.looseObject({}),
    })
    .optional(),
  ignoreEndpointPatterns: z
    .array(z.union([z.string(), z.instanceof(RegExp)]))
    .optional(),
})

const expressOptionsSchema: z.ZodType<ExpressOptions> = z.object({
  port: z.number(),
  urlPrefix: z.string().optional(),
  noCors: z.boolean().optional(),
  noCompression: z.boolean().optional(),
  noTrustProxy: z.boolean().optional(),
  session: z.looseObject({}).optional(),
  logging: expressLoggingOptionsSchema.optional(),
  jsonBodySizeLimitInMb: z.number().optional(),
  encodedBodySizeLimitInMb: z.number().optional(),
})

/**
 * Domain config schema for {@link RestApiNamespace.express}.
 * Validates the post-globals system config against {@link ExpressDomainConfig}.
 */
export const schema = z.looseObject({
  [RestApiNamespace.express]: expressOptionsSchema,
})
