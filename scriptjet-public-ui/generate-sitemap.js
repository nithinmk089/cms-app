const axios = require('axios');
const fs = require('fs-extra');
const path = require('path');

const API_BASE_URL = 'https://localhost:7135/api/v1';
const SITE_BASE_URL = 'https://scriptjet.net';
const SITEMAP_PATH = path.join(__dirname, 'src', 'sitemap.xml');

async function fetchPublicData() {
  try {
    console.log('Fetching public data from API...');
    const [productsRes, articlesRes] = await Promise.all([
      axios.get(`${API_BASE_URL}/PublicData/published-products`),
      axios.get(`${API_BASE_URL}/PublicData/published-articles-slugs`) 
    ]);

    const products = productsRes.data.data || [];
    const articles = articlesRes.data.data || [];

    console.log(`Found ${products.length} products and ${articles.length} articles.`);
    return { products, articles };
  } catch (error) {
    console.error('Error fetching data from API:', error.message);
    return { products: [], articles: [] };
  }
}

function generateSitemapXml(data) {
  console.log('Generating sitemap.xml...');
  const { products, articles } = data;

  let xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`;

  const staticPages = ['', '/blog', '/release-notes', '/faqs', '/contact'];
  staticPages.forEach(page => {
    xml += `
  <url>
    <loc>${SITE_BASE_URL}${page}</loc>
    <priority>${page === '' ? '1.0' : '0.8'}</priority>
    <changefreq>weekly</changefreq>
  </url>`;
  });

  products.forEach(product => {
    xml += `
  <url>
    <loc>${SITE_BASE_URL}/products/${product.id}</loc>
    <priority>0.9</priority>
    <changefreq>monthly</changefreq>
  </url>`;
  });

  articles.forEach(article => {
    xml += `
  <url>
    <loc>${SITE_BASE_URL}/blog/${article.slug}</loc>
    <priority>0.7</priority>
    <changefreq>monthly</changefreq>
  </url>`;
  });

  xml += `
</urlset>`;
  
  return xml;
}

async function main() {
  const publicData = await fetchPublicData();
  const sitemapContent = generateSitemapXml(publicData);
  await fs.writeFile(SITEMAP_PATH, sitemapContent);
  console.log(`✅ Sitemap successfully generated at ${SITEMAP_PATH}`);
}

main();