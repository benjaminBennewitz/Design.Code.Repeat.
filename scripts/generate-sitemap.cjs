/** Erzeugt die Sitemap aus den tatsächlichen Angular-Routen und Leistungsdaten. */
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');

const root = path.resolve(__dirname, '..');

/** Liest ein exportiertes Objekt oder Array ohne die Angular-Anwendung auszuführen. */
function initializer(file, name) {
  const source = ts.createSourceFile(file, fs.readFileSync(path.join(root, file), 'utf8'), ts.ScriptTarget.Latest, true);
  for (const statement of source.statements) {
    if (!ts.isVariableStatement(statement)) continue;
    for (const declaration of statement.declarationList.declarations) {
      if (declaration.name.getText(source) !== name || !declaration.initializer) continue;
      const value = declaration.initializer;
      return ts.isAsExpression(value) ? value.expression : value;
    }
  }
  throw new Error(`SEO: ${name} fehlt in ${file}.`);
}

/** Liest eine statisch deklarierte Eigenschaft. */
function property(object, name) {
  if (!object || !ts.isObjectLiteralExpression(object)) return undefined;
  return object.properties.find(item => ts.isPropertyAssignment(item) && item.name.getText() === name)?.initializer;
}

/** Verhindert stillschweigend ungültige Einträge bei geänderter Datenstruktur. */
function string(node, label) {
  if (!node || !ts.isStringLiteral(node)) throw new Error(`SEO: ${label} muss ein String-Literal sein.`);
  return node.text;
}

/** Liefert die statischen, indexierbaren Routen einschließlich der sechs Leistungs-Slugs. */
function publicPaths() {
  const routes = initializer('src/app/app.routes.ts', 'routes');
  const services = property(initializer('src/app/core/data/studio-content/services.de.ts', 'DE_SERVICES_CONTENT'), 'services');
  if (!ts.isArrayLiteralExpression(routes) || !services || !ts.isArrayLiteralExpression(services)) {
    throw new Error('SEO: Routen- oder Leistungsstruktur nicht erkannt.');
  }
  const slugs = services.elements.map(service => string(property(service, 'slug'), 'Leistungs-Slug'));
  const paths = [];
  const production = initializer('src/environments/environment.production.ts', 'environment');
  const shopEnabled = property(property(production, 'shop'), 'enabled');
  if (shopEnabled?.kind !== ts.SyntaxKind.TrueKeyword && shopEnabled?.kind !== ts.SyntaxKind.FalseKeyword) {
    throw new Error('SEO: shop.enabled muss ein Boolean-Literal sein.');
  }
  for (const route of routes.elements) {
    const routePath = string(property(route, 'path'), 'Routenpfad');
    const index = property(property(route, 'data'), 'seoIndex');
    if (routePath === 'shop') {
      if (shopEnabled.kind === ts.SyntaxKind.TrueKeyword) {
        const products = initializer('src/app/pages/shop/shop-products.data.ts', 'SHOP_PRODUCTS');
        if (!ts.isArrayLiteralExpression(products)) throw new Error('SEO: Shop-Produktstruktur nicht erkannt.');
        paths.push('/shop', ...products.elements.map(product => {
          const slug = string(property(product, 'slug'), 'Produkt-Slug');
          if (!/^[a-z0-9-]+$/.test(slug)) throw new Error(`SEO: Ungültiger Produkt-Slug ${slug}.`);
          return `/shop/product/${slug}`;
        }));
      }
      continue;
    }
    if (routePath === '**' || index?.kind === ts.SyntaxKind.FalseKeyword) continue;
    if (routePath === 'leistungen/:slug') {
      paths.push(...slugs.map(slug => `/leistungen/${slug}`));
      continue;
    }
    if (!/^[a-z0-9/-]*$/.test(routePath)) throw new Error(`SEO: Keine Sitemap-Regel für ${routePath}.`);
    paths.push(`/${routePath}`);
  }
  if (new Set(paths).size !== paths.length) throw new Error('SEO: Doppelte Sitemap-URLs.');
  return paths;
}

const origin = new URL(string(property(initializer('src/environments/environment.production.ts', 'environment'), 'siteUrl'), 'Produktionsdomain')).origin;
const urls = publicPaths().map(routePath => `  <url><loc>${origin}${routePath}</loc></url>`);
const xml = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">', ...urls, '</urlset>', ''].join('\r\n');
fs.writeFileSync(path.join(root, 'src/sitemap.xml'), xml, 'utf8');
console.log(`[SEO] Sitemap: ${urls.length} URLs.`);
