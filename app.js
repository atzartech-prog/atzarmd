/**
 * AtzarMD Application Script
 * Rich functionality, drafts system, theme engine, visual/code converters
 */

document.addEventListener('DOMContentLoaded', () => {
  // --- APPLICATION STATE ---
  let activeMode = 'wysiwyg'; // wysiwyg, markdown, split
  let activeDraftId = '';
  let drafts = [];
  let saveTimeout = null;
  let isScrolling = false;

  // --- HTML Elements ---
  const body = document.body;
  const sidebar = document.getElementById('sidebar');
  const menuBtn = document.getElementById('menuBtn');
  const closeSidebarBtn = document.getElementById('closeSidebarBtn');
  const newDocBtn = document.getElementById('newDocBtn');
  const importBtn = document.getElementById('importBtn');
  const fileInput = document.getElementById('fileInput');
  const draftsList = document.getElementById('draftsList');
  const draftsCount = document.getElementById('draftsCount');
  const themeSwitch = document.getElementById('themeSwitch');
  
  const documentTitle = document.getElementById('documentTitle');
  const saveStatus = document.getElementById('saveStatus');
  const systemStatus = document.getElementById('systemStatus');
  
  const tabWysiwyg = document.getElementById('tabWysiwyg');
  const tabMarkdown = document.getElementById('tabMarkdown');
  const tabSplit = document.getElementById('tabSplit');
  
  const exportBtnTrigger = document.getElementById('exportBtnTrigger');
  const exportMenu = document.getElementById('exportMenu');
  
  // Editors
  const wysiwygContainer = document.getElementById('wysiwygContainer');
  const markdownContainer = document.getElementById('markdownContainer');
  const splitContainer = document.getElementById('splitContainer');
  
  const wysiwygEditor = document.getElementById('wysiwygEditor');
  const markdownEditor = document.getElementById('markdownEditor');
  const splitMarkdownEditor = document.getElementById('splitMarkdownEditor');
  const splitPreview = document.getElementById('splitPreview');
  
  // Modals
  const linkModal = document.getElementById('linkModal');
  const imageModal = document.getElementById('imageModal');
  const tableModal = document.getElementById('tableModal');
  const iconModal = document.getElementById('iconModal');
  const iconPickerBtn = document.getElementById('iconPickerBtn');
  
  // Grid Picker
  const gridPicker = document.getElementById('gridPicker');
  const gridPickerLabel = document.getElementById('gridPickerLabel');
  let selectedTableRows = 3;
  let selectedTableCols = 3;

  // --- EMOJI PICKER CODE ---
  const emojiCategories = {
    smileys: [
      '😀', '😃', '😄', '😁', '😆', '😅', '😂', '🤣', '😊', '😇',
      '🙂', '🙃', '😉', '😌', '😍', '🥰', '😘', '😗', '😙', '😚',
      '😋', '😛', '😝', '😜', '🤪', '🤨', '🧐', '🤓', '😎', '🥸',
      '🤩', '🥳', '😏', '😒', '😞', '😔', '😟', '😕', '🙁', '☹️',
      '😣', '😖', '😫', '😩', '🥺', '😢', '😭', '😤', '😠', '😡',
      '🤬', '🤯', '😳', '🥵', '🥶', '😱', '😨', '😰', '😥', '😓',
      '🤗', '🤔', '🫣', '🤭', '🤫', '🤥', '😶', '😐', '😑', '😬',
      '🫠', '🙄', '😯', '😦', '😧', '😮', '😲', '🥱', '😴', '🤤'
    ],
    gestures: [
      '👋', '🤚', '🖐️', '✋', '🖖', '👌', '🤌', '🤏', '✌️', '🤞',
      '🫰', '🤟', '🤘', '🤙', '👈', '👉', '👆', '🖕', '👇', '☝️',
      '👍', '👎', '✊', '👊', '🤛', '🤜', '👏', '🙌', '👐', '🤲',
      '🤝', '🙏', '✍️', '💅', '🤳', '💪', '🦾', '🦿', '🦵', '🦶',
      '👂', '🦻', '👃', '🧠', '🫀', '🫁', '🦷', '🦴', '👀', '👁️'
    ],
    tech: [
      '💻', '🖥️', '🔌', '🔋', '💾', '💿', '📀', '📱', '☎️', '⌨️',
      '🖱️', '🖨️', '📽️', '📷', '📹', '📻', '🎙️', '⏱️', '⏳', '🚀',
      '💡', '🔦', '🔑', '🔒', '🔓', '🛡️', '⚙️', '🛠️', '🔨', '🧱',
      '🔭', '🔬', '📡', '🛰️', '🌡️', '⚖️', '🧪', '🧬', '🩹', '📝',
      '✏️', '✒️', '📊', '📈', '📉', '📁', '📂', '📅', '🗑️', '📌'
    ],
    symbols: [
      '⭐', '✨', '🔥', '💥', '💯', '❤️', '💖', '🔔', '🔕', '📢',
      '📣', '💬', '💭', '🗯️', '📍', '✉️', '📥', '📤', '📦', '✅',
      '❌', '➕', '➖', '✖️', '➗', '❓', '❔', '❕', '❗', '⚠️',
      '🚫', '⛔', '🔇', '🔈', '📢', '⚠️', '💤', 'ℹ️', '🛡️', '🌐',
      '🏁', '🚩', '🏆', '🥇', '🥈', '🥉', '🎯', '🎰', '🎲', '🧩'
    ],
    shapes: [
      '➡️', '⬅️', '⬆️', '⬇️', '↗️', '↘️', '↙️', '↖️', '↕️', '↔️',
      '↩️', '↪️', '🔄', '🔁', '🔀', '🔼', '🔽', '◀️', '▶️', '⏺️',
      '🔴', '🔵', '🟢', '🟡', '🟠', '🟣', '🟤', '⬛', '⬜', '🟥',
      '🟦', '🟩', '🟨', '🟧', '🟪', '🟫', '🔸', '🔹', '🔺', '🔻',
      '🔳', '🔲', '▪️', '▫️', '◽', '◾', '⚪', '⚫', '☯️', '☮️'
    ]
  };

  // --- INITIALIZATION ---
  initTheme();
  initDraftsSystem();
  setupEventListeners();
  initGridPicker();
  initEmojiPicker();
  
  // --- THEME ENGINE ---
  function initTheme() {
    const savedTheme = localStorage.getItem('atzarmd_theme') || 'dark';
    if (savedTheme === 'light') {
      body.classList.remove('dark-theme');
      body.classList.add('light-theme');
      themeSwitch.checked = false;
    } else {
      body.classList.remove('light-theme');
      body.classList.add('dark-theme');
      themeSwitch.checked = true;
    }
  }

  themeSwitch.addEventListener('change', () => {
    if (themeSwitch.checked) {
      body.classList.replace('light-theme', 'dark-theme');
      localStorage.setItem('atzarmd_theme', 'dark');
      showNotification('Switched to Dark Mode');
    } else {
      body.classList.replace('dark-theme', 'light-theme');
      localStorage.setItem('atzarmd_theme', 'light');
      showNotification('Switched to Light Mode');
    }
  });

  // --- DRAFTS & LOCALSTORAGE SYSTEM ---
  function initDraftsSystem() {
    const savedDrafts = localStorage.getItem('atzarmd_drafts');
    if (savedDrafts) {
      try {
        drafts = JSON.parse(savedDrafts);
      } catch (e) {
        drafts = [];
      }
    }
    
    activeDraftId = localStorage.getItem('atzarmd_active_id');
    
    if (drafts.length === 0) {
      // Create template default draft
      createDefaultDraft();
    } else {
      // Load current active or fallback to first
      let currentDraft = drafts.find(d => d.id === activeDraftId);
      if (!currentDraft) {
        currentDraft = drafts[0];
        activeDraftId = currentDraft.id;
      }
      loadDraft(currentDraft);
    }
    renderDraftsList();
  }

  function createDefaultDraft() {
    const id = 'draft_' + Date.now();
    const welcomeMarkdown = `# Welcome to AtzarMD 📝\n\nAtzarMD is a premium **WYSIWYG Markdown Editor** crafted for productivity. Use the top switcher to write in **Visual Editor**, raw **Markdown Code**, or side-by-side **Split View**.\n\n## Core Features ⚡\n- **WYSIWYG Visual Editing**: Click formatting buttons and format instantly.\n- **Full-Featured Toolbar**: Bold, italic, underline, list, quote, code, custom table generator, and alignments.\n- **Auto-Save Drafts**: Content is automatically cached in your browser's \`localStorage\`.\n- **File Exporter**: Download drafts as Markdown (\`.md\`) or fully styled HTML (\`.html\`).\n- **Import Files**: Load any markdown or text document into the editor.\n\n### Formatting Examples\n\n*This is italic text.*  \n**This is bold text.**  \n~~This is strikethrough text.~~\n\n> "Simplicity is the ultimate sophistication." — Leonardo da Vinci\n\n#### Checklists\n- [x] Create something awesome\n- [ ] Draft an outline\n- [ ] Relax\n\n#### Code Blocks\n\`\`\`javascript\nconst greet = () => {\n  console.log("Welcome to AtzarMD!");\n};\ngreet();\n\`\`\`\n\n#### Tables\n| Feature | Supported | Mode |\n| --- | --- | --- |\n| WYSIWYG | Yes | Visual |\n| Sync Scroll | Yes | Split |\n| Theme Switcher | Yes | Global |\n\nEnjoy drafting your next document!`;

    const newDraft = {
      id: id,
      title: 'Welcome to AtzarMD',
      content: welcomeMarkdown,
      updatedAt: Date.now()
    };
    
    drafts.unshift(newDraft);
    activeDraftId = id;
    saveDraftsToStorage();
    loadDraft(newDraft);
    renderDraftsList();
  }

  function saveDraftsToStorage() {
    localStorage.setItem('atzarmd_drafts', JSON.stringify(drafts));
    localStorage.setItem('atzarmd_active_id', activeDraftId);
  }

  function loadDraft(draft) {
    documentTitle.value = draft.title;
    
    // Set editors content based on active mode
    if (activeMode === 'wysiwyg') {
      wysiwygEditor.innerHTML = marked.parse(draft.content);
    } else if (activeMode === 'markdown') {
      markdownEditor.value = draft.content;
    } else if (activeMode === 'split') {
      splitMarkdownEditor.value = draft.content;
      splitPreview.innerHTML = marked.parse(draft.content);
    }
    
    // Update all elements
    updateStats();
    saveStatus.textContent = 'Draft loaded';
  }

  function renderDraftsList() {
    draftsList.innerHTML = '';
    draftsCount.textContent = drafts.length;
    
    if (drafts.length === 0) {
      draftsList.innerHTML = '<div class="no-drafts">No drafts saved.</div>';
      return;
    }
    
    drafts.forEach(draft => {
      const item = document.createElement('div');
      item.classList.add('draft-item');
      if (draft.id === activeDraftId) {
        item.classList.add('active');
      }
      
      const dateStr = new Date(draft.updatedAt).toLocaleDateString(undefined, {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
      
      item.innerHTML = `
        <div class="draft-info">
          <div class="draft-title">${escapeHTML(draft.title || 'Untitled Draft')}</div>
          <div class="draft-date">${dateStr}</div>
        </div>
        <div class="draft-actions">
          <button class="icon-btn delete-draft-btn" data-id="${draft.id}" title="Delete Draft">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>
          </button>
        </div>
      `;
      
      // Click to open draft
      item.addEventListener('click', (e) => {
        // Prevent action if delete is clicked
        if (e.target.closest('.delete-draft-btn')) return;
        
        // Sync current editor progress before switching
        syncActiveContentToMemory();
        
        activeDraftId = draft.id;
        loadDraft(draft);
        renderDraftsList();
      });
      
      draftsList.appendChild(item);
    });
  }

  function syncActiveContentToMemory() {
    const draft = drafts.find(d => d.id === activeDraftId);
    if (draft) {
      draft.title = documentTitle.value || 'Untitled Draft';
      draft.content = getActiveMarkdown();
      draft.updatedAt = Date.now();
      
      // Sort drafts by updatedAt desc
      drafts.sort((a, b) => b.updatedAt - a.updatedAt);
      saveDraftsToStorage();
    }
  }

  function saveCurrentDraft() {
    saveStatus.textContent = 'Saving...';
    syncActiveContentToMemory();
    saveStatus.textContent = 'Draft saved';
    renderDraftsList();
  }

  function triggerAutoSave() {
    saveStatus.textContent = 'Draft editing...';
    if (saveTimeout) clearTimeout(saveTimeout);
    saveTimeout = setTimeout(() => {
      saveCurrentDraft();
    }, 1200);
  }

  // --- MARKDOWN & WYSIWYG PARSING ENGINE ---
  
  // Custom DOM to Markdown parser
  function htmlToMarkdown(htmlString) {
    const tempContainer = document.createElement('div');
    tempContainer.innerHTML = htmlString;
    
    function parseNode(node) {
      if (node.nodeType === Node.TEXT_NODE) {
        return node.textContent;
      }
      
      if (node.nodeType !== Node.ELEMENT_NODE) {
        return '';
      }
      
      const tagName = node.tagName.toLowerCase();
      
      // Ignore editor elements or layout tools
      if (['script', 'style', 'head', 'meta', 'link'].includes(tagName)) {
        return '';
      }
      
      if (tagName === 'table') {
        return parseTable(node);
      }
      
      let childContent = '';
      for (let child of node.childNodes) {
        childContent += parseNode(child);
      }
      
      switch (tagName) {
        case 'p':
          return '\n\n' + childContent.trim() + '\n\n';
        case 'h1':
          return '\n\n# ' + childContent.trim() + '\n\n';
        case 'h2':
          return '\n\n## ' + childContent.trim() + '\n\n';
        case 'h3':
          return '\n\n### ' + childContent.trim() + '\n\n';
        case 'h4':
          return '\n\n#### ' + childContent.trim() + '\n\n';
        case 'h5':
          return '\n\n##### ' + childContent.trim() + '\n\n';
        case 'h6':
          return '\n\n###### ' + childContent.trim() + '\n\n';
        case 'strong':
        case 'b':
          return childContent.trim() ? `**${childContent.trim()}**` : '';
        case 'em':
        case 'i':
          return childContent.trim() ? `*${childContent.trim()}*` : '';
        case 'u':
          return childContent.trim() ? `<u>${childContent.trim()}</u>` : '';
        case 's':
        case 'del':
        case 'strike':
          return childContent.trim() ? `~~${childContent.trim()}~~` : '';
        case 'code':
          if (node.parentNode && node.parentNode.tagName.toLowerCase() === 'pre') {
            return childContent;
          }
          return ' `' + childContent.trim() + '` ';
        case 'pre':
          const codeEl = node.querySelector('code');
          const langClass = codeEl?.className || '';
          const lang = langClass.replace('language-', '') || '';
          return '\n\n```' + lang + '\n' + childContent.trim() + '\n```\n\n';
        case 'blockquote':
          return '\n\n> ' + childContent.trim().split('\n').map(l => l.trim()).join('\n> ') + '\n\n';
        case 'ul':
          return '\n\n' + childContent.trim() + '\n\n';
        case 'ol':
          return '\n\n' + childContent.trim() + '\n\n';
        case 'li':
          const parent = node.parentNode;
          if (parent && parent.tagName.toLowerCase() === 'ol') {
            const index = Array.from(parent.children).indexOf(node) + 1;
            return `${index}. ${childContent.trim()}\n`;
          }
          
          // Checklist support
          const checkbox = node.querySelector('input[type="checkbox"]');
          if (checkbox || node.classList.contains('task-list-item')) {
            const isChecked = checkbox ? checkbox.checked : false;
            let text = childContent.trim().replace(/^\[[ xX]\]\s*/, '');
            return `- [${isChecked ? 'x' : ' '}] ${text}\n`;
          }
          return `- ${childContent.trim()}\n`;
        case 'a':
          const href = node.getAttribute('href') || '';
          return `[${childContent.trim()}](${href})`;
        case 'img':
          const src = node.getAttribute('src') || '';
          const alt = node.getAttribute('alt') || '';
          return `![${alt}](${src})`;
        case 'hr':
          return '\n\n---\n\n';
        case 'br':
          return '\n';
        case 'span':
          const style = node.getAttribute('style') || '';
          if (style.includes('text-align')) {
            const align = style.match(/text-align:\s*(left|center|right|justify)/)?.[1];
            if (align) {
              return `\n\n<div align="${align}">\n${childContent.trim()}\n</div>\n\n`;
            }
          }
          return childContent;
        case 'div':
          const alignAttr = node.getAttribute('align') || node.style.textAlign;
          if (alignAttr) {
            return `\n\n<div align="${alignAttr}">\n${childContent.trim()}\n</div>\n\n`;
          }
          return '\n' + childContent + '\n';
        default:
          return childContent;
      }
    }

    function parseTable(tableNode) {
      let md = '\n\n';
      const rows = Array.from(tableNode.querySelectorAll('tr'));
      if (rows.length === 0) return '';
      
      const firstRow = rows[0];
      const headerCells = Array.from(firstRow.querySelectorAll('th, td'));
      let colCount = headerCells.length;
      
      rows.forEach((row, rowIndex) => {
        const cells = Array.from(row.querySelectorAll('th, td'));
        let rowMd = '|';
        for (let i = 0; i < colCount; i++) {
          const content = cells[i] ? cells[i].textContent.trim().replace(/\|/g, '\\|') : '';
          rowMd += ` ${content} |`;
        }
        md += rowMd + '\n';
        
        // Add header divider
        if (rowIndex === 0) {
          let sep = '|';
          for (let i = 0; i < colCount; i++) {
            sep += ' --- |';
          }
          md += sep + '\n';
        }
      });
      return md + '\n';
    }

    let parsed = parseNode(tempContainer);
    
    // Cleanup redundant newlines
    parsed = parsed.replace(/\n{3,}/g, '\n\n');
    return parsed.trim();
  }

  function getActiveMarkdown() {
    if (activeMode === 'wysiwyg') {
      return htmlToMarkdown(wysiwygEditor.innerHTML);
    } else if (activeMode === 'markdown') {
      return markdownEditor.value;
    } else if (activeMode === 'split') {
      return splitMarkdownEditor.value;
    }
    return '';
  }

  // --- MODE SWITCH TABS ---
  function switchMode(newMode) {
    if (activeMode === newMode) return;
    
    // Sync contents
    const currentContent = getActiveMarkdown();
    
    // Deactivate active views
    wysiwygContainer.classList.remove('active');
    markdownContainer.classList.remove('active');
    splitContainer.classList.remove('active');
    
    tabWysiwyg.classList.remove('active');
    tabMarkdown.classList.remove('active');
    tabSplit.classList.remove('active');
    
    // Activate target
    if (newMode === 'wysiwyg') {
      wysiwygEditor.innerHTML = marked.parse(currentContent);
      wysiwygContainer.classList.add('active');
      tabWysiwyg.classList.add('active');
    } else if (newMode === 'markdown') {
      markdownEditor.value = currentContent;
      markdownContainer.classList.add('active');
      tabMarkdown.classList.add('active');
    } else if (newMode === 'split') {
      splitMarkdownEditor.value = currentContent;
      splitPreview.innerHTML = marked.parse(currentContent);
      splitContainer.classList.add('active');
      tabSplit.classList.add('active');
    }
    
    activeMode = newMode;
    updateStats();
    showNotification(`Switched to ${newMode.toUpperCase()} mode`);
  }

  // --- TEXT SELECTION FORMATTING (MARKDOWN MODE) ---
  const markdownFormats = {
    bold: { before: '**', after: '**' },
    italic: { before: '*', after: '*' },
    underline: { before: '<u>', after: '</u>' },
    strike: { before: '~~', after: '~~' },
    codeInline: { before: '`', after: '`' },
    codeBlock: { before: '\n```javascript\n', after: '\n```\n' },
    quote: { before: '\n> ', after: '' },
    ul: { before: '\n- ', after: '' },
    ol: { before: '\n1. ', after: '' },
    taskList: { before: '\n- [ ] ', after: '' },
    hr: { before: '\n---\n', after: '' }
  };

  function applyMarkdownFormat(formatKey, textarea) {
    textarea.focus();
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const text = textarea.value;
    const selectedText = text.substring(start, end);
    
    const fmt = markdownFormats[formatKey];
    if (!fmt) return;
    
    if (['quote', 'ul', 'ol', 'taskList'].includes(formatKey)) {
      const lines = selectedText.split('\n');
      const formattedLines = lines.map(line => fmt.before + line);
      const replacement = formattedLines.join('\n');
      textarea.value = text.substring(0, start) + replacement + text.substring(end);
      textarea.selectionStart = start;
      textarea.selectionEnd = start + replacement.length;
    } else {
      const replacement = fmt.before + selectedText + fmt.after;
      textarea.value = text.substring(0, start) + replacement + text.substring(end);
      textarea.selectionStart = start + fmt.before.length;
      textarea.selectionEnd = start + fmt.before.length + selectedText.length;
    }
    
    // In Split view, render update
    if (activeMode === 'split') {
      splitPreview.innerHTML = marked.parse(splitMarkdownEditor.value);
    }
    
    triggerAutoSave();
    updateStats();
  }

  function applyMarkdownHeading(tag, textarea) {
    textarea.focus();
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const text = textarea.value;
    
    let lineStart = text.lastIndexOf('\n', start - 1) + 1;
    let lineEnd = text.indexOf('\n', end);
    if (lineEnd === -1) lineEnd = text.length;
    
    let line = text.substring(lineStart, lineEnd);
    
    // Strip existing markdown heading syntax
    line = line.replace(/^#+\s+/, '');
    
    let prefix = '';
    if (tag.startsWith('h')) {
      const level = parseInt(tag.substring(1));
      prefix = '#'.repeat(level) + ' ';
    }
    
    const replacement = prefix + line;
    textarea.value = text.substring(0, lineStart) + replacement + text.substring(lineEnd);
    textarea.selectionStart = lineStart + prefix.length;
    textarea.selectionEnd = lineStart + replacement.length;
    
    if (activeMode === 'split') {
      splitPreview.innerHTML = marked.parse(splitMarkdownEditor.value);
    }
    
    triggerAutoSave();
    updateStats();
  }

  // --- VISUAL EDITOR FORMATTING ---
  function insertHTMLAtCursor(html) {
    wysiwygEditor.focus();
    let sel = window.getSelection();
    if (sel.getRangeAt && sel.rangeCount) {
      let range = sel.getRangeAt(0);
      range.deleteContents();
      
      const el = document.createElement("div");
      el.innerHTML = html;
      const frag = document.createDocumentFragment();
      let node, lastNode;
      while ((node = el.firstChild)) {
        lastNode = frag.appendChild(node);
      }
      range.insertNode(frag);
      
      // Select cursor after insertion
      if (lastNode) {
        range = range.cloneRange();
        range.setStartAfter(lastNode);
        range.collapse(true);
        sel.removeAllRanges();
        sel.addRange(range);
      }
    }
  }

  // --- MODAL UTILITIES ---
  function openModal(modal) {
    modal.classList.add('show');
  }

  function closeAllModals() {
    linkModal.classList.remove('show');
    imageModal.classList.remove('show');
    tableModal.classList.remove('show');
    iconModal.classList.remove('show');
    
    // Clear modal fields
    document.getElementById('linkText').value = '';
    document.getElementById('linkUrl').value = 'https://';
    document.getElementById('imgAlt').value = '';
    document.getElementById('imgUrl').value = 'https://';
  }

  // Grid Picker Setup
  function initGridPicker() {
    gridPicker.innerHTML = '';
    for (let r = 1; r <= 10; r++) {
      for (let c = 1; c <= 10; c++) {
        const cell = document.createElement('div');
        cell.classList.add('grid-cell');
        cell.dataset.row = r;
        cell.dataset.col = c;
        
        cell.addEventListener('mouseover', (e) => {
          const rows = parseInt(e.target.dataset.row);
          const cols = parseInt(e.target.dataset.col);
          updateGridSelection(rows, cols);
        });
        
        cell.addEventListener('click', () => {
          document.getElementById('insertTableSubmit').click();
        });
        
        gridPicker.appendChild(cell);
      }
    }
    updateGridSelection(3, 3);
  }

  function updateGridSelection(rows, cols) {
    selectedTableRows = rows;
    selectedTableCols = cols;
    gridPickerLabel.textContent = `${rows} x ${cols} Table`;
    document.getElementById('tableRows').value = rows;
    document.getElementById('tableCols').value = cols;
    
    const cells = gridPicker.querySelectorAll('.grid-cell');
    cells.forEach(cell => {
      const r = parseInt(cell.dataset.row);
      const c = parseInt(cell.dataset.col);
      if (r <= rows && c <= cols) {
        cell.classList.add('highlighted');
      } else {
        cell.classList.remove('highlighted');
      }
    });
  }

  // --- EVENT LISTENERS MANAGEMENT ---
  function setupEventListeners() {
    // Sidebar toggles
    menuBtn.addEventListener('click', () => sidebar.classList.remove('hidden'));
    closeSidebarBtn.addEventListener('click', () => sidebar.classList.add('hidden'));
    
    // Document Title editing
    documentTitle.addEventListener('input', triggerAutoSave);
    
    // Tab Switches
    tabWysiwyg.addEventListener('click', () => switchMode('wysiwyg'));
    tabMarkdown.addEventListener('click', () => switchMode('markdown'));
    tabSplit.addEventListener('click', () => switchMode('split'));
    
    // File inputs
    newDocBtn.addEventListener('click', () => {
      syncActiveContentToMemory();
      createDefaultDraft();
      showNotification('Created new document');
      if (window.innerWidth <= 900) {
        sidebar.classList.add('hidden');
      }
    });

    importBtn.addEventListener('click', () => fileInput.click());
    fileInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      
      const reader = new FileReader();
      reader.onload = (evt) => {
        const text = evt.target.result;
        const title = file.name.replace(/\.[^/.]+$/, "");
        
        // Load into memory
        const id = 'draft_' + Date.now();
        const importedDraft = {
          id: id,
          title: title,
          content: text,
          updatedAt: Date.now()
        };
        
        drafts.unshift(importedDraft);
        activeDraftId = id;
        saveDraftsToStorage();
        loadDraft(importedDraft);
        renderDraftsList();
        showNotification('File imported successfully!');
        if (window.innerWidth <= 900) {
          sidebar.classList.add('hidden');
        }
      };
      reader.readAsText(file);
      e.target.value = ''; // Reset
    });

    // Delete Draft click delegation
    draftsList.addEventListener('click', (e) => {
      const deleteBtn = e.target.closest('.delete-draft-btn');
      if (!deleteBtn) return;
      
      const id = deleteBtn.dataset.id;
      if (confirm('Are you sure you want to delete this draft?')) {
        drafts = drafts.filter(d => d.id !== id);
        
        if (activeDraftId === id) {
          if (drafts.length > 0) {
            activeDraftId = drafts[0].id;
            loadDraft(drafts[0]);
          } else {
            createDefaultDraft();
          }
        }
        
        saveDraftsToStorage();
        renderDraftsList();
        showNotification('Draft deleted');
      }
    });

    // Content Editor input listeners (Auto-saves)
    wysiwygEditor.addEventListener('input', () => {
      triggerAutoSave();
      updateStats();
    });
    
    // Checklist inputs trigger save when clicked in WYSIWYG
    wysiwygEditor.addEventListener('change', (e) => {
      if (e.target.tagName.toLowerCase() === 'input' && e.target.type === 'checkbox') {
        triggerAutoSave();
      }
    });

    markdownEditor.addEventListener('input', () => {
      triggerAutoSave();
      updateStats();
    });
    
    splitMarkdownEditor.addEventListener('input', () => {
      splitPreview.innerHTML = marked.parse(splitMarkdownEditor.value);
      triggerAutoSave();
      updateStats();
    });

    // Export Dropdown
    exportBtnTrigger.addEventListener('click', (e) => {
      e.stopPropagation();
      exportMenu.classList.toggle('show');
    });
    
    document.addEventListener('click', () => {
      exportMenu.classList.remove('show');
    });

    // Copying & Downloading exports
    document.getElementById('downloadMdBtn').addEventListener('click', () => {
      const content = getActiveMarkdown();
      const title = documentTitle.value || 'untitled';
      downloadFile(content, `${title}.md`, 'text/markdown');
    });

    document.getElementById('downloadHtmlBtn').addEventListener('click', () => {
      const content = getActiveMarkdown();
      const htmlContent = marked.parse(content);
      const title = documentTitle.value || 'untitled';
      
      const fullHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title}</title>
  <meta name="description" content="Generated by AtzarMD Editor">
  <style>
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      line-height: 1.6;
      max-width: 800px;
      margin: 40px auto;
      padding: 0 20px;
      color: #1e293b;
      background-color: #f8fafc;
    }
    h1, h2, h3, h4 { color: #0f172a; margin-top: 1.5em; margin-bottom: 0.5em; }
    h1 { border-bottom: 1px solid #e2e8f0; padding-bottom: 0.3em; }
    pre { background: #1e293b; color: #f8fafc; padding: 16px; border-radius: 8px; overflow-x: auto; font-family: monospace; }
    code { background: #e2e8f0; color: #0f172a; padding: 2px 4px; border-radius: 4px; font-family: monospace; font-size: 0.9em; }
    pre code { background: none; color: inherit; padding: 0; }
    blockquote { border-left: 4px solid #8b5cf6; padding-left: 16px; color: #475569; margin: 16px 0; font-style: italic; }
    table { width: 100%; border-collapse: collapse; margin: 20px 0; }
    table th, table td { border: 1px solid #cbd5e1; padding: 10px; text-align: left; }
    table th { background-color: #f1f5f9; }
    img { max-width: 100%; border-radius: 8px; }
  </style>
</head>
<body>
  ${htmlContent}
</body>
</html>`;

      downloadFile(fullHtml, `${title}.html`, 'text/html');
    });

    document.getElementById('copyMdBtn').addEventListener('click', () => {
      const content = getActiveMarkdown();
      navigator.clipboard.writeText(content).then(() => {
        showNotification('Markdown copied to clipboard!');
      });
    });

    document.getElementById('copyHtmlBtn').addEventListener('click', () => {
      const content = getActiveMarkdown();
      const htmlContent = marked.parse(content);
      navigator.clipboard.writeText(htmlContent).then(() => {
        showNotification('HTML structure copied to clipboard!');
      });
    });

    // --- TOOLBAR CLICKS BINDINGS ---
    
    // Undo
    document.getElementById('undoBtn').addEventListener('click', () => {
      if (activeMode === 'wysiwyg') {
        document.execCommand('undo');
      } else {
        const textarea = activeMode === 'markdown' ? markdownEditor : splitMarkdownEditor;
        textarea.focus();
        document.execCommand('undo'); // works in modern browsers
      }
    });
    
    // Redo
    document.getElementById('redoBtn').addEventListener('click', () => {
      if (activeMode === 'wysiwyg') {
        document.execCommand('redo');
      } else {
        const textarea = activeMode === 'markdown' ? markdownEditor : splitMarkdownEditor;
        textarea.focus();
        document.execCommand('redo');
      }
    });

    // Heading select dropdown
    document.getElementById('headingSelect').addEventListener('change', (e) => {
      const tag = e.target.value;
      if (activeMode === 'wysiwyg') {
        document.execCommand('formatBlock', false, tag);
      } else if (activeMode === 'markdown') {
        applyMarkdownHeading(tag, markdownEditor);
      } else if (activeMode === 'split') {
        applyMarkdownHeading(tag, splitMarkdownEditor);
      }
      e.target.value = 'p'; // Reset
    });

    // Bold
    document.getElementById('boldBtn').addEventListener('click', () => {
      if (activeMode === 'wysiwyg') {
        document.execCommand('bold');
      } else if (activeMode === 'markdown') {
        applyMarkdownFormat('bold', markdownEditor);
      } else if (activeMode === 'split') {
        applyMarkdownFormat('bold', splitMarkdownEditor);
      }
    });

    // Italic
    document.getElementById('italicBtn').addEventListener('click', () => {
      if (activeMode === 'wysiwyg') {
        document.execCommand('italic');
      } else if (activeMode === 'markdown') {
        applyMarkdownFormat('italic', markdownEditor);
      } else if (activeMode === 'split') {
        applyMarkdownFormat('italic', splitMarkdownEditor);
      }
    });

    // Underline
    document.getElementById('underlineBtn').addEventListener('click', () => {
      if (activeMode === 'wysiwyg') {
        document.execCommand('underline');
      } else if (activeMode === 'markdown') {
        applyMarkdownFormat('underline', markdownEditor);
      } else if (activeMode === 'split') {
        applyMarkdownFormat('underline', splitMarkdownEditor);
      }
    });

    // Strikethrough
    document.getElementById('strikeBtn').addEventListener('click', () => {
      if (activeMode === 'wysiwyg') {
        document.execCommand('strikeThrough');
      } else if (activeMode === 'markdown') {
        applyMarkdownFormat('strike', markdownEditor);
      } else if (activeMode === 'split') {
        applyMarkdownFormat('strike', splitMarkdownEditor);
      }
    });

    // Inline Code
    document.getElementById('codeInlineBtn').addEventListener('click', () => {
      if (activeMode === 'wysiwyg') {
        const sel = window.getSelection();
        if (sel.rangeCount) {
          const range = sel.getRangeAt(0);
          const text = range.toString() || 'code';
          range.deleteContents();
          const codeNode = document.createElement('code');
          codeNode.textContent = text;
          range.insertNode(codeNode);
        }
      } else if (activeMode === 'markdown') {
        applyMarkdownFormat('codeInline', markdownEditor);
      } else if (activeMode === 'split') {
        applyMarkdownFormat('codeInline', splitMarkdownEditor);
      }
    });

    // Bullet List
    document.getElementById('ulBtn').addEventListener('click', () => {
      if (activeMode === 'wysiwyg') {
        document.execCommand('insertUnorderedList');
      } else if (activeMode === 'markdown') {
        applyMarkdownFormat('ul', markdownEditor);
      } else if (activeMode === 'split') {
        applyMarkdownFormat('ul', splitMarkdownEditor);
      }
    });

    // Numbered List
    document.getElementById('olBtn').addEventListener('click', () => {
      if (activeMode === 'wysiwyg') {
        document.execCommand('insertOrderedList');
      } else if (activeMode === 'markdown') {
        applyMarkdownFormat('ol', markdownEditor);
      } else if (activeMode === 'split') {
        applyMarkdownFormat('ol', splitMarkdownEditor);
      }
    });

    // Checklist
    document.getElementById('taskListBtn').addEventListener('click', () => {
      if (activeMode === 'wysiwyg') {
        insertHTMLAtCursor('<ul class="task-list" style="list-style-type: none; padding-left: 10px;"><li class="task-list-item" style="display: flex; align-items: center; gap: 8px;"><input type="checkbox"> Checklist Task</li></ul>');
      } else if (activeMode === 'markdown') {
        applyMarkdownFormat('taskList', markdownEditor);
      } else if (activeMode === 'split') {
        applyMarkdownFormat('taskList', splitMarkdownEditor);
      }
    });

    // Blockquote
    document.getElementById('quoteBtn').addEventListener('click', () => {
      if (activeMode === 'wysiwyg') {
        document.execCommand('formatBlock', false, 'blockquote');
      } else if (activeMode === 'markdown') {
        applyMarkdownFormat('quote', markdownEditor);
      } else if (activeMode === 'split') {
        applyMarkdownFormat('quote', splitMarkdownEditor);
      }
    });

    // Code Block
    document.getElementById('codeBlockBtn').addEventListener('click', () => {
      if (activeMode === 'wysiwyg') {
        insertHTMLAtCursor('<pre><code class="language-javascript">// Code goes here</code></pre>');
      } else if (activeMode === 'markdown') {
        applyMarkdownFormat('codeBlock', markdownEditor);
      } else if (activeMode === 'split') {
        applyMarkdownFormat('codeBlock', splitMarkdownEditor);
      }
    });

    // Horizontal Rule
    document.getElementById('hrBtn').addEventListener('click', () => {
      if (activeMode === 'wysiwyg') {
        document.execCommand('insertHorizontalRule');
      } else if (activeMode === 'markdown') {
        applyMarkdownFormat('hr', markdownEditor);
      } else if (activeMode === 'split') {
        applyMarkdownFormat('hr', splitMarkdownEditor);
      }
    });

    // Alignment Buttons
    document.getElementById('alignLeftBtn').addEventListener('click', () => {
      if (activeMode === 'wysiwyg') {
        document.execCommand('justifyLeft');
      } else {
        showNotification('Align Left is only fully supported in Visual Editor');
      }
    });
    
    document.getElementById('alignCenterBtn').addEventListener('click', () => {
      if (activeMode === 'wysiwyg') {
        document.execCommand('justifyCenter');
      } else {
        showNotification('Align Center is only fully supported in Visual Editor');
      }
    });
    
    document.getElementById('alignRightBtn').addEventListener('click', () => {
      if (activeMode === 'wysiwyg') {
        document.execCommand('justifyRight');
      } else {
        showNotification('Align Right is only fully supported in Visual Editor');
      }
    });

    // Clear Formatting
    document.getElementById('clearFormatBtn').addEventListener('click', () => {
      if (activeMode === 'wysiwyg') {
        document.execCommand('removeFormat');
      } else {
        showNotification('Clear formatting is only supported in Visual Editor');
      }
    });

    // Modals trigger events
    document.getElementById('linkBtn').addEventListener('click', () => {
      // Prefill text selection if any
      const selText = getSelectionText();
      if (selText) {
        document.getElementById('linkText').value = selText;
      }
      openModal(linkModal);
    });

    document.getElementById('imageBtn').addEventListener('click', () => {
      openModal(imageModal);
    });

    document.getElementById('tableBtn').addEventListener('click', () => {
      openGridPickerSelection();
      openModal(tableModal);
    });

    iconPickerBtn.addEventListener('click', () => {
      openModal(iconModal);
    });

    // Close Modals buttons
    const closeModalButtons = document.querySelectorAll('.close-modal-btn, .cancel-modal-btn, .modal-backdrop');
    closeModalButtons.forEach(btn => {
      btn.addEventListener('click', (e) => {
        if (e.target === e.currentTarget || e.target.classList.contains('close-modal-btn') || e.target.classList.contains('cancel-modal-btn')) {
          closeAllModals();
        }
      });
    });

    // Submit actions inside Modals
    document.getElementById('insertLinkSubmit').addEventListener('click', () => {
      const text = document.getElementById('linkText').value || 'Link';
      const url = document.getElementById('linkUrl').value || 'https://';
      
      if (activeMode === 'wysiwyg') {
        insertHTMLAtCursor(`<a href="${url}">${text}</a>`);
      } else if (activeMode === 'markdown') {
        insertMarkdownLink(text, url, markdownEditor);
      } else if (activeMode === 'split') {
        insertMarkdownLink(text, url, splitMarkdownEditor);
      }
      closeAllModals();
    });

    document.getElementById('insertImageSubmit').addEventListener('click', () => {
      const alt = document.getElementById('imgAlt').value || 'Image';
      const url = document.getElementById('imgUrl').value || 'https://';
      
      if (activeMode === 'wysiwyg') {
        insertHTMLAtCursor(`<img src="${url}" alt="${alt}">`);
      } else if (activeMode === 'markdown') {
        insertMarkdownImage(alt, url, markdownEditor);
      } else if (activeMode === 'split') {
        insertMarkdownImage(alt, url, splitMarkdownEditor);
      }
      closeAllModals();
    });

    // Table Submit
    document.getElementById('insertTableSubmit').addEventListener('click', () => {
      const rows = parseInt(document.getElementById('tableRows').value) || 3;
      const cols = parseInt(document.getElementById('tableCols').value) || 3;
      
      if (activeMode === 'wysiwyg') {
        let tableHtml = '<table><thead><tr>';
        for (let i = 1; i <= cols; i++) {
          tableHtml += `<th>Header ${i}</th>`;
        }
        tableHtml += '</tr></thead><tbody>';
        for (let r = 1; r <= rows; r++) {
          tableHtml += '<tr>';
          for (let c = 1; c <= cols; c++) {
            tableHtml += `<td>Cell ${r},${c}</td>`;
          }
          tableHtml += '</tr>';
        }
        tableHtml += '</tbody></table>';
        insertHTMLAtCursor(tableHtml);
      } else if (activeMode === 'markdown') {
        insertMarkdownTable(rows, cols, markdownEditor);
      } else if (activeMode === 'split') {
        insertMarkdownTable(rows, cols, splitMarkdownEditor);
      }
      closeAllModals();
    });

    // Sync scroll in split mode
    splitMarkdownEditor.addEventListener('scroll', () => {
      if (isScrolling) return;
      isScrolling = true;
      const pct = splitMarkdownEditor.scrollTop / (splitMarkdownEditor.scrollHeight - splitMarkdownEditor.clientHeight);
      splitPreview.scrollTop = pct * (splitPreview.scrollHeight - splitPreview.clientHeight);
      setTimeout(() => isScrolling = false, 50);
    });

    splitPreview.addEventListener('scroll', () => {
      if (isScrolling) return;
      isScrolling = true;
      const pct = splitPreview.scrollTop / (splitPreview.scrollHeight - splitPreview.clientHeight);
      splitMarkdownEditor.scrollTop = pct * (splitMarkdownEditor.scrollHeight - splitMarkdownEditor.clientHeight);
      setTimeout(() => isScrolling = false, 50);
    });

    // --- KEYBOARD SHORTCUTS ---
    window.addEventListener('keydown', (e) => {
      // Ctrl+S: Manual Draft Save
      if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        e.preventDefault();
        saveCurrentDraft();
        showNotification('Saved to LocalStorage');
      }
      
      // Ctrl+B: Bold
      if ((e.ctrlKey || e.metaKey) && e.key === 'b') {
        e.preventDefault();
        document.getElementById('boldBtn').click();
      }
      
      // Ctrl+I: Italic
      if ((e.ctrlKey || e.metaKey) && e.key === 'i') {
        e.preventDefault();
        document.getElementById('italicBtn').click();
      }
      
      // Ctrl+U: Underline
      if ((e.ctrlKey || e.metaKey) && e.key === 'u') {
        e.preventDefault();
        document.getElementById('underlineBtn').click();
      }
    });
  }

  // --- HELPER UTILITIES ---
  
  function getSelectionText() {
    if (activeMode === 'wysiwyg') {
      return window.getSelection().toString();
    } else {
      const textarea = activeMode === 'markdown' ? markdownEditor : splitMarkdownEditor;
      return textarea.value.substring(textarea.selectionStart, textarea.selectionEnd);
    }
  }

  function openGridPickerSelection() {
    updateGridSelection(3, 3);
  }

  function insertMarkdownLink(text, url, textarea) {
    textarea.focus();
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const currentText = textarea.value;
    const insertion = `[${text}](${url})`;
    
    textarea.value = currentText.substring(0, start) + insertion + currentText.substring(end);
    textarea.selectionStart = start + insertion.length;
    textarea.selectionEnd = start + insertion.length;
    
    if (activeMode === 'split') {
      splitPreview.innerHTML = marked.parse(splitMarkdownEditor.value);
    }
    triggerAutoSave();
    updateStats();
  }

  function insertMarkdownImage(alt, url, textarea) {
    textarea.focus();
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const currentText = textarea.value;
    const insertion = `![${alt}](${url})`;
    
    textarea.value = currentText.substring(0, start) + insertion + currentText.substring(end);
    textarea.selectionStart = start + insertion.length;
    textarea.selectionEnd = start + insertion.length;
    
    if (activeMode === 'split') {
      splitPreview.innerHTML = marked.parse(splitMarkdownEditor.value);
    }
    triggerAutoSave();
    updateStats();
  }

  function insertMarkdownTable(rows, cols, textarea) {
    textarea.focus();
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const currentText = textarea.value;
    
    let insertion = '\n';
    // Header
    insertion += '|';
    for (let c = 1; c <= cols; c++) insertion += ` Header ${c} |`;
    insertion += '\n|';
    // Divider
    for (let c = 1; c <= cols; c++) insertion += ' --- |';
    insertion += '\n';
    // Cells
    for (let r = 1; r <= rows; r++) {
      insertion += '|';
      for (let c = 1; c <= cols; c++) insertion += ` Cell ${r},${c} |`;
      insertion += '\n';
    }
    insertion += '\n';
    
    textarea.value = currentText.substring(0, start) + insertion + currentText.substring(end);
    textarea.selectionStart = start + insertion.length;
    textarea.selectionEnd = start + insertion.length;
    
    if (activeMode === 'split') {
      splitPreview.innerHTML = marked.parse(splitMarkdownEditor.value);
    }
    triggerAutoSave();
    updateStats();
  }

  function downloadFile(content, filename, contentType) {
    const a = document.createElement("a");
    const file = new Blob([content], { type: contentType });
    a.href = URL.createObjectURL(file);
    a.download = filename;
    a.click();
    URL.revokeObjectURL(a.href);
    showNotification(`Successfully exported: ${filename}`);
  }

  function updateStats() {
    const content = getActiveMarkdown();
    const chars = content.length;
    const wordArr = content.trim().split(/\s+/).filter(w => w.length > 0);
    const words = wordArr.length;
    const readTime = Math.max(1, Math.ceil(words / 200));
    
    document.getElementById('wordCount').textContent = words;
    document.getElementById('charCount').textContent = chars;
    document.getElementById('readTime').textContent = readTime;
  }

  function showNotification(message) {
    systemStatus.textContent = message;
    systemStatus.style.color = 'var(--accent)';
    setTimeout(() => {
      systemStatus.textContent = 'Ready';
      systemStatus.style.color = 'var(--text-secondary)';
    }, 3000);
  }

  function escapeHTML(str) {
    return str.replace(/[&<>'"]/g, 
      tag => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        "'": '&#39;',
        '"': '&quot;'
      }[tag] || tag)
    );
  }



  function initEmojiPicker() {
    for (const [category, emojis] of Object.entries(emojiCategories)) {
      const grid = document.getElementById(`category-${category}`);
      if (!grid) continue;
      grid.innerHTML = '';
      
      emojis.forEach(emoji => {
        const item = document.createElement('div');
        item.classList.add('icon-item');
        item.textContent = emoji;
        
        item.addEventListener('click', () => {
          insertIcon(emoji);
        });
        
        grid.appendChild(item);
      });
    }

    // Bind tab switching
    const tabBtns = document.querySelectorAll('.icon-tab-btn');
    const grids = document.querySelectorAll('.icon-grid');
    
    tabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        tabBtns.forEach(b => b.classList.remove('active'));
        grids.forEach(g => g.classList.remove('active'));
        
        btn.classList.add('active');
        const category = btn.dataset.category;
        document.getElementById(`category-${category}`).classList.add('active');
      });
    });
  }

  function insertIcon(emoji) {
    if (activeMode === 'wysiwyg') {
      insertHTMLAtCursor(emoji);
    } else if (activeMode === 'markdown') {
      insertTextAtCursor(markdownEditor, emoji);
    } else if (activeMode === 'split') {
      insertTextAtCursor(splitMarkdownEditor, emoji);
    }
    closeAllModals();
  }

  function insertTextAtCursor(textarea, text) {
    textarea.focus();
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const currentText = textarea.value;
    
    textarea.value = currentText.substring(0, start) + text + currentText.substring(end);
    textarea.selectionStart = start + text.length;
    textarea.selectionEnd = start + text.length;
    
    if (activeMode === 'split') {
      splitPreview.innerHTML = marked.parse(splitMarkdownEditor.value);
    }
    triggerAutoSave();
    updateStats();
  }
});
