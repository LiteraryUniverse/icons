// @ts-check

const svgo = require('svgo')

const currentColor = process.env.CURRENT_COLOR || true

// Brand/logo icons keep their own fixed colors instead of tracking `color`.
// Everything else in this pack is a tintable outline icon.
const BRAND_ICONS = new Set([
  'azure-color',
  'bing-color',
  'brave-color',
  'claude-color',
  'claudecode-color',
  'colab-color',
  'copilot-color',
  'deepmind-color',
  'gemini-color',
  'perplexity-color',
])

// Single-color brand marks drawn in black: they follow `color` so they stay
// visible on dark themes. Their only clip is the 24x24 frame; it is dropped,
// so no `id` repeats when several icons share a page.
const MONO_BRAND_ICONS = new Set([
  'aistudio',
  'anthropic',
  'claude-mono',
  'cursor',
  'github-color',
  'githubcopilot',
  'grok',
  'hermesagent',
  'krea',
  'ollama',
  'openai',
  'vercel',
  'windsurf',
  'xai',
])

// No currentColor forcing: brand icons rely on their own fills/gradients.
// Their ids get the icon name as prefix, so two brand icons on one page
// never resolve each other's gradient or clip `url(#…)` references.
const brandSvgoOptions = name => ({
  multipass: true,
  plugins: [
    'preset-default',
    'removeDimensions',
    {name: 'prefixIds', params: {prefix: name, delim: '-'}},
  ],
})

const monoBrandSvgoOptions = {
  multipass: true,
  plugins: [
    {name: 'removeAttrs', params: {attrs: ['clip-path']}},
    'preset-default',
    'removeDimensions',
    {name: 'convertColors', params: {currentColor: true}},
  ],
}

const svgoOptions = {
  multipass: true,
  plugins: [
    'cleanupAttrs',
    'inlineStyles',
    'removeDoctype',
    'removeXMLProcInst',
    'removeComments',
    'removeMetadata',
    'removeXMLNS',
    'removeScriptElement',
    'removeTitle',
    'removeDesc',
    'removeUselessDefs',
    'removeEditorsNSData',
    'removeEmptyAttrs',
    'removeHiddenElems',
    'removeEmptyText',
    'removeEmptyContainers',
    // 'removeViewBox',
    'cleanupEnableBackground',
    'minifyStyles',
    'convertStyleToAttrs',
    {name: 'convertColors', params: {currentColor}},
    'convertPathData',
    'convertTransform',
    'removeUnknownsAndDefaults',
    'removeNonInheritableGroupAttrs',
    'removeUselessStrokeAndFill',
    'removeUnusedNS',
    'cleanupIds',
    'cleanupNumericValues',
    'moveElemsAttrsToGroup',
    'moveGroupAttrsToElems',
    'collapseGroups',
    'mergePaths',
    // 'convertShapeToPath',
    'convertEllipseToCircle',
    'sortDefsChildren',
    'removeStyleElement',
    'removeDimensions',
    {name: 'addAttributesToSVGElement', params: {attributes: [{fill: 'currentColor'}]}},
    {name: 'removeAttrs', params: {attrs: ['id', 'class', '*:(stroke|fill):((?!^none$)(?!^currentColor$).)*']}},
    'sortAttrs',
  ],
}

/**
 * Optimize SVG with svgo
 * @param {string} source icon source
 * @param {string} [name] icon name, used to look up brand-icon exceptions
 */
function optimize(source, name) {
  const options = !name
    ? svgoOptions
    : BRAND_ICONS.has(name)
      ? brandSvgoOptions(name)
      : MONO_BRAND_ICONS.has(name)
        ? monoBrandSvgoOptions
        : svgoOptions
  // @ts-expect-error - fix until @types/svgo updates to 2.0
  return svgo.optimize(source, options)
}

module.exports = {optimize}
