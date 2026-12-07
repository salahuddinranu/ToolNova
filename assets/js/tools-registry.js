
const CATEGORIES = [
  { id: 'pdf', name: 'PDF Tools', icon: '📄' },
  { id: 'image', name: 'Image Tools', icon: '🖼️' },
  { id: 'video', name: 'Video Tools', icon: '🎬' },
  { id: 'ai', name: 'AI Tools', icon: '✨' },
  { id: 'text', name: 'Text Tools', icon: '📝' },
  { id: 'developer', name: 'Developer Tools', icon: '💻' },
  { id: 'calculator', name: 'Calculators', icon: '🧮' },
  { id: 'security', name: 'Security Tools', icon: '🔐' },
  { id: 'seo', name: 'SEO Tools', icon: '🌐' },
  { id: 'design', name: 'Design Tools', icon: '🎨' }
];

const TOOLS = [
  // EXTRA TOOLS
  { id: 'excel-to-csv', name: 'Excel to CSV', category: 'developer', description: 'Convert Excel files to CSV.', icon: '📊', tags: ['excel', 'csv'], type: 'client', status: 'ready' },
  { id: 'random-picker', name: 'Random Name Picker', category: 'security', description: 'Pick a random name from a list.', icon: '🎯', tags: ['picker', 'random'], type: 'client', status: 'ready' },

  // PDF TOOLS
  { id: 'merge-pdf', name: 'Merge PDF', category: 'pdf', description: 'Combine multiple PDF files into one.', icon: '🔗', tags: ['combine'], type: 'client', status: 'ready' },
  { id: 'split-pdf', name: 'Split PDF', category: 'pdf', description: 'Split a PDF into multiple files.', icon: '✂️', tags: ['divide'], type: 'client', status: 'ready' },
  { id: 'compress-pdf', name: 'Compress PDF', category: 'pdf', description: 'Reduce PDF file size.', icon: '🗜️', tags: ['shrink'], type: 'client', status: 'ready' },
  { id: 'images-to-pdf', name: 'Images to PDF', category: 'pdf', description: 'Convert images to PDF.', icon: '🖼️', tags: ['jpg', 'png'], type: 'client', status: 'ready' },
  { id: 'pdf-to-images', name: 'PDF to Images', category: 'pdf', description: 'Extract PDF pages as images.', icon: '📸', tags: ['convert'], type: 'client', status: 'ready' },
  { id: 'extract-pdf-images', name: 'Extract PDF Images', category: 'pdf', description: 'Extract images from inside a PDF.', icon: '🖼️', tags: ['extract'], type: 'client', status: 'ready' },
  { id: 'pdf-page-counter', name: 'PDF Page Counter', category: 'pdf', description: 'Count pages in a PDF.', icon: '🔢', tags: ['pages'], type: 'client', status: 'ready' },
  { id: 'pdf-to-word', name: 'PDF to Word', category: 'pdf', description: 'Convert PDF to Word document.', icon: '📝', tags: ['pdf', 'word'], type: 'client', status: 'ready' },
  { id: 'word-to-pdf', name: 'Word to PDF', category: 'pdf', description: 'Convert Word documents to PDF.', icon: '📄', tags: ['word', 'pdf'], type: 'client', status: 'ready' },
// CATEGORIES array mein add karein:
{ id: 'qr', name: 'QR & Barcode', icon: '📱' },

// TOOLS mein QR tools ki category 'qr' kar dein:
 { id: 'qr-code-generator', name: 'QR Code Generator', category: 'security', description: 'Generate QR codes.', icon: '📱', tags: ['qr'], type: 'client', status: 'ready' },
 { id: 'image-to-qr', name: 'Image to QR Code', category: 'image', description: 'Upload an image and generate a shareable QR code.', icon: '📱', tags: ['image', 'qr', 'upload'], type: 'client', status: 'ready' },
  // IMAGE TOOLS
  { id: 'image-compressor', name: 'Image Compressor', category: 'image', description: 'Compress images to any size.', icon: '🗜️', tags: ['shrink'], type: 'client', status: 'ready' },
  { id: 'image-resizer', name: 'Image Resizer', category: 'image', description: 'Resize images to exact dimensions.', icon: '📐', tags: ['scale'], type: 'client', status: 'ready' },
  { id: 'image-cropper', name: 'Image Cropper', category: 'image', description: 'Crop images easily.', icon: '✂️', tags: ['trim'], type: 'client', status: 'ready' },
  { id: 'bg-remover', name: 'Background Remover', category: 'image', description: 'Remove background using AI.', icon: '✂️', tags: ['bg', 'remove'], type: 'client', status: 'ready' },
  { id: 'image-flipper', name: 'Image Flipper', category: 'image', description: 'Flip images horizontally or vertically.', icon: '🔄', tags: ['flip', 'mirror'], type: 'client', status: 'ready' },
  { id: 'grayscale-converter', name: 'Grayscale Converter', category: 'image', description: 'Convert image to black and white.', icon: '⬛', tags: ['b&w', 'grayscale'], type: 'client', status: 'ready' },
  { id: 'image-to-base64', name: 'Image to Base64', category: 'image', description: 'Convert images to Base64.', icon: '🖼️', tags: ['image', 'base64'], type: 'client', status: 'ready' },
  { id: 'heic-to-jpg', name: 'HEIC to JPG', category: 'image', description: 'Convert iPhone HEIC images to JPG.', icon: '📱', tags: ['heic', 'jpg'], type: 'client', status: 'ready' },
 

  // VIDEO TOOLS
  { id: 'youtube-video-downloader', name: 'YouTube Video Downloader', category: 'video', description: 'Download YouTube videos in MP4 or MP3.', icon: '📥', tags: ['youtube', 'download', 'video', 'mp3', 'mp4'], type: 'server', status: 'ready' },
  { id: 'youtube-thumbnail', name: 'YouTube Thumbnail', category: 'image', description: 'Download YouTube video thumbnails.', icon: '📺', tags: ['youtube', 'thumbnail'], type: 'client', status: 'ready' },

  // TEXT TOOLS
  { id: 'word-counter', name: 'Word Counter', category: 'text', description: 'Count words, characters and sentences.', icon: '🔢', tags: ['count'], type: 'client', status: 'ready' },
  { id: 'case-converter', name: 'Case Converter', category: 'text', description: 'Convert text to UPPER, lower, Title.', icon: 'Aa', tags: ['uppercase'], type: 'client', status: 'ready' },
  { id: 'remove-extra-spaces', name: 'Remove Extra Spaces', category: 'text', description: 'Clean extra whitespace.', icon: '🧹', tags: ['clean'], type: 'client', status: 'ready' },
  { id: 'reverse-text', name: 'Reverse Text', category: 'text', description: 'Reverse any text string.', icon: '🔁', tags: ['backwards'], type: 'client', status: 'ready' },
  { id: 'text-to-slug', name: 'Text to Slug', category: 'text', description: 'Convert text to URL slug.', icon: '🔗', tags: ['url', 'slug'], type: 'client', status: 'ready' },
  { id: 'text-diff-checker', name: 'Text Diff Checker', category: 'text', description: 'Compare two texts.', icon: '⚖️', tags: ['diff'], type: 'client', status: 'ready' },
  { id: 'lorem-ipsum-generator', name: 'Lorem Ipsum', category: 'text', description: 'Generate placeholder text.', icon: '📝', tags: ['dummy'], type: 'client', status: 'ready' },
  { id: 'text-repeater', name: 'Text Repeater', category: 'text', description: 'Repeat any text multiple times.', icon: '🔁', tags: ['repeat'], type: 'client', status: 'ready' },
  { id: 'text-to-morse', name: 'Text to Morse', category: 'text', description: 'Convert text to Morse code.', icon: '📡', tags: ['morse'], type: 'client', status: 'ready' },
  { id: 'binary-to-text', name: 'Binary to Text', category: 'text', description: 'Convert binary to readable text.', icon: '🔤', tags: ['binary'], type: 'client', status: 'ready' },
  { id: 'text-to-speech', name: 'Text to Speech', category: 'text', description: 'Convert Text to Speech.', icon: '🔊', tags: ['speech', 'audio'], type: 'client', status: 'ready' },
  { id: 'html-entity-converter', name: 'HTML Entity Converter', category: 'text', description: 'Encode/decode HTML entities.', icon: '🏷️', tags: ['html'], type: 'client', status: 'ready' },
  { id: 'random-word-generator', name: 'Random Word Generator', category: 'text', description: 'Generate random words.', icon: '🔀', tags: ['random', 'words'], type: 'client', status: 'ready' },
  { id: 'robots-generator', name: 'Robots.txt Generator', category: 'seo', description: 'Generate robots.txt files for search engine crawlers.', icon: '🤖', tags: ['seo', 'robots.txt', 'crawler'], type: 'client', status: 'ready' },
  { id: 'text-to-handwriting', name: 'Text to Handwriting', category: 'text', description: 'Convert typed text into handwriting image.', icon: '✍️', tags: ['text', 'handwriting'], type: 'client', status: 'ready' },
{ id: 'character-counter', name: 'Character Counter', category: 'text', description: 'Count characters in real-time.', icon: '🔠', tags: ['count', 'characters'], type: 'client', status: 'ready' },
  // DEVELOPER TOOLS
  { id: 'json-formatter', name: 'JSON Formatter', category: 'developer', description: 'Format and beautify JSON.', icon: '{ }', tags: ['json'], type: 'client', status: 'ready' },
  { id: 'base64-encoder', name: 'Base64 Encoder', category: 'developer', description: 'Encode text to Base64.', icon: '🔐', tags: ['encode'], type: 'client', status: 'ready' },
  { id: 'base64-decoder', name: 'Base64 Decoder', category: 'developer', description: 'Decode Base64 to text.', icon: '🔓', tags: ['decode'], type: 'client', status: 'ready' },
  { id: 'url-encoder', name: 'URL Encoder', category: 'developer', description: 'Encode URLs safely.', icon: '🔗', tags: ['url'], type: 'client', status: 'ready' },
  { id: 'uuid-generator', name: 'UUID Generator', category: 'developer', description: 'Generate random UUIDs.', icon: '🆔', tags: ['guid'], type: 'client', status: 'ready' },
  { id: 'gradient-generator', name: 'Gradient Generator', category: 'developer', description: 'Create CSS gradients.', icon: '🎨', tags: ['css'], type: 'client', status: 'ready' },
  { id: 'color-converter', name: 'Color Converter', category: 'developer', description: 'Convert HEX, RGB, HSL colors.', icon: '🎨', tags: ['color'], type: 'client', status: 'ready' },
  { id: 'box-shadow-generator', name: 'Box Shadow Generator', category: 'developer', description: 'Create CSS box shadows.', icon: '🎨', tags: ['css', 'shadow'], type: 'client', status: 'ready' },
  { id: 'html-formatter', name: 'HTML Formatter', category: 'developer', description: 'Beautify HTML code.', icon: '🌐', tags: ['html'], type: 'client', status: 'ready' },
  { id: 'meta-tag-generator', name: 'Meta Tag Generator', category: 'developer', description: 'Generate SEO meta tags.', icon: '🏷️', tags: ['seo', 'meta'], type: 'client', status: 'ready' },
  { id: 'file-size-converter', name: 'File Size Converter', category: 'developer', description: 'Convert file sizes (KB, MB, GB).', icon: '📦', tags: ['size', 'kb', 'mb'], type: 'client', status: 'ready' },
  { id: 'timestamp-converter', name: 'Timestamp Converter', category: 'developer', description: 'Convert Unix timestamps.', icon: '⏱️', tags: ['time', 'unix'], type: 'client', status: 'ready' },
  { id: 'word-density-analyzer', name: 'Word Density Analyzer', category: 'developer', description: 'Check keyword density.', icon: '📊', tags: ['seo'], type: 'client', status: 'ready' },
  { id: 'data-uri-generator', name: 'Data URI Generator', category: 'developer', description: 'Convert files to Base64 links.', icon: '🔗', tags: ['base64', 'uri'], type: 'client', status: 'ready' },
  { id: 'csv-to-json', name: 'CSV to JSON', category: 'developer', description: 'Convert CSV to JSON.', icon: '{ }', tags: ['csv', 'json'], type: 'client', status: 'ready' },
  { id: 'json-to-csv', name: 'JSON to CSV', category: 'developer', description: 'Convert JSON to CSV.', icon: '📊', tags: ['csv', 'json'], type: 'client', status: 'ready' },
  { id: 'jwt-decoder', name: 'JWT Decoder', category: 'developer', description: 'Decode JWT tokens to show payload.', icon: '🔗', tags: ['jwt', 'security'], type: 'client', status: 'ready' },
  { id: 'screen-resolution', name: 'Screen Resolution', category: 'developer', description: 'Check your screen size and resolution.', icon: '🖥️', tags: ['screen', 'resolution'], type: 'client', status: 'ready' },
  { id: 'csv-viewer', name: 'CSV Viewer', category: 'developer', description: 'View CSV files in a table format.', icon: '📊', tags: ['csv', 'view'], type: 'client', status: 'ready' },
  { id: 'ip-lookup', name: 'IP Address Lookup', category: 'developer', description: 'Find your public IP and location.', icon: '🌍', tags: ['ip', 'location'], type: 'client', status: 'ready' },
  { id: 'og-generator', name: 'Open Graph Generator', category: 'developer', description: 'Generate social media tags.', icon: '🏷️', tags: ['og', 'seo'], type: 'client', status: 'ready' },
  { id: 'nanoid-generator', name: 'Nano ID Generator', category: 'developer', description: 'Generate short unique IDs.', icon: '🆔', tags: ['nanoid', 'id'], type: 'client', status: 'ready' },
  { id: 'timestamp-date', name: 'Timestamp Converter', category: 'developer', description: 'Convert timestamp to date.', icon: '⏱️', tags: ['timestamp', 'date'], type: 'client', status: 'ready' },

  // CALCULATORS
  { id: 'percentage-calculator', name: 'Percentage Calculator', category: 'calculator', description: 'Calculate percentages.', icon: '%', tags: ['percent'], type: 'client', status: 'ready' },
  { id: 'average-calculator', name: 'Average Calculator', category: 'calculator', description: 'Calculate the mean of numbers.', icon: '📊', tags: ['average', 'mean'], type: 'client', status: 'ready' },
  { id: 'decimal-to-binary', name: 'Decimal to Binary', category: 'calculator', description: 'Convert decimal to binary.', icon: '💻', tags: ['binary', 'decimal'], type: 'client', status: 'ready' },
  { id: 'age-calculator', name: 'Age Calculator', category: 'calculator', description: 'Calculate exact age.', icon: '🎂', tags: ['birthday'], type: 'client', status: 'ready' },
  { id: 'discount-calculator', name: 'Discount Calculator', category: 'calculator', description: 'Calculate discounts.', icon: '🏷️', tags: ['sale'], type: 'client', status: 'ready' },
  { id: 'tip-calculator', name: 'Tip Calculator', category: 'calculator', description: 'Calculate tip and split bill.', icon: '💰', tags: ['bill'], type: 'client', status: 'ready' },
  { id: 'time-duration-calculator', name: 'Time Duration Calculator', category: 'calculator', description: 'Calculate time difference.', icon: '⏳', tags: ['time'], type: 'client', status: 'ready' },
  { id: 'cgpa-calculator', name: 'CGPA Calculator', category: 'calculator', description: 'Calculate your GPA/CGPA.', icon: '🎓', tags: ['gpa'], type: 'client', status: 'ready' },
  { id: 'compound-interest-calculator', name: 'Compound Interest', category: 'calculator', description: 'Calculate compound interest.', icon: '📈', tags: ['finance'], type: 'client', status: 'ready' },
  { id: 'loan-calculator', name: 'Loan Payment Estimator', category: 'calculator', description: 'Calculate loan payments.', icon: '🏦', tags: ['loan'], type: 'client', status: 'ready' },
  { id: 'bmi-calculator', name: 'BMI Calculator', category: 'calculator', description: 'Calculate BMI.', icon: '⚖️', tags: ['bmi', 'health'], type: 'client', status: 'ready' },
  { id: 'weight-converter', name: 'Weight Converter', category: 'calculator', description: 'Convert KG, LB, OZ.', icon: '⚖️', tags: ['weight', 'kg', 'lb'], type: 'client', status: 'ready' },

  // SECURITY TOOLS
  { id: 'password-generator', name: 'Password Generator', category: 'security', description: 'Generate strong passwords.', icon: '🔑', tags: ['secure'], type: 'client', status: 'ready' },
  { id: 'hash-generator', name: 'Hash Generator', category: 'security', description: 'Generate SHA hashes.', icon: '#️⃣', tags: ['sha256'], type: 'client', status: 'ready' },
  { id: 'file-hash', name: 'File Hash', category: 'security', description: 'Generate file hashes.', icon: '#️⃣', tags: ['sha256', 'file-hash'], type: 'client', status: 'ready' },
  { id: 'random-name-generator', name: 'Random Name Generator', category: 'security', description: 'Generate random names.', icon: '👤', tags: ['name'], type: 'client', status: 'ready' },
  { id: 'random-number-generator', name: 'Random Number', category: 'security', description: 'Generate random numbers.', icon: '🎲', tags: ['random'], type: 'client', status: 'ready' },
 { id: 'password-strength', name: 'Password Strength Checker', category: 'security', description: 'Check password strength.', icon: '🛡️', tags: ['password', 'security'], type: 'client', status: 'ready' },
  { id: 'dice-roller', name: 'Dice Roller', category: 'security', description: 'Roll virtual dice.', icon: '🎲', tags: ['dice', 'game'], type: 'client', status: 'ready' },
  { id: 'random-color-generator', name: 'Random Color Generator', category: 'security', description: 'Generate random colors.', icon: '🌈', tags: ['random', 'color'], type: 'client', status: 'ready' },
  { id: 'random-string-generator', name: 'Random String Generator', category: 'security', description: 'Generate random strings.', icon: '🔤', tags: ['random'], type: 'client', status: 'ready' },
{ id: 'qr-code-reader', name: 'QR Code Reader', category: 'security', description: 'Scan QR codes with camera.', icon: '📷', tags: ['qr', 'scan'], type: 'client', status: 'ready' },
  // DESIGN TOOLS
  { id: 'color-palette', name: 'Color Palette', category: 'design', description: 'Generate beautiful color palettes for your designs.', icon: '🎨', tags: ['colors', 'palette', 'design'], type: 'client', status: 'ready' },

  // AI TOOLS
  { id: 'ai-summarizer', name: 'AI Summarizer', category: 'ai', description: 'Summarize long text.', icon: '📄', tags: ['ai'], type: 'ai', status: 'ready' },
  { id: 'video-summarizer', name: 'Video AI Summarizer', category: 'ai', description: 'Summarize YouTube videos or get full transcripts.', icon: '🎥', tags: ['ai', 'video', 'youtube'], type: 'ai', status: 'ready' }
];

// REGISTRY FUNCTIONS
function getToolsByCategory(categoryId) {
  return TOOLS.filter(tool => tool.category === categoryId);
}

function getToolById(id) {
  return TOOLS.find(tool => tool.id === id);
}

function getCategoryById(id) {
  return CATEGORIES.find(category => category.id === id);
}

function getCategoryCounts() {
  const counts = {};
  CATEGORIES.forEach(category => {
    counts[category.id] = 0;
  });

  TOOLS.forEach(tool => {
    if (Object.prototype.hasOwnProperty.call(counts, tool.category)) {
      counts[tool.category]++;
    }
  });

  return counts;
}

// EXPOSE REGISTRY
window.ToolNova = {
  CATEGORIES,
  TOOLS,
  getToolsByCategory,
  getToolById,
  getCategoryById,
  getCategoryCounts
};
