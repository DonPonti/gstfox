import path from 'node:path';
import Image from '@11ty/eleventy-img';
import { minify } from 'html-minifier-terser';

function slugify(str) {
  return String(str)
    .toLowerCase()
    .trim()
    .replace(/<[^>]*>/g, '')
    .replace(/&[a-z0-9#]+;/gi, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

export default function (eleventyConfig) {
  const isProd = process.env.ELEVENTY_ENV === 'production';

  // Passthrough static assets
  eleventyConfig.addPassthroughCopy('src/assets/css');
  eleventyConfig.addPassthroughCopy('src/assets/js');
  eleventyConfig.addPassthroughCopy('src/assets/fonts');
  eleventyConfig.addPassthroughCopy({ 'src/assets/img/favicon.svg': 'favicon.svg' });
  eleventyConfig.addPassthroughCopy({ 'src/assets/img/apple-touch-icon.png': 'apple-touch-icon.png' });
  eleventyConfig.addPassthroughCopy({ 'src/assets/img/icon-192.png': 'icon-192.png' });
  eleventyConfig.addPassthroughCopy({ 'src/assets/img/icon-512.png': 'icon-512.png' });
  eleventyConfig.addPassthroughCopy({ 'src/assets/img/og-gstfox.png': 'og-gstfox.png' });
  eleventyConfig.addPassthroughCopy({ 'src/assets/img/sample-business-logo.svg': 'assets/img/sample-business-logo.svg' });
  eleventyConfig.addPassthroughCopy({ 'src/assets/img/sample-signature.svg': 'assets/img/sample-signature.svg' });

  // Watch CSS and JS changes during dev
  eleventyConfig.addWatchTarget('src/assets/css/');
  eleventyConfig.addWatchTarget('src/assets/js/');

  // Add id attributes to Markdown h2 and h3 headings for "On this page" links
  eleventyConfig.amendLibrary('md', (mdLib) => {
    const defaultHeadingOpen =
      mdLib.renderer.rules.heading_open ||
      function (tokens, idx, options, env, self) {
        return self.renderToken(tokens, idx, options);
      };

    mdLib.renderer.rules.heading_open = function (tokens, idx, options, env, self) {
      const token = tokens[idx];
      if (token.tag === 'h2' || token.tag === 'h3') {
        const inlineToken = tokens[idx + 1];
        if (inlineToken && inlineToken.type === 'inline') {
          const id = slugify(inlineToken.content);
          if (id && !token.attrGet('id')) {
            token.attrSet('id', id);
          }
        }
      }
      return defaultHeadingOpen(tokens, idx, options, env, self);
    };
  });

  // Image optimization shortcode using @11ty/eleventy-img
  eleventyConfig.addNunjucksAsyncShortcode(
    'image',
    async function (src, alt, sizes = '100vw', loading = 'lazy', className = '') {
      if (!alt && alt !== '') {
        throw new Error(`Missing alt text for image: ${src}`);
      }
      const inputPath = src.startsWith('src/') ? src : path.join('src', src);
      const metadata = await Image(inputPath, {
        widths: [480, 800, 1200],
        formats: ['avif', 'webp', 'png'],
        outputDir: './_site/assets/img/',
        urlPath: '/assets/img/',
        filenameFormat: function (id, imgSrc, width, format) {
          const name = path.basename(imgSrc, path.extname(imgSrc));
          return `${name}-${width}w.${format}`;
        }
      });

      const imageAttributes = {
        alt,
        sizes,
        loading,
        decoding: 'async'
      };
      if (className) {
        imageAttributes.class = className;
      }

      return Image.generateHTML(metadata, imageAttributes);
    }
  );

  // Filters
  eleventyConfig.addFilter('json', (value) => JSON.stringify(value));

  eleventyConfig.addFilter('absoluteUrl', (urlPath, baseUrl) => {
    const base = (baseUrl || 'https://gstfox.in').replace(/\/$/, '');
    const p = (urlPath || '/').startsWith('/') ? urlPath : `/${urlPath}`;
    return `${base}${p}`;
  });

  eleventyConfig.addFilter('displayDate', (dateInput) => {
    if (!dateInput) return '';
    const d = dateInput instanceof Date ? dateInput : new Date(String(dateInput) + (String(dateInput).length === 10 ? 'T00:00:00Z' : ''));
    if (Number.isNaN(d.getTime())) return String(dateInput);
    return d.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      timeZone: 'UTC'
    });
  });

  eleventyConfig.addFilter('isoDate', (dateInput) => {
    if (!dateInput) return '';
    const d = dateInput instanceof Date ? dateInput : new Date(String(dateInput));
    if (Number.isNaN(d.getTime())) return String(dateInput);
    return d.toISOString().slice(0, 10);
  });

  eleventyConfig.addFilter('slugifyHeading', slugify);

  // Collections
  eleventyConfig.addCollection('tools', (collectionApi) => {
    return collectionApi.getFilteredByGlob('src/tools/*.md').sort((a, b) => {
      return (a.data.order || 99) - (b.data.order || 99);
    });
  });

  eleventyConfig.addCollection('guides', (collectionApi) => {
    return collectionApi.getFilteredByGlob('src/guides/*.md').sort((a, b) => {
      return (a.data.order || 99) - (b.data.order || 99);
    });
  });

  // HTML minification in production builds
  eleventyConfig.addTransform('htmlmin', async function (content) {
    if (!isProd || !this.page.outputPath || !this.page.outputPath.endsWith('.html')) {
      return content;
    }
    return await minify(content, {
      useShortDoctype: true,
      removeComments: true,
      collapseWhitespace: true,
      conservativeCollapse: true,
      minifyCSS: true,
      minifyJS: true
    });
  });

  return {
    dir: {
      input: 'src',
      output: '_site',
      includes: '_includes',
      data: '_data'
    },
    templateFormats: ['njk', 'md', 'html'],
    htmlTemplateEngine: 'njk',
    markdownTemplateEngine: 'njk'
  };
}
