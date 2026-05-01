import { buildConfig } from 'payload';
import { postgresAdapter } from '@payloadcms/db-postgres';
import { lexicalEditor } from '@payloadcms/richtext-lexical';
import { fileURLToPath } from 'url';
import path from 'path';
import sharp from 'sharp';

import { Users } from '@/payload/collections/Users';
import { Media } from '@/payload/collections/Media';
import { Categories } from '@/payload/collections/Categories';
import { Brands } from '@/payload/collections/Brands';
import { Products } from '@/payload/collections/Products';
import { Leads } from '@/payload/collections/Leads';
import { Posts } from '@/payload/collections/Posts';
import { SiteSettings } from '@/payload/globals/SiteSettings';

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: { baseDir: path.resolve(dirname, 'src') },
  },
  collections: [Users, Media, Categories, Brands, Products, Leads, Posts],
  globals: [SiteSettings],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET ?? 'dev-secret-change-in-prod',
  typescript: { outputFile: path.resolve(dirname, 'src/payload/types.ts') },
  db: postgresAdapter({
    pool: { connectionString: process.env.DATABASE_URI ?? 'postgresql://postgres:password@localhost:5432/tcvympel' },
    push: process.env.NODE_ENV === 'development',
  }),
  sharp,
  serverURL: process.env.NEXT_PUBLIC_URL ?? 'http://localhost:3000',
});