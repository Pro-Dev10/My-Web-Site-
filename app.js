/* app.js for "ورقة" — multi-language + library + preview + theme + logo animation */

/* -------------------------
   i18n: translations for UI (10 languages)
   codes: ar, en, es, fr, zh, ja, de, ru, pt, hi
   ------------------------- */
const TRANSLATIONS = {
  ar: {
    createTitle: 'أنشئ تطبيقاً',
    createSubtitle: 'اكتب وصفاً سريعاً أو ألصق كود HTML',
    labelAppName: 'اسم التطبيق',
    labelDesc: 'وصف قصير (لتوليد سريع)',
    btnGenerate: '✨ توليد سريع',
    btnLoadTemplate: 'قالب فارغ',
    labelEditor: 'محرّر الكود (HTML)',
    btnPreview: '▶ معاينة',
    btnSave: '💾 حفظ',
    btnDownload: '⬇ تنزيل',
    libraryTitle: 'مكتبتي',
    librarySubtitle: 'التطبيقات المحفوظة محليًا',
    searchPlaceholder: '🔍 ابحث عن تطبيق...',
    viewerEmpty: 'الورقة — لا يوجد تطبيق محمّل',
    viewerHint: 'اختر تطبيقاً من المكتبة أو أنشئ واحداً الآن',
    allowScripts: 'سماح سكربت',
    runShell: 'العودة إلى الورقة',
    clearLibrary: '🗑 مسح المكتبة',
    editTitle: 'تعديل التطبيق',
    editSave: '💾 حفظ',
    editCancel: 'إلغاء',
    logReady: 'ورقة جاهزة — ابدأ الإبداع!',
    overlayScriptsDisabled: 'تم تعطيل السكربتات — لتفعيل، فعّل خيار "سماح سكربت".',
    themeToggleTitle: 'تبديل الوضع (ليلي/نهاري)'
  },
  en: {
    createTitle: 'Create App',
    createSubtitle: 'Write a short description or paste HTML code',
    labelAppName: 'App Name',
    labelDesc: 'Short description (quick generate)',
    btnGenerate: '✨ Quick generate',
    btnLoadTemplate: 'Empty template',
    labelEditor: 'Code editor (HTML)',
    btnPreview: '▶ Preview',
    btnSave: '💾 Save',
    btnDownload: '⬇ Download',
    libraryTitle: 'My Library',
    librarySubtitle: 'Apps saved locally',
    searchPlaceholder: '🔍 Search apps...',
    viewerEmpty: 'Paper — no app loaded',
    viewerHint: 'Pick an app from library or create one now',
    allowScripts: 'Allow scripts',
    runShell: 'Back to Paper',
    clearLibrary: '🗑 Clear library',
    editTitle: 'Edit App',
    editSave: '💾 Save',
    editCancel: 'Cancel',
    logReady: 'Paper ready — start creating!',
    overlayScriptsDisabled: 'Scripts are disabled — enable "Allow scripts" to run them.',
    themeToggleTitle: 'Toggle theme (dark/light)'
  },
  es: {
    createTitle: 'Crear Aplicación',
    createSubtitle: 'Escribe una breve descripción o pega código HTML',
    labelAppName: 'Nombre',
    labelDesc: 'Descripción breve (generar rápido)',
    btnGenerate: '✨ Generar rápido',
    btnLoadTemplate: 'Plantilla vacía',
    labelEditor: 'Editor de código (HTML)',
    btnPreview: '▶ Vista previa',
    btnSave: '💾 Guardar',
    btnDownload: '⬇ Descargar',
    libraryTitle: 'Mi biblioteca',
    librarySubtitle: 'Apps guardadas localmente',
    searchPlaceholder: '🔍 Buscar aplicaciones...',
    viewerEmpty: 'Paper — ninguna app cargada',
    viewerHint: 'Selecciona o crea una aplicación',
    allowScripts: 'Permitir scripts',
    runShell: 'Volver a Paper',
    clearLibrary: '🗑 Limpiar biblioteca',
    editTitle: 'Editar App',
    editSave: '💾 Guardar',
    editCancel: 'Cancelar',
    logReady: 'Paper lista — empieza a crear!',
    overlayScriptsDisabled: 'Los scripts están deshabilitados — activa "Permitir scripts".',
    themeToggleTitle: 'Cambiar tema (oscuro/claro)'
  },
  fr: {
    createTitle: 'Créer une appli',
    createSubtitle: 'Écrivez une courte description ou collez le HTML',
    labelAppName: 'Nom',
    labelDesc: 'Description courte (générer)',
    btnGenerate: '✨ Générer',
    btnLoadTemplate: 'Modèle vide',
    labelEditor: 'Éditeur (HTML)',
    btnPreview: '▶ Prévisualiser',
    btnSave: '💾 Enregistrer',
    btnDownload: '⬇ Télécharger',
    libraryTitle: 'Ma bibliothèque',
    librarySubtitle: 'Apps sauvegardées localement',
    searchPlaceholder: '🔍 Rechercher...',
    viewerEmpty: 'Paper — aucune appli chargée',
    viewerHint: 'Choisissez ou créez une appli',
    allowScripts: 'Autoriser scripts',
    runShell: 'Retour à Paper',
    clearLibrary: '🗑 Vider bibliothèque',
    editTitle: 'Modifier l\'appli',
    editSave: '💾 Enregistrer',
    editCancel: 'Annuler',
    logReady: 'Paper prête — commencez à créer!',
    overlayScriptsDisabled: 'Les scripts sont désactivés — activez "Autoriser scripts".',
    themeToggleTitle: 'Basculer thème (sombre/clair)'
  },
  zh: {
    createTitle: '创建应用',
    createSubtitle: '写简短描述或粘贴 HTML 代码',
    labelAppName: '应用名称',
    labelDesc: '简短描述（快速生成）',
    btnGenerate: '✨ 快速生成',
    btnLoadTemplate: '空模板',
    labelEditor: '代码编辑器 (HTML)',
    btnPreview: '▶ 预览',
    btnSave: '💾 保存',
    btnDownload: '⬇ 下载',
    libraryTitle: '我的库',
    librarySubtitle: '本地保存的应用',
    searchPlaceholder: '🔍 搜索应用...',
    viewerEmpty: 'Paper — 未加载应用',
    viewerHint: '从库中选择或创建一个应用',
    allowScripts: '允许脚本',
    runShell: '返回 Paper',
    clearLibrary: '🗑 清空库',
    editTitle: '编辑应用',
    editSave: '💾 保存',
    editCancel: '取消',
    logReady: 'Paper 已就绪 — 开始创作!',
    overlayScriptsDisabled: '脚本已禁用 — 启用“允许脚本”以运行。',
    themeToggleTitle: '切换主题（深色/浅色）'
  },
  ja: {
    createTitle: 'アプリを作成',
    createSubtitle: '短い説明を書くかHTMLを貼り付けてください',
    labelAppName: 'アプリ名',
    labelDesc: '短い説明（クイック生成）',
    btnGenerate: '✨ 生成',
    btnLoadTemplate: '空テンプレート',
    labelEditor: 'コードエディタ (HTML)',
    btnPreview: '▶ プレビュー',
    btnSave: '💾 保存',
    btnDownload: '⬇ ダウンロード',
    libraryTitle: 'ライブラリ',
    librarySubtitle: 'ローカルに保存されたアプリ',
    searchPlaceholder: '🔍 アプリを検索...',
    viewerEmpty: 'Paper — アプリ未読み込み',
    viewerHint: 'ライブラリから選択または作成してください',
    allowScripts: 'スクリプトを許可',
    runShell: 'Paper に戻る',
    clearLibrary: '🗑 ライブラリを消去',
    editTitle: 'アプリを編集',
    editSave: '💾 保存',
    editCancel: 'キャンセル',
    logReady: 'Paper 準備完了 — 作成を開始！',
    overlayScriptsDisabled: 'スクリプトは無効です — "スクリプトを許可" を有効にしてください。',
    themeToggleTitle: 'テーマ切替（ダーク/ライト）'
  },
  de: {
    createTitle: 'App erstellen',
    createSubtitle: 'Kurze Beschreibung schreiben oder HTML einfügen',
    labelAppName: 'Name',
    labelDesc: 'Kurze Beschreibung (schnell generieren)',
    btnGenerate: '✨ Schnell generieren',
    btnLoadTemplate: 'Leeres Template',
    labelEditor: 'Code-Editor (HTML)',
    btnPreview: '▶ Vorschau',
    btnSave: '💾 Speichern',
    btnDownload: '⬇ Herunterladen',
    libraryTitle: 'Meine Bibliothek',
    librarySubtitle: 'Lokal gespeicherte Apps',
    searchPlaceholder: '🔍 Apps suchen...',
    viewerEmpty: 'Paper — keine App geladen',
    viewerHint: 'Wähle eine App oder erstelle eine',
    allowScripts: 'Skripte erlauben',
    runShell: 'Zurück zu Paper',
    clearLibrary: '🗑 Bibliothek leeren',
    editTitle: 'App bearbeiten',
    editSave: '💾 Speichern',
    editCancel: 'Abbrechen',
    logReady: 'Paper bereit — los geht\'s!',
    overlayScriptsDisabled: 'Skripte sind deaktiviert — aktiviere "Skripte erlauben".',
    themeToggleTitle: 'Thema wechseln (dunkel/hell)'
  },
  ru: {
    createTitle: 'Создать приложение',
    createSubtitle: 'Напишите описание или вставьте HTML',
    labelAppName: 'Имя приложения',
    labelDesc: 'Короткое описание (быстрая генерация)',
    btnGenerate: '✨ Быстро создать',
    btnLoadTemplate: 'Пустой шаблон',
    labelEditor: 'Редактор кода (HTML)',
    btnPreview: '▶ Предпросмотр',
    btnSave: '💾 Сохранить',
    btnDownload: '⬇ Скачать',
    libraryTitle: 'Моя библиотека',
    librarySubtitle: 'Приложения, сохранённые локально',
    searchPlaceholder: '🔍 Поиск приложений...',
    viewerEmpty: 'Paper — приложение не загружено',
    viewerHint: 'Выберите приложение или создайте новое',
    allowScripts: 'Разрешить скрипты',
    runShell: 'Вернуться в Paper',
    clearLibrary: '🗑 Очистить библиотеку',
    editTitle: 'Редактировать приложение',
    editSave: '💾 Сохранить',
    editCancel: 'Отмена',
    logReady: 'Paper готов — начинайте творить!',
    overlayScriptsDisabled: 'Скрипты отключены — включите "Разрешить скрипты".',
    themeToggleTitle: 'Переключить тему (тёмная/светлая)'
  },
  pt: {
    createTitle: 'Criar App',
    createSubtitle: 'Escreva uma descrição curta ou cole HTML',
    labelAppName: 'Nome do App',
    labelDesc: 'Descrição curta (gerar rápido)',
    btnGenerate: '✨ Gerar rápido',
    btnLoadTemplate: 'Template vazio',
    labelEditor: 'Editor de código (HTML)',
    btnPreview: '▶ Pré-visualizar',
    btnSave: '💾 Salvar',
    btnDownload: '⬇ Baixar',
    libraryTitle: 'Minha biblioteca',
    librarySubtitle: 'Apps salvos localmente',
    searchPlaceholder: '🔍 Buscar apps...',
    viewerEmpty: 'Paper — nenhum app carregado',
    viewerHint: 'Escolha ou crie um app',
    allowScripts: 'Permitir scripts',
    runShell: 'Voltar ao Paper',
    clearLibrary: '🗑 Limpar biblioteca',
    editTitle: 'Editar App',
    editSave: '💾 Salvar',
    editCancel: 'Cancelar',
    logReady: 'Paper pronto — comece a criar!',
    overlayScriptsDisabled: 'Scripts desativados — habilite "Permitir scripts".',
    themeToggleTitle: 'Alternar tema (escuro/claro)'
  },
  hi: {
    createTitle: 'ऐप बनाएं',
    createSubtitle: 'संक्षिप्त विवरण लिखें या HTML पेस्ट करें',
    labelAppName: 'ऐप नाम',
    labelDesc: 'संक्षिप्त विवरण (त्वरित जनरेट)',
    btnGenerate: '✨ त्वरित जनरेट',
    btnLoadTemplate: 'खाली टेम्पलेट',
    labelEditor: 'कोड संपादक (HTML)',
    btnPreview: '▶ पूर्वावलोकन',
    btnSave: '💾 सहेजें',
    btnDownload: '⬇ डाउनलोड',
    libraryTitle: 'मेरी लाइब्रेरी',
    librarySubtitle: 'लोकली सेव्ड ऐप्स',
    searchPlaceholder: '🔍 ऐप खोजें...',
    viewerEmpty: 'Paper — कोई ऐप लोड नहीं हुआ',
    viewerHint: 'लाइब्रेरी से चुनें या बनाएं',
    allowScripts: 'स्क्रिप्ट अनुमति दें',
    runShell: 'Paper पर वापस जाएँ',
    clearLibrary: '🗑 लाइब्रेरी साफ़ करें',
    editTitle: 'ऐप संपादित करें',
    editSave: '💾 सहेजें',
    editCancel: 'रद्द करें',
    logReady: 'Paper तैयार — बनाना शुरू करें!',
    overlayScriptsDisabled: 'स्क्रिप्ट अक्षम हैं — चलाने के लिए "स्क्रिप्ट अनुमति दें" सक्षम करें।',
    themeToggleTitle: 'थीम बदलें (डार्क/लाइट)'
  }
};

