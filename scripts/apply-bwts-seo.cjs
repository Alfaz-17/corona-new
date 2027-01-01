const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
for (const file of ['.env.local', '.env']) if (fs.existsSync(file)) process.loadEnvFile(file);
const mongoose = require('mongoose');

const categorySlug = 'ballast-water-treatment-systems';
const pruSlug = 'techcross-ex-proof-system-cautions-panel';
const tclSlug = 'techcross-tcl-4-ecsex2-marine-pressurized-control-enclosure';

async function main() {
  await mongoose.connect(process.env.DB_URI, { serverSelectionTimeoutMS: 15000 });
  try {
    const categories = mongoose.connection.db.collection('categories');
    const products = mongoose.connection.db.collection('products');
    const category = await categories.findOne({ slug: categorySlug });
    const pru = await products.findOne({ slug: pruSlug, published: true });
    const tcl = await products.findOne({ slug: tclSlug, published: true });
    if (!category || !pru || !tcl) throw new Error('Expected category and both published products.');
    if (String(pru.category) !== String(category._id)) throw new Error('PRU category differs from expected.');
    if (!process.argv.includes('--apply')) {
      console.log(JSON.stringify({ category: category.name, products: [pru, tcl].map(p => ({
        title: p.title, modelNumber: p.modelNumber, slug: p.slug, availability: p.availability,
        summary: p.summary, description: p.description, imageAlt: p.imageAlt, category: p.category
      })) }, null, 2));
      return;
    }
    const backup = path.join(os.tmpdir(), 'corona-bwts-before-' + Date.now() + '.json');
    fs.writeFileSync(backup, JSON.stringify({ category, pru, tcl }, null, 2), { flag: 'wx', mode: 0o600 });
    const now = new Date();
    await categories.updateOne({ _id: category._id }, { $set: {
      metaTitle: 'BWTS Spare Parts | Ballast Water Treatment System Spares',
      metaDescription: 'BWTS spare parts from Alang, India. Ballast water management system parts for ships. Send your part number or nameplate photo for a quote.',
      primaryKeyword: 'BWTS spare parts',
      keywords: ['BWTS spare parts', 'BWTS', 'ballast water treatment system', 'ballast water management system'],
      description: 'Corona Marine Parts supplies spare parts for ship ballast water treatment systems (BWTS), also called ballast water management systems (BWMS). We are an independent supplier in Bhavnagar, near the Alang shipbreaking yard. Send the maker, model, part number and a nameplate photo, and we will confirm availability, condition and price.',
      updatedAt: now
    } });
    const pruText = 'Used Techcross PRU-01 cautions and instructions panel for ballast water treatment equipment. Before ordering, compare the text, layout and part number with the panel on board. We send photos of the actual item before dispatch. Send your label photo for a quote. Techcross uses PRU for Power Rectifier Unit in its literature. Confirm the panel’s association with that unit from the equipment nameplate.';
    await products.updateOne({ _id: pru._id }, { $set: {
      summary: 'Used Techcross PRU-01 cautions and instructions panel. Send your label photo to confirm the part and request a quote.',
      description: pruText,
      imageAlt: 'Techcross cautions and instructions plate listed as PRU-01',
      metaTitle: 'Techcross PRU-01 Cautions Panel | Corona Marine',
      metaDescription: 'Enquire about the used Techcross PRU-01 cautions panel for ballast water equipment. Compare the label and part number before ordering.',
      updatedAt: now
    } });
    await products.updateOne({ _id: tcl._id }, {
      $addToSet: { relatedCategories: category._id },
      $set: { imageAlt: 'Techcross TCL-4 ECS-Ex2 marine pressurised control enclosure', updatedAt: now }
    });
    const linked = await products.countDocuments({ _id: tcl._id, relatedCategories: category._id });
    if (linked !== 1) throw new Error('Could not verify TCL category link.');
    console.log('BWTS category and product updates saved. Previous values:', backup);
  } finally {
    await mongoose.disconnect();
  }
}
main().catch(error => { console.error(error.message); process.exitCode = 1; });
