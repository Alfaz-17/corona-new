const fs = require('node:fs');
const path = require('node:path');
for (const file of ['.env.local', '.env']) {
  if (fs.existsSync(file)) process.loadEnvFile(file);
}
const mongoose = require('mongoose');
const products = require('../lib/pr-electronics-products.json');
const apply = process.argv.includes('--apply');
const brand = {
  name: 'PR electronics', slug: 'pr-electronics',
  primaryKeyword: 'PR electronics spares',
  keywords: ['PR electronics supplier India', 'PR 2231', 'PR 2237', 'PR electronics modules'],
  metaTitle: 'PR Electronics Spares Supplier India | Corona Marine',
  metaDescription: 'Explore PR electronics modules and spares from Alang, India. Find PR 2231, PR 2237 and other signal modules. Send a label photo for a quote.',
  description: 'Corona Marine Parts supplies PR electronics signal conditioning modules from Alang, India. Explore trip amplifiers, isolators, signal controllers, power supplies and display fronts. Send the full model code and a nameplate photo to confirm condition and availability before quoting. We are an independent supplier.'
};
const category = {
  name: 'Marine Automation', slug: 'marine-automation',
  primaryKeyword: 'marine automation parts',
  metaTitle: 'Marine Automation Parts Supplier in India | Corona Marine',
  metaDescription: 'Marine automation parts from Alang, India: control modules, PCB cards, alarm and monitoring units. Send a part number or nameplate photo for a quote.',
  keywords: ['marine automation parts', 'marine automation spares', 'PR electronics marine automation', 'PR 2231', 'PR 2237']
};
async function main() {
  for (const p of products) for (const url of p.images) {
    if (!fs.existsSync(path.join(process.cwd(), 'public', url))) throw new Error('Missing image: ' + url);
  }
  console.log(products.length + ' products and ' + products.reduce((n,p) => n+p.images.length,0) + ' images validated.');
  if (!apply) { console.log('Dry run. Use --apply to write drafts to the configured database.'); return; }
  if (!process.env.DB_URI) throw new Error('DB_URI is missing');
  await mongoose.connect(process.env.DB_URI, { serverSelectionTimeoutMS: 12000 });
  try {
    const db = mongoose.connection.db;
    const brands = db.collection('brands'), categories = db.collection('categories'), items = db.collection('products');
    const b = await brands.findOne({ $or: [{slug: brand.slug}, {name: brand.name}] });
    const c = await categories.findOne({ $or: [{slug: category.slug}, {name: category.name}] });
    const brandId = b ? b._id : (await brands.insertOne({...brand, createdAt:new Date(), updatedAt:new Date()})).insertedId;
    const categoryId = c ? c._id : (await categories.insertOne({...category, createdAt:new Date(), updatedAt:new Date()})).insertedId;
    for (const [collection, record, profile] of [[brands, b, brand], [categories, c, category]]) {
      if (record) {
        const { name, slug, ...seo } = profile;
        await collection.updateOne({_id:record._id}, {$set:{
          ...seo, keywords:[...new Set([...(record.keywords || []), ...seo.keywords])], updatedAt:new Date()
        }});
      }
    }
    for (const p of products) {
      const existing = await items.findOne({slug:p.slug});
      if (existing) {
        if (existing.published === true) {
          console.log('Skipped published listing: ' + p.slug);
          continue;
        }
        if (existing.brandName && existing.brandName.toLowerCase() !== 'pr electronics') {
          console.log('Skipped conflicting slug ' + p.slug); continue;
        }
        const images = [...new Set([...p.images, ...(existing.images || []), ...(existing.image ? [existing.image] : [])])];
        if (existing.published === false && existing.brandName === p.brandName) {
          await items.updateOne({_id:existing._id, published:false}, {$set:{...p, images, updatedAt:new Date()}});
          console.log('Refreshed draft: ' + p.slug);
          continue;
        }
        await items.updateOne({_id:existing._id}, {$set:{image:p.image, images, imageAlt:p.imageAlt, primaryKeyword:p.primaryKeyword, updatedAt:new Date()}});
        console.log('Updated images and keyword: ' + p.slug);
      } else {
        await items.insertOne({...p, brand:brandId, category:categoryId, createdAt:new Date(), updatedAt:new Date()});
        console.log('Created draft: ' + p.slug);
      }
    }
  } finally { await mongoose.disconnect(); }
}
main().catch(e => { console.error(e.message); process.exitCode = 1; });
