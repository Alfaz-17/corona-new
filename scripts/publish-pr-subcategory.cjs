const fs = require('node:fs');
for (const file of ['.env.local', '.env']) if (fs.existsSync(file)) process.loadEnvFile(file);
const mongoose = require('mongoose');
const products = require('../lib/pr-electronics-products.json');
const images = require('../lib/pr-electronics-cloud-images.json');

async function main() {
  for (const p of products) for (const url of p.images) {
    if (!images[url]?.startsWith('https://res.cloudinary.com/')) throw new Error('Missing uploaded image: ' + url);
  }
  await mongoose.connect(process.env.DB_URI, {serverSelectionTimeoutMS: 15000});
  try {
    const db = mongoose.connection.db;
    const cats = db.collection('categories');
    const items = db.collection('products');
    const parent = await cats.findOne({$or:[{slug:'marine-automation'},{name:'Marine Automation'}]});
    if (!parent) throw new Error('Marine Automation category not found');
    const matched = await items.find({slug:{$in:products.map(p=>p.slug)}, brandName:'PR electronics'}).toArray();
    if (matched.length !== products.length) throw new Error('Expected 18 matching PR electronics listings');
    const profile = {
      name:'PR electronics', slug:'pr-electronics', parentCategory:parent._id,
      primaryKeyword:'PR electronics spares',
      keywords:['PR electronics spares','PR 2231','PR 2237','PR electronics marine automation'],
      metaTitle:'PR Electronics Marine Spares | Corona Marine',
      metaDescription:'Browse PR electronics marine spares, including PR 2231 and PR 2237 trip amplifiers, isolators and power supplies. Request a quote from Alang, India.',
      description:'Browse PR electronics trip amplifiers, signal isolators, controllers, power supplies and display fronts for marine automation. Send the full model code and a nameplate photo to request a quote from Corona Marine Parts in Alang, India.',
      image:images[products[0].image], updatedAt:new Date()
    };
    const sub = await cats.findOneAndUpdate({slug:'pr-electronics'}, {$set:profile, $setOnInsert:{createdAt:new Date()}}, {upsert:true, returnDocument:'after'});
    for (const p of products) {
      const gallery = p.images.map(url=>images[url]);
      await items.updateOne({_id:matched.find(x=>x.slug===p.slug)._id}, {$set:{
        category:sub._id, image:gallery[0], images:gallery, published:true,
        availability:'on-demand', condition:'unknown', updatedAt:new Date()
      }});
    }
    const count = await items.countDocuments({category:sub._id, published:true, slug:{$in:products.map(p=>p.slug)}});
    console.log('Published PR electronics subcategory and verified', count, 'listings.');
  } finally { await mongoose.disconnect(); }
}
main().catch(e=>{console.error(e.message);process.exitCode=1});