/* -------------------------
   DOM helpers & state
   ------------------------- */
const $ = id => document.getElementById(id);
const LANG_SELECT = $('langSelect');
const ALLOW_CHECK = $('allowScripts');
const THEME_TOGGLE = $('themeToggle');
const LOG = $('logArea');

const EDIT_MODAL = $('editModal');
const EDIT_NAME = $('editName');
const EDIT_CODE = $('editCode');
const SAVE_EDIT = $('saveEdit');
const CANCEL_EDIT = $('cancelEdit');

const LIB_KEY = 'waraqa_apps_v1'; // "waraqa" = ورقة
let editingId = null;
let currentLang = 'ar'; // default
const SUPPORTED = ['ar','en','es','fr','zh','ja','de','ru','pt','hi'];

/* ---------- i18n utils ---------- */
function detectLanguage(){
  const nav = navigator.language || navigator.userLanguage || 'ar';
  const short = nav.slice(0,2).toLowerCase();
  return SUPPORTED.includes(short) ? short : 'en';
}
function populateLangSelect(){
  const names = { ar:'العربية', en:'English', es:'Español', fr:'Français', zh:'中文', ja:'日本語', de:'Deutsch', ru:'Русский', pt:'Português', hi:'हिन्दी' };
  LANG_SELECT.innerHTML = SUPPORTED.map(c=>`<option value="${c}">${names[c]||c}</option>`).join('');
}
function t(key){
  const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
  return dict[key] || '';
}
function applyTranslations(){
  document.getElementById('createTitle').textContent = t('createTitle');
  document.getElementById('createSubtitle').textContent = t('createSubtitle');
  document.getElementById('labelAppName').textContent = t('labelAppName');
  document.getElementById('labelDesc').textContent = t('labelDesc');
  document.getElementById('btnGenerate').textContent = t('btnGenerate');
  document.getElementById('btnLoadTemplate').textContent = t('btnLoadTemplate');
  document.getElementById('labelEditor').textContent = t('labelEditor');
  document.getElementById('btnPreview').textContent = t('btnPreview');
  document.getElementById('btnSave').textContent = t('btnSave');
  document.getElementById('btnDownload').textContent = t('btnDownload');
  document.getElementById('libraryTitle').textContent = t('libraryTitle');
  document.getElementById('librarySubtitle').textContent = t('librarySubtitle');
  $('searchInput').placeholder = t('searchPlaceholder');
  $('viewerTitle').textContent = t('viewerEmpty');
  $('viewerSubtitle').textContent = t('viewerHint');
  $('allowLabel').textContent = t('allowScripts');
  $('btnRunShell').textContent = t('runShell');
  $('btnClearLibrary').textContent = t('clearLibrary');
  $('editTitle').textContent = t('editTitle');
  SAVE_EDIT.textContent = t('editSave');
  CANCEL_EDIT.textContent = t('editCancel');
  $('logSummary').textContent = t('logReady');
  $('iframeOverlay').textContent = t('overlayScriptsDisabled');
  THEME_TOGGLE.title = t('themeToggleTitle');

  // direction
  if(currentLang === 'ar') {
    document.documentElement.dir = 'rtl';
  } else {
    document.documentElement.dir = 'ltr';
  }
}

