import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import * as sass from 'sass';
import archiver from 'archiver';
import { v4 as uuidv4 } from 'uuid';
import { generateScssVariables, selectBootstrapComponents } from '../utils/bootstrapHelpers.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const TEMP_DIR = path.join(__dirname, '../../temp');
const DOWNLOADS_DIR = path.join(__dirname, '../../downloads');

// Ensure directories exist
if (!fs.existsSync(TEMP_DIR)) fs.mkdirSync(TEMP_DIR, { recursive: true });
if (!fs.existsSync(DOWNLOADS_DIR)) fs.mkdirSync(DOWNLOADS_DIR, { recursive: true });

export const generateCustomBootstrap = async (req, res) => {
  try {
    const { colors, spacing, variables, components } = req.body;
    const customizationId = uuidv4();
    const customDir = path.join(TEMP_DIR, customizationId);

    // Create temporary directory for this customization
    fs.mkdirSync(customDir, { recursive: true });

    // Generate SCSS variables from customization config
    const scssContent = generateScssVariables(colors, spacing, variables, components);
    const scssFile = path.join(customDir, 'custom.scss');
    fs.writeFileSync(scssFile, scssContent);

    // Compile SCSS to CSS with Bootstrap's node_modules path
    const nodeModulesPath = path.join(__dirname, '../../../node_modules');
    const result = sass.compile(scssFile, {
      loadPaths: [nodeModulesPath]
    });
    const cssFile = path.join(customDir, 'bootstrap-custom.css');
    fs.writeFileSync(cssFile, result.css);

    // Generate JavaScript bundle info
    const jsContent = selectBootstrapComponents(components);
    const jsFile = path.join(customDir, 'bootstrap-custom.js');
    fs.writeFileSync(jsFile, jsContent);

    res.json({
      success: true,
      customizationId,
      message: 'Bootstrap customization generated successfully',
      preview: {
        cssSize: result.css.length,
        jsSize: Buffer.byteLength(jsContent),
      }
    });
  } catch (error) {
    console.error('Error generating customization:', error);
    console.error('Error stack:', error.stack);
    console.error('Error message:', error.message);
    res.status(500).json({ error: 'Failed to generate customization', details: error.message });
  }
};

export const downloadCustomBootstrap = async (req, res) => {
  try {
    const { id } = req.params;
    const customDir = path.join(TEMP_DIR, id);

    // Verify customization exists
    if (!fs.existsSync(customDir)) {
      return res.status(404).json({ error: 'Customization not found' });
    }

    const zipPath = path.join(DOWNLOADS_DIR, `bootstrap-custom-${id}.zip`);
    const output = fs.createWriteStream(zipPath);
    const archive = archiver('zip', { zlib: { level: 9 } });

    output.on('close', () => {
      res.download(zipPath, `bootstrap-custom.zip`, (err) => {
        if (err) console.error('Download error:', err);
        // Clean up after download
        fs.unlink(zipPath, (err) => {
          if (err) console.error('Cleanup error:', err);
        });
      });
    });

    archive.on('error', (err) => {
      console.error('Archive error:', err);
      res.status(500).json({ error: 'Failed to create archive' });
    });

    archive.pipe(output);
    archive.directory(customDir, 'bootstrap-custom');
    archive.finalize();
  } catch (error) {
    console.error('Error downloading customization:', error);
    res.status(500).json({ error: 'Failed to download customization' });
  }
};
