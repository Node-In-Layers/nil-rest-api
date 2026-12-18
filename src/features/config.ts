import { z } from 'zod'
import type { RestFeatureRouteOptions } from '@node-in-layers/rest-client'
import { RestApiNamespace } from '../common/types.js'
import type { RestApiFeaturesConfig } from './types.js'

const restHttpMethodSchema = z.enum(['get', 'post', 'put', 'patch', 'delete'])

const restFeatureRouteOptionsSchema: z.ZodType<RestFeatureRouteOptions> =
  z.object({
    path: z.string().optional(),
    method: restHttpMethodSchema.optional(),
    urlPrefix: z.string().optional(),
  })

const restApiFeaturesConfigSchema: z.ZodType<RestApiFeaturesConfig> = z.object({
  enabled: z.boolean().optional(),
  urlPrefix: z.string().optional(),
  hideDomains: z.array(z.string()).optional(),
  hideFeatures: z.record(z.string(), z.array(z.string())).optional(),
  domains: z.array(z.string()).optional(),
  featureRoutes: z.record(z.string(), restFeatureRouteOptionsSchema).optional(),
})

/**
 * Domain config schema for {@link RestApiNamespace.features}.
 * Validates the post-globals system config against {@link RestApiFeaturesConfigLayer}.
 */
export const schema = z.looseObject({
  [RestApiNamespace.features]: restApiFeaturesConfigSchema.optional(),
})