/* -------------------------
   Library (localStorage)
   ------------------------- */
function uid(){ return Date.now().toString(36) + Math.random().toString(36).slice(2,8); }
function getLibrary(){ try{ return JSON.parse(localStorage.getItem(LIB_KEY) || '[]'); }catch(e){ return []; } }
function saveLibrary(arr){ localStorage.setItem(LIB_KEY, JSON.stringify(arr)); }

function addAppToLibrary(name, html){
  const arr = getLibrary();
  const item = { id: uid(), name: name || `تطبيق ${arr.length+1}`, html, createdAt: new Date().toISOString() };
  arr.push(item);
  saveLibrary(arr);
  renderLibrary();
  log(`حفظ التطبيق: ${item.name}`);
}

function updateAppInLibrary(id, name, html){
  const arr = getLibrary();
  const idx = arr.findIndex(a=>a.id===id);
  if(idx===-1) return;
  arr[idx].name = name;
  arr[idx].html = html;
  saveLibrary(arr);
  renderLibrary();
  log(`تحديث التطبيق: ${name}`);
}
function deleteAppFromLibrary(id){
  if(!confirm('هل تريد حذف هذا التطبيق نهائياً؟')) return;
  let arr = getLibrary();
  arr = arr.filter(a=>a.id!==id);
  saveLibrary(arr);
  renderLibrary();
  log('تم حذف التطبيق');
}

