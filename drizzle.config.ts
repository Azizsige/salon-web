import { defineConfig } from 'drizzle-kit'

const pkg = process.env.SALON_PACKAGE === 'standard' ? 'standard' : 'basic'
const tierDir = `./tiers/${pkg}/server/db`

export default defineConfig({
  dialect: 'postgresql',
  schema: `${tierDir}/schema/index.ts`,
  out: `${tierDir}/migrations`,
  dbCredentials: {
    url: process.env.DATABASE_URL_DIRECT ?? '',
  },
})
