import type { FastifyInstance } from 'fastify'
import type { ZodTypeProvider } from 'fastify-type-provider-zod'
import { z } from 'zod'

import { auth } from '@/http/middlewares/auth'

export async function getOrganization(app: FastifyInstance) {
  app
    .withTypeProvider<ZodTypeProvider>()
    .register(auth)
    .get(
      '/organizations/:slug',
      {
        schema: {
          tags: ['organizations'],
          summary: 'Get details from organization',
          security: [{ bearerAuth: [] }],
          params: z.object({
            slug: z.string(),
          }),
          response: {
            200: z.object({
              organization: z.object({
                name: z.string(),
                slug: z.string(),
                updatedAt: z.date(),
                createdAt: z.date(),
                id: z.string().uuid(),
                ownerId: z.string().uuid(),
                domain: z.string().nullable(),
                avatarUrl: z.string().url().nullable(),
                shouldAttachUsersByDomain: z.boolean(),
              }),
            }),
          },
        },
      },
      async (request) => {
        const { slug } = request.params

        const { organization } = await request.getUserMembership(slug)

        return {
          organization,
        }
      },
    )
}