/* render list */
function renderLibrary(filter=''){
  const list = getLibrary().slice().reverse();
  const out = [];
  const q = (filter||'').trim().toLowerCase();
  const container = $('appList');
  container.innerHTML = '';
  list.forEach(item=>{
    if(q && !item.name.toLowerCase().includes(q) && !item.html.toLowerCase().includes(q)) return;
    const node = document.createElement('div');
    node.className = 'app-item';
    node.innerHTML = `
      <div class="meta">
        <strong>${escapeHtml(item.name)}</strong>
        <small>${new Date(item.createdAt).toLocaleString()}</small>
      </div>
      <div class="actions">
        <button class="open">${t('btnPreview')}</button>
        <button class="edit">✏</button>
        <button class="del">🗑</button>
      </div>
    `;
    node.querySelector('.open').addEventListener('click', ()=> openApp(item));
    node.querySelector('.edit').addEventListener('click', ()=> openEdit(item));
    node.querySelector('.del').addEventListener('click', ()=> deleteAppFromLibrary(item.id));
    container.appendChild(node);
  });
  if(!container.firstChild) container.innerHTML = `<p style="color:var(--muted)">${t('librarySubtitle')}</p>`;
}

/* -------------------------
   Preview & iframe handling
   ------------------------- */
function openApp(app){
  const allow = ALLOW_CHECK.checked;
  if(allow){
    $('appFrame').sandbox = "allow-scripts allow-forms allow-same-origin";
    $('iframeOverlay').classList.add('hidden');
  } else {
    $('appFrame').sandbox = "allow-forms";
    $('iframeOverlay').classList.remove('hidden');
  }

  let html = app.html || '';
  if(!/^\s*<!doctype|<html/i.test(html)){
    html = `<!doctype html><html lang="${currentLang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>body{font-family:system-ui;padding:14px}</style></head><body>${html}</body></html>`;
  }
  try{ if($('appFrame').src && $('appFrame').src.startsWith('blob:')) URL.revokeObjectURL($('appFrame').src); }catch(e){}
  const blob = new Blob([html], { type:'text/html' });
  $('appFrame').src = URL.createObjectURL(blob);
  $('viewerTitle').textContent = app.name;
  $('viewerSubtitle').textContent = `${t('librarySubtitle')} — ${new Date(app.createdAt).toLocaleString()}`;
  log(`فتح التطبيق: ${app.name}`);
}

