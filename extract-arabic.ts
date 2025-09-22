const fg = require("fast-glob");
const fs = require("fs-extra");
const path = require("path");
const prettier = require("prettier");

const arabicRegex = /[\u0600-\u06FF][^<>{}\n\r"]{0,100}/g;

const tFunc = "t"; // or 'i18n.t' if you prefer

const translations = {};
const usedKeys = new Set();

const slugify = (text) =>
  text
    .replace(/[\u0600-\u06FF]/g, "") // Remove Arabic characters for key
    .replace(/[^a-zA-Z0-9]+/g, "_") // Replace non-alphanumeric with underscore
    .replace(/^_+|_+$/g, "") // Remove leading/trailing underscores
    .toLowerCase();

const getKeyFromContext = (filePath, text) => {
  const baseName = path.basename(filePath, path.extname(filePath));
  const folder = path.basename(path.dirname(filePath));

  const context = slugify(`${folder}_${baseName}`);
  let baseKey = slugify(text).slice(0, 25);

  // Fallback if no valid key generated
  if (!baseKey) baseKey = `text_${Math.random().toString(36).slice(2, 7)}`;

  let key = `${context}.${baseKey}`;
  let i = 1;

  while (usedKeys.has(key)) {
    key = `${context}.${baseKey}_${i++}`;
  }

  usedKeys.add(key);
  return key;
};

const isInsideString = (content, position) => {
  let inSingleQuote = false;
  let inDoubleQuote = false;
  let inTemplateString = false;
  let escaped = false;

  for (let i = 0; i < position; i++) {
    const char = content[i];
    const prevChar = i > 0 ? content[i - 1] : '';

    if (escaped) {
      escaped = false;
      continue;
    }

    if (char === '\\') {
      escaped = true;
      continue;
    }

    if (char === "'" && !inDoubleQuote && !inTemplateString) {
      inSingleQuote = !inSingleQuote;
    } else if (char === '"' && !inSingleQuote && !inTemplateString) {
      inDoubleQuote = !inDoubleQuote;
    } else if (char === '`' && !inSingleQuote && !inDoubleQuote) {
      inTemplateString = !inTemplateString;
    }
  }

  return inSingleQuote || inDoubleQuote || inTemplateString;
};

const replaceArabicText = (content, filePath) => {
  let result = content;
  let offset = 0;

  // Find all Arabic text matches with their positions
  const matches = [];
  let match;
  const regex = new RegExp(arabicRegex);
  
  while ((match = regex.exec(content)) !== null) {
    matches.push({
      text: match[0],
      start: match.index,
      end: match.index + match[0].length
    });
  }

  // Process matches in reverse order to avoid position shifts
  for (let i = matches.length - 1; i >= 0; i--) {
    const { text, start, end } = matches[i];
    const cleanText = text.trim();

    // Skip if text is too short
    if (cleanText.length < 2) continue;

    // Check if this text is inside a string literal
    const insideString = isInsideString(content, start);

    if (insideString) {
      // If inside a string, we need to convert to template literal
      const key = getKeyFromContext(filePath, cleanText);
      translations[key] = cleanText;

      // Find the string boundaries and convert to template literal
      let stringStart = start;
      let stringEnd = end;
      let quoteType = '';

      // Find start of string
      while (stringStart > 0 && !['"', "'", '`'].includes(content[stringStart - 1])) {
        stringStart--;
      }
      if (stringStart > 0) {
        stringStart--;
        quoteType = content[stringStart];
      }

      // Find end of string
      while (stringEnd < content.length && !['"', "'", '`'].includes(content[stringEnd])) {
        stringEnd++;
      }

      if (quoteType && stringStart >= 0) {
        const beforeText = content.substring(stringStart + 1, start);
        const afterText = content.substring(end, stringEnd);
        
        // Replace the entire string with a template literal
        const newContent = `\`${beforeText}\${t("${key}")}${afterText}\``;
        
        result = result.substring(0, stringStart) + newContent + result.substring(stringEnd + 1);
      }
    } else {
      // Not inside a string - this is JSX text content
      const key = getKeyFromContext(filePath, cleanText);
      translations[key] = cleanText;
      
      const replacement = `{t("${key}")}`;
      result = result.substring(0, start + offset) + replacement + result.substring(end + offset);
      offset += replacement.length - (end - start);
    }
  }

  return result;
};

const main = async () => {
  const files = await fg(["**/*.{js,jsx,ts,tsx,html}"], {
    ignore: ["node_modules", ".next", "build", "dist"],
  });

  for (const file of files) {
    let content = await fs.readFile(file, "utf8");

    // Only process if it has Arabic
    if (/[\u0600-\u06FF]/.test(content)) {
      const replaced = replaceArabicText(content, file);
      // Try to format with prettier, fallback to original if it fails
      let formatted = replaced;
      
      try {
        const ext = path.extname(file).toLowerCase();
        const parser =
          ext === ".ts" || ext === ".tsx"
            ? "typescript"
            : ext === ".html"
            ? "html"
            : "babel"; // default for js/jsx
        
        const prettierConfig = await prettier.resolveConfig(file) || {};
        formatted = await prettier.format(replaced, { 
          parser,
          ...prettierConfig 
        });
      } catch (e) {
        console.warn(`⚠️  Could not format ${file}:`, e.message);
        // Keep the replaced content without formatting
      }
      
      await fs.writeFile(file, formatted, "utf8");
      console.log(`✅ Updated: ${file}`);
    }
  }

  // Output ar.json
  const outputPath = path.resolve("public/locales/ar/ar.json");
  await fs.ensureFile(outputPath);
  let existing = {};
  
  if (fs.existsSync(outputPath)) {
    try {
      existing = await fs.readJson(outputPath);
    } catch (e) {
      console.warn("Could not read existing translations, starting fresh");
      existing = {};
    }
  }

  const finalJson = { ...existing, ...translations };
  await fs.writeJson(outputPath, finalJson, { spaces: 2 });

  console.log(`\n🌐 Translations saved to: ${outputPath}`);
  console.log(`📊 Found ${Object.keys(translations).length} new translations`);
};

main().catch(console.error);