/**
 * Seed script: заполняет Categories и Brands из lib/content.ts.
 * Запуск: npx tsx src/payload/seed.ts
 * Требует DATABASE_URI в .env.local
 */
import 'dotenv/config';
import { getPayload } from 'payload';
import config from '../../payload.config';
import { categories as catData, brands as brandData } from '../lib/content';

async function seed() {
  const payload = await getPayload({ config });

  console.log('Seeding categories…');
  for (const [i, cat] of catData.entries()) {
    const existing = await payload.find({
      collection: 'categories',
      where: { slug: { equals: cat.id } },
      limit: 1,
    });
    if (existing.totalDocs > 0) {
      console.log(`  skip: ${cat.title}`);
      continue;
    }
    await payload.create({
      collection: 'categories',
      data: { title: cat.title, slug: cat.id, description: cat.description, order: i },
    });
    console.log(`  created: ${cat.title}`);
  }

  console.log('Seeding brands…');
  for (const brand of brandData) {
    const slug = brand.name.toLowerCase().replace(/\s+/g, '-');
    const existing = await payload.find({
      collection: 'brands',
      where: { slug: { equals: slug } },
      limit: 1,
    });
    if (existing.totalDocs > 0) {
      console.log(`  skip: ${brand.name}`);
      continue;
    }
    await payload.create({
      collection: 'brands',
      data: {
        name: brand.name,
        slug,
        country: brand.country,
        category: brand.category,
        about: brand.about,
        use: brand.use,
        featured: true,
      },
    });
    console.log(`  created: ${brand.name}`);
  }

  console.log('Done.');
  process.exit(0);
}

seed().catch((e) => { console.error(e); process.exit(1); });