/* -------------------------
   Editor actions & buttons
   ------------------------- */
function $(id){ return document.getElementById(id); }
const CODE = $('codeEditor');
const NAME = $('uiAppName');
const DESC = $('uiAppDesc');
const PREVIEW_BTN = $('btnPreview');
const SAVE_BTN = $('btnSave');
const DOWNLOAD_BTN = $('btnDownload');
const GENERATE_BTN = $('btnGenerate');
const LOAD_TEMPLATE_BTN = $('btnLoadTemplate');
const SEARCH = $('searchInput');
const THEME_BTN = $('themeToggle');

PREVIEW_BTN.addEventListener('click', ()=>{
  const c = CODE.value.trim();
  if(!c) { alert('لا يوجد كود للمعاينة'); return; }
  const tmp = { id:'tmp', name: NAME.value || 'معاينة', html: c, createdAt: new Date().toISOString() };
  openApp(tmp);
});

SAVE_BTN.addEventListener('click', ()=>{
  const c = CODE.value;
  const n = NAME.value.trim() || 'تطبيق غير مسمى';
  if(!c){ alert('لا يمكنك حفظ تطبيق فارغ'); return; }
  addAppToLibrary(n, c);
});

DOWNLOAD_BTN.addEventListener('click', ()=>{
  const html = CODE.value || '';
  if(!html){ alert('لا يوجد كود للتنزيل'); return; }
  let full = html;
  if(!/^\s*<!doctype|<html/i.test(html)){
    full = `<!doctype html><html lang="${currentLang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>body{font-family:system-ui;padding:12px}</style></head><body>${html}</body></html>`;
  }
  const blob = new Blob([full], { type:'text/html' });
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = (NAME.value.trim() || 'app') + '.html'; document.body.appendChild(a); a.click(); a.remove();
  log('تم تنزيل التطبيق');
});

/* quick generator (no GPT) */
GENERATE_BTN.addEventListener('click', ()=>{
  const desc = (DESC.value||'').trim().toLowerCase();
  const nm = NAME.value.trim() || '';
  if(!desc){ alert('اكتب وصفًا موجزًا لتوليد قالب سريع'); return; }
  let html = '';
  if(/مذك|ملاح|note/.test(desc)){
    html = `<h1>${escapeHtml(nm||'مفكرتي')}</h1><textarea style="width:100%;height:60vh;padding:8px;border-radius:8px;border:1px solid #ddd" placeholder="اكتب هنا..." id="notesArea"></textarea><div style="margin-top:8px"><button onclick="localStorage.setItem('maple_notes_demo', document.getElementById('notesArea').value)">حفظ</button></div>`;
  } else if(/مهام|todo|قائمة/.test(desc)){
    html = `<h1>${escapeHtml(nm||'قائمة مهام')}</h1><input id="taskInput" placeholder="اكتب مهمة..."> <button id="addBtn">أضف</button><ul id="list"></ul><script>const KEY='maple_todo_demo';function render(){const arr=JSON.parse(localStorage.getItem(KEY)||'[]');const ul=document.getElementById('list');ul.innerHTML='';arr.forEach((it,i)=>{const li=document.createElement('li');li.textContent=it;const b=document.createElement('button');b.textContent='حذف';b.style.marginLeft='8px';b.onclick=()=>{arr.splice(i,1);localStorage.setItem(KEY,JSON.stringify(arr));render();};li.appendChild(b);ul.appendChild(li);});}document.getElementById('addBtn').addEventListener('click',()=>{const v=document.getElementById('taskInput').value.trim();if(!v)return;const arr=JSON.parse(localStorage.getItem(KEY)||'[]');arr.push(v);localStorage.setItem(KEY,JSON.stringify(arr));document.getElementById('taskInput').value='';render();});render();</script>`;
  } else if(/حاسب|آلة/.test(desc)){
    html = `<h1>${escapeHtml(nm||'آلة حاسبة')}</h1><input id="a" type="number" placeholder="الرقم الأول"> <input id="b" type="number" placeholder="الرقم الثاني"><div style="margin-top:8px"><button onclick="document.getElementById('res').textContent=(+document.getElementById('a').value||0)+(+document.getElementById('b').value||0)">جمع</button></div><div id="res"></div>`;
  } else {
    html = `<h1>${escapeHtml(nm||'تطبيقي')}</h1><p>${escapeHtml(desc)}</p><p>تم إنشاء هذا القالب سريعًا عبر مولّد ورقة المحلي.</p>`;
  }
  CODE.value = html;
  log('تم إنشاء قالب سريع من الوصف');
});

/* load empty template */
LOAD_TEMPLATE_BTN.addEventListener('click', ()=>{
  CODE.value = `<h1>مرحبًا بـ ورقة</h1>\n<p>اكتب HTML لتطبيقك هنا. يمكنك إضافة &lt;script&gt; و&lt;style&gt; إن رغبت.</p>`;
  log('تم تحميل قالب فارغ');
});

/* edit modal */
function openEdit(item){
  editingId = item.id;
  EDIT_NAME.value = item.name;
  EDIT_CODE.value = item.html;
  EDIT_MODAL_SHOW(true);
}
function EDIT_MODAL_SHOW(show){
  const el = $('editModal');
  if(show){ el.classList.add('show'); el.setAttribute('aria-hidden','false'); }
  else { el.classList.remove('show'); el.setAttribute('aria-hidden','true'); }
}
SAVE_EDIT.addEventListener('click', ()=>{
  const nm = EDIT_NAME.value.trim() || 'بدون اسم';
  const code = EDIT_CODE.value || '';
  if(!code){ alert('الكود فارغ'); return; }
  updateAppInLibrary(editingId, nm, code);
  EDIT_MODAL_SHOW(false);
  editingId = null;
});
CANCEL_EDIT.addEventListener('click', ()=> { EDIT_MODAL_SHOW(false); editingId = null; });

/* search */
SEARCH.addEventListener('input', (e)=> renderLibrary(e.target.value));

/* clear library */
$('btnClearLibrary').addEventListener('click', ()=>{
  if(confirm('هل تريد حذف كل التطبيقات في المكتبة؟')){ localStorage.removeItem(LIB_KEY); renderLibrary(); log('تم مسح المكتبة'); }
});

/* theme toggle: auto detect & manual */
function applySystemTheme(){
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  if(prefersDark) document.body.classList.remove('light-mode'); else document.body.classList.add('light-mode');
}
applySystemTheme();
window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', applySystemTheme);

THEME_BTN.addEventListener('click', ()=>{
  // toggle manual override
  if(document.body.classList.contains('light-mode')) document.body.classList.remove('light-mode');
  else document.body.classList.add('light-mode');
  log('تم تبديل الوضع');
});

/* language */
populateLangSelect();
currentLang = detectLanguage();
LANG_SELECT.value = currentLang;
applyTranslations();
LANG_SELECT.addEventListener('change', (e)=>{
  currentLang = e.target.value;
  applyTranslations();
  renderLibrary();
});

/* allow scripts overlay */
ALLOW_CHECK.addEventListener('change', ()=>{
  if(ALLOW_CHECK.checked) $('iframeOverlay').classList.add('hidden'); else $('iframeOverlay').classList.remove('hidden');
});

/* run shell (clear viewer) */
$('btnRunShell').addEventListener('click', ()=>{
  try{ if($('appFrame').src && $('appFrame').src.startsWith('blob:')) URL.revokeObjectURL($('appFrame').src); }catch(e){}
  $('appFrame').removeAttribute('sandbox');
  $('appFrame').srcdoc = `<div style="font-family:system-ui;padding:18px">${t('viewerHint')}</div>`;
  $('viewerTitle').textContent = t('viewerEmpty');
  $('viewerSubtitle').textContent = t('viewerHint');
  log('العودة إلى الورقة');
});

/* initial */
setTimeout(()=>{ renderLibrary(); $('btnRunShell').click(); log(t('logReady')); }, 80);

/* helpers */
function escapeHtml(s){ if(!s) return ''; return String(s).replace(/[&<>"']/g, c=> ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function log(...m){ const t = new Date().toLocaleTimeString(); LOG.textContent = `[${t}] ${m.join(' ')}\n` + LOG.textContent; }
