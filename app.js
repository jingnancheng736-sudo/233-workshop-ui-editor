const BOARD = { width: 720, height: 450 };
const seed = [
  { id: 'screen', type: 'frame', name: '游戏界面 · 林间营地', x: 0, y: 0, w: 720, h: 450, rotation: 0, fill: '#BBD8C4', parent: null, visible: true, locked: false, outline: false },
  { id: 'scene-layer', type: 'frame', name: '场景层', x: 0, y: 0, w: 720, h: 450, rotation: 0, fill: 'transparent', parent: 'screen', visible: true, locked: false, outline: false },
  { id: 'environment-group', type: 'frame', name: '场景环境与角色', x: 0, y: 0, w: 720, h: 450, rotation: 0, fill: 'transparent', parent: 'scene-layer', visible: true, locked: false, outline: false },
  { id: 'scene-background', type: 'frame', name: '林间场景', x: 0, y: 0, w: 720, h: 450, rotation: 0, fill: '#BBD8C4', parent: 'environment-group', visible: true, locked: false, outline: false },
  { id: 'far-hill', type: 'shape', name: '远景山峦', x: 12, y: 146, w: 342, h: 202, rotation: -8, fill: '#91BC9E', parent: 'environment-group', visible: true, locked: false, radius: 110 },
  { id: 'near-hill', type: 'shape', name: '近景山峦', x: 352, y: 126, w: 368, h: 222, rotation: 7, fill: '#7FAF8B', parent: 'environment-group', visible: true, locked: false, radius: 120 },
  { id: 'ground', type: 'frame', name: '草地', x: 0, y: 314, w: 720, h: 136, rotation: 0, fill: '#527D61', parent: 'environment-group', visible: true, locked: false, outline: false },
  { id: 'trail', type: 'shape', name: '林间小径', x: 253, y: 344, w: 360, h: 118, rotation: -8, fill: '#AFC18B', parent: 'environment-group', visible: true, locked: false, radius: 58 },
  { id: 'player-shadow', type: 'shape', name: '角色投影', x: 343, y: 321, w: 48, h: 13, rotation: 0, fill: '#395E49', parent: 'environment-group', visible: true, locked: false, radius: 7 },
  { id: 'player-body', type: 'shape', name: '旅人角色', x: 350, y: 277, w: 34, h: 48, rotation: 0, fill: '#D8785B', parent: 'environment-group', visible: true, locked: false, radius: 12 },
  { id: 'player-head', type: 'shape', name: '角色头像', x: 352, y: 252, w: 30, h: 30, rotation: 0, fill: '#E9C18B', parent: 'environment-group', visible: true, locked: false, radius: 15 },
  { id: 'hud-layer', type: 'frame', name: '状态层', x: 0, y: 0, w: 720, h: 450, rotation: 0, fill: 'transparent', parent: 'screen', visible: true, locked: false, outline: false },
  { id: 'player-status', type: 'frame', name: '玩家状态', x: 16, y: 16, w: 214, h: 70, rotation: 0, fill: '#183D36', parent: 'hud-layer', visible: true, locked: false, radius: 10 },
  { id: 'status-portrait', type: 'shape', name: '玩家头像框', x: 9, y: 10, w: 48, h: 48, rotation: 0, fill: '#E9C18B', parent: 'player-status', visible: true, locked: false, radius: 24 },
  { id: 'status-initial', type: 'text', name: '头像标识', text: '旅', x: 9, y: 20, w: 48, h: 26, rotation: 0, fill: '#183D36', parent: 'player-status', visible: true, locked: false, fontSize: 17, weight: 700 },
  { id: 'player-name', type: 'text', name: '玩家名称', text: '林间旅人', x: 66, y: 10, w: 94, h: 20, rotation: 0, fill: '#F5F3E7', parent: 'player-status', visible: true, locked: false, fontSize: 13, weight: 700 },
  { id: 'player-level', type: 'text', name: '玩家等级', text: 'Lv.08', x: 158, y: 12, w: 42, h: 17, rotation: 0, fill: '#D6BD78', parent: 'player-status', visible: true, locked: false, fontSize: 10, weight: 700 },
  { id: 'health-track', type: 'shape', name: '生命值底槽', x: 66, y: 38, w: 130, h: 10, rotation: 0, fill: '#36534A', parent: 'player-status', visible: true, locked: false, radius: 5 },
  { id: 'health-fill', type: 'shape', name: '生命值', x: 66, y: 38, w: 96, h: 10, rotation: 0, fill: '#E56E55', parent: 'player-status', visible: true, locked: false, radius: 5 },
  { id: 'mana-track', type: 'shape', name: '能量值底槽', x: 66, y: 53, w: 130, h: 6, rotation: 0, fill: '#36534A', parent: 'player-status', visible: true, locked: false, radius: 3 },
  { id: 'mana-fill', type: 'shape', name: '能量值', x: 66, y: 53, w: 81, h: 6, rotation: 0, fill: '#70B9C1', parent: 'player-status', visible: true, locked: false, radius: 3 },
  { id: 'quest-panel', type: 'frame', name: '任务目标', x: 16, y: 96, w: 224, h: 59, rotation: 0, fill: '#F0EBD7', parent: 'hud-layer', visible: true, locked: false, radius: 8 },
  { id: 'quest-label', type: 'text', name: '任务类别', text: '主线任务', x: 12, y: 8, w: 100, h: 16, rotation: 0, fill: '#9B7045', parent: 'quest-panel', visible: true, locked: false, fontSize: 9, weight: 700 },
  { id: 'quest-title', type: 'text', name: '任务描述', text: '找到溪谷里的守护灵', x: 12, y: 27, w: 195, h: 21, rotation: 0, fill: '#344C3D', parent: 'quest-panel', visible: true, locked: false, fontSize: 12, weight: 700 },
  { id: 'resource-panel', type: 'frame', name: '资源栏', x: 438, y: 16, w: 148, h: 44, rotation: 0, fill: '#183D36', parent: 'hud-layer', visible: true, locked: false, radius: 10 },
  { id: 'coin-icon', type: 'shape', name: '金币图标', x: 12, y: 11, w: 22, h: 22, rotation: 0, fill: '#E6BD63', parent: 'resource-panel', visible: true, locked: false, radius: 11 },
  { id: 'coin-mark', type: 'text', name: '金币标记', text: '¤', x: 12, y: 12, w: 22, h: 20, rotation: 0, fill: '#604C2D', parent: 'resource-panel', visible: true, locked: false, fontSize: 13, weight: 700 },
  { id: 'coin-count', type: 'text', name: '金币数量', text: '268', x: 40, y: 11, w: 44, h: 21, rotation: 0, fill: '#F5F3E7', parent: 'resource-panel', visible: true, locked: false, fontSize: 13, weight: 700 },
  { id: 'gem-icon', type: 'shape', name: '宝石图标', x: 91, y: 12, w: 19, h: 19, rotation: 45, fill: '#72BBC1', parent: 'resource-panel', visible: true, locked: false, radius: 4 },
  { id: 'gem-count', type: 'text', name: '宝石数量', text: '12', x: 116, y: 11, w: 26, h: 21, rotation: 0, fill: '#F5F3E7', parent: 'resource-panel', visible: true, locked: false, fontSize: 13, weight: 700 },
  { id: 'minimap', type: 'frame', name: '小地图', x: 600, y: 16, w: 104, h: 100, rotation: 0, fill: '#23463C', parent: 'hud-layer', visible: true, locked: false, radius: 11 },
  { id: 'map-ground', type: 'shape', name: '地图地形', x: 8, y: 8, w: 88, h: 70, rotation: -8, fill: '#82A878', parent: 'minimap', visible: true, locked: false, radius: 18 },
  { id: 'map-water', type: 'shape', name: '地图溪流', x: 37, y: 3, w: 13, h: 70, rotation: 22, fill: '#76B8BE', parent: 'minimap', visible: true, locked: false, radius: 7 },
  { id: 'map-player', type: 'shape', name: '当前位置', x: 46, y: 32, w: 11, h: 11, rotation: 0, fill: '#F2D078', parent: 'minimap', visible: true, locked: false, radius: 6 },
  { id: 'map-label', type: 'text', name: '地图名称', text: '林间营地', x: 8, y: 78, w: 86, h: 16, rotation: 0, fill: '#F5F3E7', parent: 'minimap', visible: true, locked: false, fontSize: 9, weight: 600 },
  { id: 'controls-layer', type: 'frame', name: '操作层', x: 0, y: 0, w: 720, h: 450, rotation: 0, fill: 'transparent', parent: 'screen', visible: true, locked: false, outline: false },
  { id: 'joystick', type: 'frame', name: '移动摇杆', x: 32, y: 320, w: 116, h: 116, rotation: 0, fill: '#FFFFFF22', parent: 'controls-layer', visible: true, locked: false, radius: 58 },
  { id: 'joystick-knob', type: 'shape', name: '摇杆方向钮', x: 31, y: 30, w: 54, h: 54, rotation: 0, fill: '#E9E7D7', parent: 'joystick', visible: true, locked: false, radius: 27 },
  { id: 'skill-cluster', type: 'frame', name: '技能与攻击', x: 464, y: 324, w: 242, h: 112, rotation: 0, fill: 'transparent', parent: 'controls-layer', visible: true, locked: false, outline: false },
  { id: 'skill-dash', type: 'button', name: '闪避技能', text: '闪避', x: 0, y: 39, w: 54, h: 54, rotation: 0, fill: '#315A4A', parent: 'skill-cluster', visible: true, locked: false, radius: 27 },
  { id: 'skill-vine', type: 'button', name: '藤蔓技能', text: '藤蔓', x: 62, y: 39, w: 54, h: 54, rotation: 0, fill: '#567B55', parent: 'skill-cluster', visible: true, locked: false, radius: 27 },
  { id: 'skill-potion', type: 'button', name: '回复道具', text: '药剂', x: 124, y: 39, w: 54, h: 54, rotation: 0, fill: '#A75F4B', parent: 'skill-cluster', visible: true, locked: false, radius: 27 },
  { id: 'attack-button', type: 'button', name: '普通攻击', text: '攻击', x: 184, y: 23, w: 58, h: 70, rotation: 0, fill: '#D86C4F', parent: 'skill-cluster', visible: true, locked: false, radius: 29 },
  { id: 'feedback-layer', type: 'frame', name: '反馈层', x: 0, y: 0, w: 720, h: 450, rotation: 0, fill: 'transparent', parent: 'screen', visible: true, locked: false, outline: false },
  { id: 'area-toast', type: 'frame', name: '区域提示', x: 275, y: 18, w: 150, h: 34, rotation: 0, fill: '#183D36', parent: 'feedback-layer', visible: true, locked: false, radius: 17 },
  { id: 'area-toast-text', type: 'text', name: '区域名称', text: '发现：林间营地', x: 8, y: 7, w: 134, h: 20, rotation: 0, fill: '#F5F3E7', parent: 'area-toast', visible: true, locked: false, fontSize: 10, weight: 700 },
  { id: 'modal-layer', type: 'frame', name: '弹窗层', x: 0, y: 0, w: 720, h: 450, rotation: 0, fill: 'transparent', parent: 'screen', visible: true, locked: false, outline: false },
  { id: 'modal-scrim', type: 'shape', name: '弹窗遮罩', x: 0, y: 0, w: 720, h: 450, rotation: 0, fill: '#11241F', parent: 'modal-layer', visible: false, locked: false },
  { id: 'pause-panel', type: 'frame', name: '暂停弹窗', x: 222, y: 94, w: 276, h: 260, rotation: 0, fill: '#F0EBD7', parent: 'modal-layer', visible: false, locked: false, radius: 16 },
  { id: 'pause-title', type: 'text', name: '弹窗标题', text: '旅途暂歇', x: 28, y: 31, w: 220, h: 32, rotation: 0, fill: '#344C3D', parent: 'pause-panel', visible: false, locked: false, fontSize: 22, weight: 700 },
  { id: 'resume-button', type: 'button', name: '继续游戏按钮', text: '继续游戏', x: 46, y: 101, w: 184, h: 42, rotation: 0, fill: '#527D61', parent: 'pause-panel', visible: false, locked: false, radius: 9 },
  { id: 'guide-layer', type: 'frame', name: '新手引导层', x: 0, y: 0, w: 720, h: 450, rotation: 0, fill: 'transparent', parent: 'screen', visible: true, locked: false, outline: false },
  { id: 'guide-focus', type: 'shape', name: '引导高亮框', x: 27, y: 315, w: 126, h: 126, rotation: 0, fill: 'transparent', parent: 'guide-layer', visible: false, locked: false, radius: 63 },
  { id: 'guide-tip', type: 'frame', name: '操作说明气泡', x: 157, y: 352, w: 205, h: 55, rotation: 0, fill: '#F0EBD7', parent: 'guide-layer', visible: false, locked: false, radius: 9 },
  { id: 'guide-tip-text', type: 'text', name: '新手引导文案', text: '拖动摇杆移动角色', x: 12, y: 16, w: 180, h: 21, rotation: 0, fill: '#344C3D', parent: 'guide-tip', visible: false, locked: false, fontSize: 12, weight: 700 }
];
const STORAGE_KEY = 'forma-studio-document-v3';
const PROJECTS_KEY = 'forma-studio-projects-v1';
const validDocument = value => Array.isArray(value?.nodes) && Number.isFinite(value.width) && Number.isFinite(value.height);
let legacyDocument = null;
let savedProjects = null;
try { legacyDocument = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null'); } catch {}
try { savedProjects = JSON.parse(localStorage.getItem(PROJECTS_KEY) || 'null'); } catch {}
function makePage(documentData, name='林间营地 HUD', description='') {
  return { id:`page-${Date.now()}-${Math.random().toString(36).slice(2,7)}`, name, description, nodes:clone(documentData.nodes), width:documentData.width, height:documentData.height, history:[] };
}
function normalizeProject(project) {
  if (!project?.id || typeof project.name !== 'string') return null;
  if (!Array.isArray(project.pages)) {
    if (!validDocument(project.document)) return null;
    project.pages = [makePage(project.document, `${project.name} HUD`)];
    project.activePageId = project.pages[0].id;
  }
  project.pages = project.pages.filter(page => page?.id && validDocument(page));
  if (!project.pages.length) return null;
  project.activePageId = project.pages.some(page => page.id === project.activePageId) ? project.activePageId : project.pages[0].id;
  return project;
}
let projects = Array.isArray(savedProjects?.projects) && savedProjects.projects.length
  ? savedProjects.projects.map(normalizeProject).filter(Boolean)
  : [normalizeProject({ id:'project-linjian', name:'林间营地', document:validDocument(legacyDocument) ? legacyDocument : { nodes:structuredClone(seed), width:BOARD.width, height:BOARD.height } })];
if (!projects.length) projects = [normalizeProject({ id:'project-linjian', name:'林间营地', document:{ nodes:structuredClone(seed), width:BOARD.width, height:BOARD.height } })];
let activeProjectId = projects.some(project => project.id === savedProjects?.activeProjectId) ? savedProjects.activeProjectId : projects[0].id;
let activeProject = projects.find(project => project.id === activeProjectId);
let activePage = activeProject.pages.find(page => page.id === activeProject.activePageId);
let nodes = structuredClone(activePage.nodes);
BOARD.width = activePage.width;
BOARD.height = activePage.height;
let selected = [];
let inspectorView = 'page';
let history = activePage.history?.length ? clone(activePage.history) : [{ value:JSON.stringify({nodes,width:BOARD.width,height:BOARD.height}), label:'初始版本', time:Date.now() }];
let historyIndex = Math.max(0, history.length - 1);
let zoom = 1;
let manualZoom = false;
let activeTool = 'select';
let canvasPan = { x:0, y:0 };
let drag = null;
let customDrawing = null;
let clipboard = null;
let pasteCount = 0;
let nodeIdSerial = 0;
let insertionParentId = null;
const DEFAULT_CUSTOM_POINTS = [[50,0],[95,30],[78,90],[22,90],[5,30]];
let propertyPending = false;
let propertyTimer;
let collapsedLayers = new Set(['environment-group', 'player-status', 'resource-panel', 'minimap', 'skill-cluster', 'pause-panel', 'guide-tip']);
let previewMode = false;
let toastTimer;
let gridVisible = true;
let guides = [];
let openInspector = () => {};
const $ = id => document.getElementById(id);
const artboard = $('artboard');
const nodeLayer = $('canvas-nodes');
const selectionLayer = $('selection-layer');
const workspace = $('canvas-workspace');

function applyCanvasPan() { workspace.style.transform = `translate(${canvasPan.x}px,${canvasPan.y}px)`; }
function resetCanvasPan() { canvasPan = {x:0,y:0}; applyCanvasPan(); }

function clone(value) { return JSON.parse(JSON.stringify(value)); }
function formatPoints(points) { return points.map(([x,y]) => `${x},${y}`).join(' '); }
function parsePoints(value) {
  const parts = value.trim().split(/\s+/).filter(Boolean);
  if (parts.length < 3 || parts.length > 12) return null;
  const points = parts.map(part => part.split(',').map(Number));
  if (points.some(point => point.length !== 2 || point.some(value => !Number.isFinite(value)))) return null;
  return points.map(([x,y]) => [Math.round(Math.max(0,Math.min(100,x))*10)/10, Math.round(Math.max(0,Math.min(100,y))*10)/10]);
}
function saveDocument() {
  try {
    activePage.nodes = clone(nodes); activePage.width = BOARD.width; activePage.height = BOARD.height;
    activePage.history = clone(history); activePage.historyIndex = historyIndex; activeProject.activePageId = activePage.id;
    const documentData = { nodes, width:BOARD.width, height:BOARD.height };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(documentData));
    localStorage.setItem(PROJECTS_KEY, JSON.stringify({ projects, activeProjectId }));
  }
  catch { $('save-state').textContent='本地保存不可用'; }
}
function getNode(id) { return nodes.find(node => node.id === id); }
function childrenOf(parent) { return nodes.filter(node => node.parent === parent); }
function effectivelyVisible(node) { let current=node; while(current){if(!current.visible)return false;current=getNode(current.parent);} return true; }
function effectivelyLocked(node) { let current=node; while(current){if(current.locked)return true;current=getNode(current.parent);} return false; }
function world(node) {
  let x = node.x, y = node.y, parent = getNode(node.parent);
  while (parent) { x += parent.x; y += parent.y; parent = getNode(parent.parent); }
  return { x, y };
}
function descendants(id) {
  const result = [];
  function visit(parentId) { childrenOf(parentId).forEach(child => { result.push(child.id); visit(child.id); }); }
  visit(id); return result;
}
function selectedRoots() { return selected.filter(id => !selected.some(other => other !== id && descendants(other).includes(id))); }
function pushHistory() {
  const value = JSON.stringify({nodes,width:BOARD.width,height:BOARD.height});
  if (history[historyIndex]?.value === value) return;
  history = history.slice(0, historyIndex + 1); history.push({value,label:'编辑',time:Date.now()}); historyIndex = history.length - 1;
  if (history.length > 80) { history.shift(); historyIndex--; }
  updateHistoryButtons(); $('save-state').textContent = '保存中…';saveDocument();
  clearTimeout(pushHistory.timer); pushHistory.timer = setTimeout(() => $('save-state').textContent = '已保存', 650);
}
function updateHistoryButtons() {
  const canUndo=historyIndex>0,canRedo=historyIndex<history.length-1;
  $('undo').disabled=!canUndo;$('mobile-undo').disabled=!canUndo;
  $('redo').disabled=!canRedo;$('mobile-redo').disabled=!canRedo;
}
function setSelection(ids) {
  selected = [...new Set(ids)].filter(id => getNode(id));
  inspectorView = selected.length ? 'element' : 'page';
  selected.forEach(id=>{let parent=getNode(getNode(id)?.parent);while(parent){collapsedLayers.delete(parent.id);parent=getNode(parent.parent);}});
  if (selected.length) openInspector();
  render(); updatePanels();
  revealSelectedLayer();
}
function revealSelectedLayer(){
  const id=selected.at(-1);if(!id)return;
  requestAnimationFrame(()=>{
    const row=$('layer-tree').querySelector(`[data-layer="${CSS.escape(id)}"]`);
    if(row&&($('layers-panel').getClientRects().length)&& (window.matchMedia('(min-width: 761px)').matches||$('layers-panel').classList.contains('mobile-open')))row.scrollIntoView({block:'nearest',behavior:'smooth'});
  });
}
function showToast(message) {
  const toast = $('toast'); toast.textContent = message; toast.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove('show'), 1900);
}
function renderCustomPreview() {
  if (!customDrawing) return;
  const points = customDrawing.points.map(point => `${point.x},${point.y}`);
  if (customDrawing.cursor && customDrawing.points.length) points.push(`${customDrawing.cursor.x},${customDrawing.cursor.y}`);
  const circles = customDrawing.points.map(point => `<circle cx="${point.x}" cy="${point.y}" r="4"></circle>`).join('');
  selectionLayer.innerHTML = `<svg class="custom-draw-preview" viewBox="0 0 ${BOARD.width} ${BOARD.height}"><polyline points="${points.join(' ')}"></polyline>${circles}</svg>`;
}
function beginCustomDrawing() {
  customDrawing = { points: [], cursor: null };
  activeTool = 'custom';
  setSelection([]);
  document.body.classList.add('drawing-shape');
  $('shape-menu').classList.add('hidden');
  $('shape-menu-toggle').setAttribute('aria-expanded','false');
  showToast('点击画布放置顶点，按 Enter 完成，Esc 取消');
}
function finishCustomDrawing() {
  if (!customDrawing) return;
  if (customDrawing.points.length < 3) { showToast('自定义形状至少需要 3 个顶点'); return; }
  const points = customDrawing.points;
  const minX = Math.min(...points.map(point => point.x));
  const minY = Math.min(...points.map(point => point.y));
  const width = Math.max(24,Math.max(...points.map(point => point.x))-minX);
  const height = Math.max(24,Math.max(...points.map(point => point.y))-minY);
  const normalized = points.map(point => [Math.round((point.x-minX)/width*1000)/10,Math.round((point.y-minY)/height*1000)/10]);
  customDrawing = null;
  document.body.classList.remove('drawing-shape');
  activeTool = 'select';
  addNode('frame','custom',{x:minX,y:minY,w:width,h:height,points:normalized});
}
function cancelCustomDrawing() {
  if (!customDrawing) return;
  customDrawing = null;
  document.body.classList.remove('drawing-shape');
  activeTool = 'select';
  renderSelection();
  showToast('已取消绘制');
}
function descendantsFirst(parentId, depth = 0) {
  return childrenOf(parentId).flatMap(node => [ { node, depth }, ...descendantsFirst(node.id, depth + 1) ]);
}
function renderLayers() {
  const query = $('layer-search').value.trim().toLowerCase();
  const rows = descendantsFirst(null).filter(({ node }) => {
    if(query) return node.name.toLowerCase().includes(query);
    let parent=getNode(node.parent);while(parent){if(collapsedLayers.has(parent.id))return false;parent=getNode(parent.parent);}return true;
  });
  $('layer-tree').innerHTML = rows.map(({ node, depth }) => {
    const hasChildren = childrenOf(node.id).length > 0;
    const icon = node.type === 'text' ? 'T' : node.type === 'button' ? '' : node.type === 'shape' ? '◌' : '▧';
    const siblings = childrenOf(node.parent);
    const index = siblings.findIndex(sibling => sibling.id === node.id);
    return `<div class="layer-row ${selected.includes(node.id) ? 'selected' : ''}" data-layer="${node.id}" data-type="${node.type}" style="padding-left:${8 + depth * 15}px" title="${escapeHtml(node.name)}"><span class="caret" data-collapse="${hasChildren ? node.id : ''}">${hasChildren ? (collapsedLayers.has(node.id) ? '›' : '⌄') : ''}</span><span class="layer-type-icon">${icon}</span><span class="layer-name">${escapeHtml(node.name)}</span><button type="button" class="layer-rename" data-rename-layer aria-label="修改 ${escapeHtml(node.name)} 的名称" title="修改名称">✎</button><span class="layer-order"><button type="button" data-layer-order="up" aria-label="${escapeHtml(node.name)} 同级顺序上移" title="同级顺序上移" ${index===siblings.length-1?'disabled':''}>↑</button><button type="button" data-layer-order="down" aria-label="${escapeHtml(node.name)} 同级顺序下移" title="同级顺序下移" ${index===0?'disabled':''}>↓</button></span><span class="layer-eye">${node.visible ? '◉' : '⊘'}</span></div>`;
  }).join('');
  $('layer-count').textContent = `${nodes.length} 个图层`;
  renderParentOptions();
}
function renderParentOptions() {
  const groups = nodes.filter(node => node.type === 'frame');
  const insertOptions = `<option value="">根图层</option>${groups.map(group => `<option value="${escapeHtml(group.id)}">${escapeHtml(group.name)}</option>`).join('')}`;
  $('insert-parent').innerHTML = insertOptions;
  if (!insertionParentId || !groups.some(group => group.id === insertionParentId)) {
    const chosen = getNode(selected[0]);
    insertionParentId = chosen?.type === 'frame' ? chosen.id : chosen?.parent || null;
  }
  $('insert-parent').value = insertionParentId || '';
  const current = getNode(selected[0]);
  const blocked = new Set(current ? [current.id,...descendants(current.id)] : []);
  const eligible = groups.filter(group => !blocked.has(group.id));
  const parentOptions = `<option value="">根图层</option>${eligible.map(group => `<option value="${escapeHtml(group.id)}">${escapeHtml(group.name)}</option>`).join('')}`;
  $('prop-parent').innerHTML = parentOptions;
  if (current) $('prop-parent').value = current.parent || '';
}
function escapeHtml(value) { return String(value).replace(/[&<>"']/g, char => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[char])); }
function renderProjectMenu() {
  $('active-project-name').textContent = activeProject.name;
  $('project-list').innerHTML = projects.map(project => `<button type="button" role="menuitemradio" aria-checked="${project.id === activeProjectId}" class="project-menu-item ${project.id === activeProjectId ? 'active' : ''}" data-project-id="${escapeHtml(project.id)}"><span class="project-menu-check">${project.id === activeProjectId ? '✓' : ''}</span><span>${escapeHtml(project.name)}</span></button>`).join('');
}
function closeProjectMenu() {
  $('project-menu').classList.add('hidden');
  $('project-menu-toggle').setAttribute('aria-expanded','false');
}
function loadPage(page) {
  activePage = page; activeProject.activePageId = page.id;
  nodes = clone(page.nodes); BOARD.width = page.width; BOARD.height = page.height;
  history = page.history?.length ? clone(page.history) : [{ value:JSON.stringify({nodes,width:BOARD.width,height:BOARD.height}), label:'初始版本', time:Date.now() }];
  historyIndex = Math.max(0, Math.min(history.length - 1, Number(page.historyIndex ?? history.length - 1))); selected = []; insertionParentId = null;
  $('canvas-width').value = BOARD.width; $('canvas-height').value = BOARD.height;
  artboard.style.width = `${BOARD.width}px`; artboard.style.height = `${BOARD.height}px`;
  workspace.style.setProperty('--board-width',`${BOARD.width}px`);
  document.querySelector('.artboard-size').textContent = `${BOARD.width} × ${BOARD.height}`;
  manualZoom = false; resetCanvasPan(); setZoom(Math.min(.88,($('canvas-viewport').clientWidth-44)/BOARD.width));
  renderPageOptions(); render(); updatePanels(); saveDocument();
}
function renderPageOptions() {
  $('page-select').innerHTML = activeProject.pages.map(page => `<option value="${escapeHtml(page.id)}" ${page.id===activePage.id?'selected':''}>${escapeHtml(page.name)}</option>`).join('');
  $('delete-active-page').disabled = activeProject.pages.length < 2;
  $('delete-active-page').title = activeProject.pages.length < 2 ? '项目至少保留一个页面' : '删除当前页面';
  document.querySelector('.preview-copy strong').textContent = activePage.name;
  document.querySelector('.preview-copy span').textContent = `横屏 · ${BOARD.width} × ${BOARD.height}`;
  $('page-description-preview').textContent = activePage.description || '暂无页面描述';
}
function switchProject(id) {
  const next = projects.find(project => project.id === id);
  if (!next || next.id === activeProjectId) { closeProjectMenu(); return; }
  saveDocument();
  activeProjectId = next.id;
  activeProject = next;
  activePage = next.pages.find(page => page.id === next.activePageId);
  clipboard = null;
  pasteCount = 0;
  $('save-state').textContent = '已保存';
  closeProjectMenu();
  renderProjectMenu();
  loadPage(activePage);
}
function createPage() {
  const page = makePage({nodes:[{id:`screen-${Date.now()}`,type:'frame',name:'游戏界面',x:0,y:0,w:720,h:450,rotation:0,fill:'#F3F5F4',parent:null,visible:true,locked:false,outline:false}],width:720,height:450},`新页面 ${activeProject.pages.length+1}`);
  activeProject.pages.push(page); loadPage(page); showToast('已新建页面');
}
function createProject(name) {
  const projectName = name.trim();
  if (!projectName) { $('project-name-input').focus(); return; }
  const initialPage = makePage({nodes:[],width:720,height:450},`${projectName} HUD`);
  const project = { id:`project-${Date.now()}-${Math.random().toString(36).slice(2,7)}`, name:projectName, pages:[initialPage], activePageId:initialPage.id };
  projects.push(project);
  switchProject(project.id);
}
function renderNodes() {
  nodeLayer.innerHTML = descendantsFirst(null).map(({ node }) => {
    if (!effectivelyVisible(node)) return '';
    const pos = world(node);
    const geometry = node.type === 'frame' ? (node.geometry || 'rect') : 'rect';
    const clipPath = geometry === 'triangle' ? 'clip-path:polygon(50% 0%,0% 100%,100% 100%);' : geometry === 'custom' && node.points?.length >= 3 ? `clip-path:polygon(${node.points.map(([x,y]) => `${x}% ${y}%`).join(',')});` : '';
    const radius = geometry === 'circle' ? '50%' : `${node.radius ?? (node.type === 'shape' ? 8 : 0)}px`;
    const className = node.type === 'frame' ? 'node-frame' : node.type === 'button' ? 'node-button' : node.type === 'shape' ? 'node-shape' : 'node-text';
    const text = node.text ? escapeHtml(node.text).replace(/\n/g, '<br>') : '';
    const textCss = node.type === 'text' ? `color:${node.fill};font-size:${node.fontSize || 14}px;font-weight:${node.weight || 500};justify-content:flex-start;align-items:flex-start;text-align:left;white-space:normal;` : '';
    const noBorder = node.outline === false || geometry === 'triangle' || geometry === 'custom';
    const hitTesting = node.type === 'frame' && node.outline === false && !selected.includes(node.id) ? 'pointer-events:none;' : '';
    return `<div class="node ${className} ${selected.includes(node.id) ? 'selected-node' : ''} ${node.locked ? 'locked' : ''}" data-node="${node.id}" style="left:${pos.x}px;top:${pos.y}px;width:${node.w}px;height:${node.h}px;background:${node.type === 'text' ? 'transparent' : node.fill};${noBorder ? 'border:0;' : ''}border-radius:${radius};transform:rotate(${node.rotation || 0}deg);${clipPath}${textCss}${hitTesting}">${text}</div>`;
  }).join('');
  renderSelection();
}
function getBounds(ids = selected) {
  const items = ids.map(getNode).filter(Boolean).map(node => ({ node, ...world(node) }));
  if (!items.length) return null;
  const minX = Math.min(...items.map(item => item.x)); const minY = Math.min(...items.map(item => item.y));
  const maxX = Math.max(...items.map(item => item.x + item.node.w)); const maxY = Math.max(...items.map(item => item.y + item.node.h));
  return { x: minX, y: minY, w: maxX - minX, h: maxY - minY };
}
function renderSelection() {
  const bounds = getBounds();
  if (!bounds) { selectionLayer.innerHTML = ''; return; }
  const multi = selected.length > 1;
  const node = !multi ? getNode(selected[0]) : null;
  const handles = multi ? '' : '<span class="handle nw" data-handle="nw"></span><span class="handle n" data-handle="n"></span><span class="handle ne" data-handle="ne"></span><span class="handle e" data-handle="e"></span><span class="handle se" data-handle="se"></span><span class="handle s" data-handle="s"></span><span class="handle sw" data-handle="sw"></span><span class="handle w" data-handle="w"></span><span class="rotation-stem"></span><span class="rotate-handle" data-handle="rotate" title="拖动旋转"></span>';
  const toolsBelow = node && bounds.y < 42/zoom;
  const toolsX = Math.max(140/zoom,Math.min(BOARD.width-140/zoom,bounds.x+bounds.w/2));
  const toolsY = toolsBelow ? bounds.y+bounds.h+9/zoom : bounds.y;
  const siblings=node?childrenOf(node.parent):[],siblingIndex=node?siblings.findIndex(item=>item.id===node.id):-1;
  const indentTarget=node&&siblingIndex>0?siblings[siblingIndex-1]:null;
  const quickTools = node ? `<div class="selection-tools ${toolsBelow?'below':''}" style="left:${toolsX}px;top:${toolsY}px;--quick-scale:${1/zoom}"><label>宽<input data-quick="w" type="number" value="${Math.round(node.w)}" aria-label="宽度" /></label><label>高<input data-quick="h" type="number" value="${Math.round(node.h)}" aria-label="高度" /></label><label>旋<input data-quick="rotation" type="number" value="${Math.round(node.rotation || 0)}" aria-label="旋转角度" /></label><button type="button" data-turn="-15" title="逆时针旋转 15 度">↶</button><button type="button" data-turn="15" title="顺时针旋转 15 度">↷</button><i class="quick-tools-divider"></i><button type="button" data-hierarchy="up" aria-label="提升一个层级" title="提升一个层级" ${!node.parent?'disabled':''}>↰</button><button type="button" data-hierarchy="down" aria-label="降低一个层级" title="降低一个层级${indentTarget?.type==='frame'?`，放入${escapeHtml(indentTarget.name)}`:'（前一个同级项不是容器）'}" ${indentTarget?.type!=='frame'?'disabled':''}>↳</button></div>` : '';
  const guideMarkup = guides.map(guide => guide.axis === 'x' ? `<span class="snap-guide vertical" style="left:${guide.position}px"></span>` : `<span class="snap-guide horizontal" style="top:${guide.position}px"></span>`).join('');
  selectionLayer.innerHTML = `${guideMarkup}<div class="selection-box ${multi ? 'multi' : ''}" style="left:${bounds.x}px;top:${bounds.y}px;width:${Math.max(bounds.w,1)}px;height:${Math.max(bounds.h,1)}px">${handles}</div>${quickTools}`;
}
function render() { renderLayers(); renderNodes(); updateHistoryButtons(); }
function updatePanels() {
  const isSingle = selected.length === 1;
  const hasSelection = selected.length > 0;
  const showElementProperties = hasSelection && inspectorView === 'element';
  $('page-properties').classList.toggle('hidden', showElementProperties);
  $('element-properties').classList.toggle('hidden', !showElementProperties);
  $('element-properties').classList.toggle('is-multi', hasSelection && !isSingle);
  $('inspector-title').textContent = showElementProperties ? (isSingle ? '元件' : '多选') : '页面';
  document.querySelectorAll('[data-inspector-view]').forEach(button => {
    const isActive = button.dataset.inspectorView === (showElementProperties ? 'element' : 'page');
    button.setAttribute('aria-selected', String(isActive));
    button.disabled = button.dataset.inspectorView === 'element' && !hasSelection;
  });
  if (isSingle) {
    const node = getNode(selected[0]); const p = world(node);
    $('object-name').textContent = node.name; $('object-type').textContent = ({ frame:'容器', text:'文本', button:'按钮', shape:'图形' })[node.type];
    $('object-icon').textContent = node.type === 'text' ? 'T' : node.type === 'button' ? '▬' : '▧';
    $('prop-x').value = Math.round(p.x); $('prop-y').value = Math.round(p.y); $('prop-w').value = Math.round(node.w); $('prop-h').value = Math.round(node.h); $('prop-rotation').value = Math.round(node.rotation || 0);
    $('prop-text').value = node.text || ''; $('text-property-section').classList.toggle('hidden', !['text','button'].includes(node.type));
    $('shape-property-section').classList.toggle('hidden', node.type !== 'frame');
    $('custom-points-section').classList.toggle('hidden', node.type !== 'frame' || (node.geometry || 'rect') !== 'custom');
    $('prop-shape').value = node.geometry || 'rect';
    if (document.activeElement !== $('prop-points')) $('prop-points').value = formatPoints(node.points || DEFAULT_CUSTOM_POINTS);
    $('fill-chip').style.background = node.fill; $('fill-value').textContent = node.fill.toUpperCase();
    $('lock-element').textContent = node.locked ? '♙' : '♧'; $('visibility-element').textContent = node.visible ? '◉' : '⊘';
  } else if (hasSelection) {
    $('object-name').textContent = `${selected.length} 个图层`;
    $('object-type').textContent = '多选';
    $('object-icon').textContent = '▧';
    $('shape-property-section').classList.add('hidden');
    $('custom-points-section').classList.add('hidden');
  } else {
    $('shape-property-section').classList.add('hidden');
    $('custom-points-section').classList.add('hidden');
  }
  $('copy-element').disabled = !hasSelection;
  $('cut-element').disabled = !hasSelection;
  $('duplicate-element').disabled = !hasSelection;
  $('paste-element').disabled = !clipboard;
  $('toolbar-paste').disabled = !clipboard;
  $('selection-status').textContent = !selected.length ? '未选择图层' : selected.length === 1 ? getNode(selected[0]).name : `已选择 ${selected.length} 个图层`;
  $('parent-property-section').classList.toggle('hidden',!isSingle);
  renderParentOptions();
  renderColorSwatches(isSingle?getNode(selected[0])?.fill:'#FFFFFF');
  document.querySelector('.preview-copy span').textContent = `横屏 · ${BOARD.width} × ${BOARD.height}`;
}
const RECOMMENDED_COLORS=[['珊瑚红','#EF765D'],['暖橙','#E6A15A'],['金色','#E6BD63'],['草木绿','#527D61'],['深林绿','#183D36'],['薄荷青','#70B9A8'],['湖水蓝','#72BBC1'],['天空蓝','#6996D8'],['薰衣草','#A68BC4'],['玫瑰粉','#D9879D'],['暖白','#F5F3E7'],['石墨','#343A40']];
function renderColorSwatches(current='#FFFFFF') {
  $('color-swatches').innerHTML=RECOMMENDED_COLORS.map(([name,color])=>`<button type="button" class="color-swatch ${String(current).toUpperCase()===color?'active':''}" data-color="${color}" title="${name} ${color}" aria-label="应用${name} ${color}" style="--swatch:${color}"></button>`).join('');
}
function commitTransform(fn) { fn(); render(); updatePanels(); pushHistory(); }
function commitPendingProperty() { clearTimeout(propertyTimer); if (!propertyPending) return; propertyPending = false; pushHistory(); }
function markPageDirty() { $('save-state').textContent = '保存中…'; saveDocument(); clearTimeout(markPageDirty.timer); markPageDirty.timer = setTimeout(() => $('save-state').textContent = '已保存', 350); }
function setZoom(next) {
  zoom = Math.max(.35, Math.min(1.6, next));
  artboard.style.zoom = zoom; workspace.style.setProperty('--canvas-zoom', zoom); $('zoom-label').textContent = `${Math.round(zoom * 100)}%`;
  $('page-select').style.zoom = 1/zoom; $('add-page').style.zoom = 1/zoom;
  $('canvas-status').textContent = `画布 ${BOARD.width} × ${BOARD.height}`;
}
function clientToBoard(event) {
  const rect = artboard.getBoundingClientRect();
  return { x: (event.clientX - rect.left) * BOARD.width / rect.width, y: (event.clientY - rect.top) * BOARD.height / rect.height };
}
function localPosition(node, worldX, worldY) {
  const parent = getNode(node.parent); if (!parent) return { x: worldX, y: worldY };
  const origin = world(parent); return { x: worldX - origin.x, y: worldY - origin.y };
}
function snapValue(value, enabled) { return enabled ? Math.round(value / 8) * 8 : value; }
function onNodeDown(event) {
  if (event.button !== 0) return;
  if (activeTool === 'custom') return;
  if (activeTool === 'hand') return;
  const element = event.target.closest('[data-node]'); if (!element) return;
  event.preventDefault(); event.stopPropagation();
  const id = element.dataset.node; const node = getNode(id);
  if (effectivelyLocked(node)) { showToast('此图层已锁定'); return; }
  const multiKey = event.shiftKey || event.metaKey || event.ctrlKey;
  let nextSelection = selected;
  if (multiKey) nextSelection = selected.includes(id) ? selected.filter(item => item !== id) : [...selected, id];
  else if (!selected.includes(id)) nextSelection = [id];
  setSelection(nextSelection);
  const moving = selectedRoots().map(key => { const item = getNode(key); return { id:key, start:clone(item), world:world(item) }; });
  drag = { kind:'move', pointerId:event.pointerId, start:clientToBoard(event), moving, changed:false };
  artboard.setPointerCapture?.(event.pointerId);
}
function onSelectionDown(event) {
  const handle = event.target.closest('[data-handle]'); if (!handle) return;
  event.preventDefault(); event.stopPropagation();
  const bounds = getBounds(); if (!bounds) return;
  const kind = handle.dataset.handle;
  drag = { kind:kind === 'rotate' ? 'rotate' : 'resize', handle:kind, pointerId:event.pointerId, start:clientToBoard(event), bounds, items:selected.map(id => ({ id, start:clone(getNode(id)), world:world(getNode(id)) })), changed:false };
  artboard.setPointerCapture?.(event.pointerId);
}
function onPointerMove(event) {
  if (customDrawing) { customDrawing.cursor = clientToBoard(event); renderCustomPreview(); return; }
  if (!drag || (drag.pointerId != null && event.pointerId !== drag.pointerId)) return;
  if (drag.kind === 'pan') return;
  const current = clientToBoard(event); const dx = current.x - drag.start.x; const dy = current.y - drag.start.y;
  if (drag.kind === 'move') {
    const snapGrid = $('snap-grid-toggle').checked;
    let moveX = dx, moveY = dy, guideSnappedX = false, guideSnappedY = false; guides = [];
    if ($('snap-toggle').checked && drag.moving.length) {
      const item = drag.moving[0], node = getNode(item.id), movingIds = new Set(drag.moving.flatMap(entry => [entry.id, ...descendants(entry.id)]));
      const peers = nodes.filter(peer => !movingIds.has(peer.id) && peer.visible).map(peer => ({ node:peer, ...world(peer) }));
      let bestX = 6, bestY = 6, snapX = 0, snapY = 0, guideX = null, guideY = null;
      peers.forEach(peer => {
        const sourceX = [item.world.x + moveX, item.world.x + moveX + node.w / 2, item.world.x + moveX + node.w];
        const sourceY = [item.world.y + moveY, item.world.y + moveY + node.h / 2, item.world.y + moveY + node.h];
        const targetsX = [peer.x, peer.x + peer.node.w / 2, peer.x + peer.node.w];
        const targetsY = [peer.y, peer.y + peer.node.h / 2, peer.y + peer.node.h];
        sourceX.forEach(source => targetsX.forEach(target => { const gap = target - source; if (Math.abs(gap) < bestX) { bestX = Math.abs(gap); snapX = gap; guideX = target; } }));
        sourceY.forEach(source => targetsY.forEach(target => { const gap = target - source; if (Math.abs(gap) < bestY) { bestY = Math.abs(gap); snapY = gap; guideY = target; } }));
      });
      moveX += snapX; moveY += snapY;
      guideSnappedX = guideX !== null && bestX < 6;
      guideSnappedY = guideY !== null && bestY < 6;
      if (guideX !== null && bestX < 6) guides.push({axis:'x',position:guideX});
      if (guideY !== null && bestY < 6) guides.push({axis:'y',position:guideY});
    }
    drag.moving.forEach(item => { const node = getNode(item.id); let targetX=item.world.x+moveX,targetY=item.world.y+moveY;if(snapGrid&&!guideSnappedX)targetX=snapValue(targetX,true);if(snapGrid&&!guideSnappedY)targetY=snapValue(targetY,true);const pos=localPosition(node,targetX,targetY);node.x=pos.x;node.y=pos.y; });
    drag.changed ||= Math.abs(dx) + Math.abs(dy) > 0; renderNodes(); updatePanels(); return;
  }
  if (drag.kind === 'rotate') {
    const center = { x:drag.bounds.x + drag.bounds.w / 2, y:drag.bounds.y + drag.bounds.h / 2 };
    const startAngle = Math.atan2(drag.start.y-center.y, drag.start.x-center.x); const nowAngle = Math.atan2(current.y-center.y,current.x-center.x); const delta = (nowAngle-startAngle)*180/Math.PI;
    drag.items.forEach(item => { const node = getNode(item.id); node.rotation = (item.start.rotation || 0) + delta; }); drag.changed = Math.abs(delta) > 0; renderNodes(); updatePanels(); return;
  }
  const b = drag.bounds, h = drag.handle; let left=b.x, top=b.y, right=b.x+b.w, bottom=b.y+b.h;
  if (h.includes('w')) left += dx; if (h.includes('e')) right += dx; if (h.includes('n')) top += dy; if (h.includes('s')) bottom += dy;
  if (h === 'n' || h === 's') { left=b.x; right=b.x+b.w; } if (h === 'e' || h === 'w') { top=b.y; bottom=b.y+b.h; }
  if (right-left < 12) { if (h.includes('w')) left=right-12; else right=left+12; } if (bottom-top < 12) { if (h.includes('n')) top=bottom-12; else bottom=top+12; }
  const sx=(right-left)/Math.max(1,b.w), sy=(bottom-top)/Math.max(1,b.h);
  drag.items.forEach(item => { const node=getNode(item.id); const nextWorldX=left+(item.world.x-b.x)*sx, nextWorldY=top+(item.world.y-b.y)*sy; const pos=localPosition(node,nextWorldX,nextWorldY); node.x=pos.x;node.y=pos.y;node.w=Math.max(12,item.start.w*sx);node.h=Math.max(12,item.start.h*sy); });
  drag.changed = Math.abs(dx)+Math.abs(dy)>0; renderNodes(); updatePanels();
}
function onPointerUp(event) {
  if (!drag || (drag.pointerId != null && event.pointerId !== drag.pointerId)) return;
  if (drag.kind === 'pan') return;
  if (drag.changed) pushHistory(); drag=null; guides=[]; render(); updatePanels();
}
function alignSelection(kind) {
  if (!selected.length) return;
  commitTransform(() => {
    const bounds = getBounds();
    if (selected.length === 1) {
      const node=getNode(selected[0]); const area=BOARD;
      const p=world(node); let x=p.x,y=p.y;
      if(kind==='left')x=area.x; if(kind==='centerX')x=area.x+(area.w-node.w)/2; if(kind==='right')x=area.x+area.w-node.w;
      if(kind==='top')y=area.y; if(kind==='centerY')y=area.y+(area.h-node.h)/2; if(kind==='bottom')y=area.y+area.h-node.h;
      const local=localPosition(node,x,y);node.x=local.x;node.y=local.y;return;
    }
    selected.forEach(id=>{const node=getNode(id),p=world(node);let x=p.x,y=p.y;
      if(kind==='left')x=bounds.x;if(kind==='centerX')x=bounds.x+(bounds.w-node.w)/2;if(kind==='right')x=bounds.x+bounds.w-node.w;
      if(kind==='top')y=bounds.y;if(kind==='centerY')y=bounds.y+(bounds.h-node.h)/2;if(kind==='bottom')y=bounds.y+bounds.h-node.h;
      const local=localPosition(node,x,y);node.x=local.x;node.y=local.y;
    });
  });
  showToast(selected.length > 1 ? '已对齐所选图层' : '已对齐到画布');
}
function makeNodeId(type) { return `${type}-${Date.now()}-${++nodeIdSerial}`; }
function addNode(type, geometry='rect', position=null, parentId=insertionParentId) {
  let w=type==='text'?180:type==='button'?120:geometry==='circle'?120:geometry==='triangle'?150:180;
  let h=type==='text'?34:type==='button'?42:geometry==='circle'?120:geometry==='triangle'?132:120;
  if(position?.w)w=position.w;if(position?.h)h=position.h;
  const names={text:'新建文本',button:'新建按钮',frame:{rect:'矩形容器',circle:'圆形容器',triangle:'三角形容器',custom:'自定义形状'}};
  const name=type==='frame'?names.frame[geometry]||names.frame.rect:names[type];
  const parent=getNode(parentId);
  const worldX=position?.x??Math.max(0,(BOARD.width-w)/2),worldY=position?.y??Math.max(0,(BOARD.height-h)/2);
  const local=parent?localPosition(parent,worldX,worldY):{x:worldX,y:worldY};
  const node={id:makeNodeId(type),type,name,x:local.x,y:local.y,w,h,rotation:0,fill:type==='button'?'#EF765D':type==='text'?'#282D32':'#EEF1F2',parent:parent?.id||null,visible:true,locked:false,text:type==='text'?'双击编辑文本':type==='button'?'按钮文字':'',fontSize:16,weight:500,radius:7};
  if(type==='frame')node.geometry=geometry;
  if(geometry==='custom')node.points=clone(position?.points||DEFAULT_CUSTOM_POINTS);
  nodes.push(node);pushHistory();setSelection([node.id]);showToast(`${name}已添加`);
}
function zoomAt(next, clientX, clientY) {
  const viewport = $('canvas-viewport'), before = artboard.getBoundingClientRect();
  const ratioX = before.width ? (clientX-before.left)/before.width : .5, ratioY = before.height ? (clientY-before.top)/before.height : .5;
  setZoom(next);
  const after = artboard.getBoundingClientRect();
  viewport.scrollLeft += after.left + ratioX*after.width - clientX;
  viewport.scrollTop += after.top + ratioY*after.height - clientY;
}
const touchPointers = new Map();
let touchGesture = null;
function touchCenter(points) {
  const values=[...points.values()];
  return values.reduce((center,point)=>({x:center.x+point.x/values.length,y:center.y+point.y/values.length}),{x:0,y:0});
}
function touchDistance(points) {
  const values=[...points.values()];
  return values.length>1?Math.hypot(values[0].x-values[1].x,values[0].y-values[1].y):0;
}
function touchAngle(points) {
  const values=[...points.values()];
  return values.length>1?Math.atan2(values[1].y-values[0].y,values[1].x-values[0].x):0;
}
function angleDelta(next, start) {
  let delta=(next-start)*180/Math.PI;
  if(delta>180)delta-=360;
  if(delta<-180)delta+=360;
  return delta;
}
function handleTouchStart(event) {
  if(event.pointerType!=='touch')return;
  const hitNode=event.target.closest('[data-node]')?.dataset.node||null;
  touchPointers.set(event.pointerId,{x:event.clientX,y:event.clientY,startX:event.clientX,startY:event.clientY,time:Date.now(),nodeId:hitNode});
  if(touchPointers.size!==2)return;
  event.preventDefault();event.stopPropagation();
  if(drag?.kind==='pan')$('canvas-viewport').classList.remove('panning');
  if(drag?.changed)pushHistory();
  drag=null;guides=[];render();updatePanels();
  const points=[...touchPointers.values()];
  const targetId=points[0].nodeId&&points[0].nodeId===points[1].nodeId&&selected.length===1&&selected[0]===points[0].nodeId?points[0].nodeId:null;
  const angle=touchAngle(touchPointers);
  touchGesture={mode:'pinch',center:touchCenter(touchPointers),distance:Math.max(1,touchDistance(touchPointers)),angle,startAngle:angle,targetId,startRotation:targetId?(getNode(targetId).rotation||0):0,changed:false};
  for(const id of touchPointers.keys())try{$('canvas-viewport').setPointerCapture(id);}catch{}
}
function handleTouchMove(event) {
  if(event.pointerType!=='touch'||!touchPointers.has(event.pointerId))return;
  touchPointers.set(event.pointerId,{x:event.clientX,y:event.clientY});
  if(!touchGesture)return;
  event.preventDefault();event.stopPropagation();manualZoom=true;
  const center=touchCenter(touchPointers);
  if(touchGesture.mode==='pinch'&&touchPointers.size>1){
    const before=artboard.getBoundingClientRect();
    const ratioX=before.width?(touchGesture.center.x-before.left)/before.width:.5;
    const ratioY=before.height?(touchGesture.center.y-before.top)/before.height:.5;
    const distance=Math.max(1,touchDistance(touchPointers));
    setZoom(zoom*distance/touchGesture.distance);
    const after=artboard.getBoundingClientRect();
    canvasPan.x+=center.x-(after.left+ratioX*after.width);
    canvasPan.y+=center.y-(after.top+ratioY*after.height);
    applyCanvasPan();
    const delta=angleDelta(touchAngle(touchPointers),touchGesture.startAngle);
    if(touchGesture.targetId){
      const node=getNode(touchGesture.targetId);
      if(node){node.rotation=touchGesture.startRotation+delta;touchGesture.changed ||= Math.abs(delta)>.5;renderNodes();updatePanels();}
    }
    touchGesture={...touchGesture,mode:'pinch',center,distance};
  }else{
    canvasPan.x+=center.x-touchGesture.center.x;
    canvasPan.y+=center.y-touchGesture.center.y;
    applyCanvasPan();
    touchGesture={...touchGesture,mode:'pan',center,distance:0};
  }
}
function handleTouchEnd(event) {
  if(event.pointerType!=='touch'||!touchPointers.has(event.pointerId))return;
  if(touchGesture){event.preventDefault();event.stopPropagation();}
  const released=touchPointers.get(event.pointerId);
  const wasGesture=Boolean(touchGesture);
  touchPointers.delete(event.pointerId);
  if(!wasGesture&&released?.nodeId&&Date.now()-released.time<600&&Math.hypot(event.clientX-released.startX,event.clientY-released.startY)<10){
    if(!selected.includes(released.nodeId))setSelection([released.nodeId]);
    else openInspector();
  }
  if(!touchPointers.size){if(touchGesture?.changed)pushHistory();touchGesture=null;render();updatePanels();return;}
  if(touchGesture){touchGesture={...touchGesture,mode:'pan',center:touchCenter(touchPointers),distance:0};}
}
function addLayerGroup(parentId=null) {
  const parent=getNode(parentId);
  const group={id:makeNodeId('frame'),type:'frame',name:parent?'新建子分组':'新建图层组',x:parent?12:0,y:parent?12:0,w:parent?Math.max(80,parent.w-24):BOARD.width,h:parent?Math.max(60,parent.h-24):BOARD.height,rotation:0,fill:'transparent',parent:parent?.id||null,visible:true,locked:false,outline:false,radius:0};
  nodes.push(group);collapsedLayers.delete(group.id);pushHistory();setSelection([group.id]);showToast(parent?'已创建子图层':'已创建根图层');
}
function reorderLayer(id,direction) {
  const node=getNode(id);if(!node)return;
  const siblings=childrenOf(node.parent),index=siblings.findIndex(item=>item.id===id),target=index+(direction==='up'?1:-1);
  if(target<0||target>=siblings.length)return;
  const first=nodes.indexOf(node),second=nodes.indexOf(siblings[target]);
  [nodes[first],nodes[second]]=[nodes[second],nodes[first]];
  render();pushHistory();
}
function startLayerRename(id) {
  const node=getNode(id),row=$('layer-tree').querySelector(`[data-layer="${CSS.escape(id)}"]`),label=row?.querySelector('.layer-name');
  if(!node||!label)return;
  const input=document.createElement('input');input.className='layer-name-input';input.dataset.renameLayerInput='';input.value=node.name;input.setAttribute('aria-label','图层名称');
  label.replaceWith(input);input.focus();input.select();
  let finished=false;
  const finish=save=>{
    if(finished)return;finished=true;
    const name=input.value.trim();
    if(save&&name&&name!==node.name){node.name=name;render();updatePanels();pushHistory();}
    else {if(save&&!name)showToast('图层名称不能为空');renderLayers();}
  };
  input.addEventListener('keydown',event=>{event.stopPropagation();if(event.key==='Enter'){event.preventDefault();finish(true);}if(event.key==='Escape'){event.preventDefault();finish(false);}});
  input.addEventListener('click',event=>event.stopPropagation());
  input.addEventListener('blur',()=>finish(true));
}
function moveNodeToParent(id,parentId) {
  const node=getNode(id),parent=getNode(parentId);if(!node)return;
  if(parent&&(parent.id===node.id||descendants(node.id).includes(parent.id)))return;
  const position=world(node),local=parent?localPosition(parent,position.x,position.y):position;
  node.parent=parent?.id||null;node.x=local.x;node.y=local.y;
  if(parent)collapsedLayers.delete(parent.id);
  render();updatePanels();pushHistory();revealSelectedLayer();
}
function changeHierarchy(id,direction){
  const node=getNode(id);if(!node)return;
  if(direction==='up'){
    if(!node.parent)return;
    const parent=getNode(node.parent);moveNodeToParent(id,parent?.parent||null);return;
  }
  const siblings=childrenOf(node.parent),index=siblings.findIndex(item=>item.id===id),target=index>0?siblings[index-1]:null;
  if(!target||target.type!=='frame')return;
  moveNodeToParent(id,target.id);
}
function addPreset(kind) {
  const parentId=insertionParentId;
  const defaults={status:{name:'玩家状态栏',w:230,h:82,fill:'#183D36'},skills:{name:'技能按钮组',w:232,h:76,fill:'transparent'},quest:{name:'任务提示框',w:230,h:68,fill:'#F0EBD7'}};
  const preset=defaults[kind];if(!preset)return;
  const x=Math.max(0,(BOARD.width-preset.w)/2),y=Math.max(0,(BOARD.height-preset.h)/2);
  const local=parentId?localPosition(getNode(parentId),x,y):{x,y};
  const group={id:makeNodeId('frame'),type:'frame',name:preset.name,x:local.x,y:local.y,w:preset.w,h:preset.h,rotation:0,fill:preset.fill,parent:parentId||null,visible:true,locked:false,radius:kind==='skills'?0:9,outline:kind==='skills'?false:true};
  const child=(type,name,text,cx,cy,w,h,fill,radius=4)=>({id:makeNodeId(type),type,name,text,x:cx,y:cy,w,h,rotation:0,fill,parent:group.id,visible:true,locked:false,radius,fontSize:12,weight:600});
  const parts=kind==='status'?[child('shape','头像占位','',10,16,48,48,'#E9C18B',24),child('text','玩家名称','玩家名称',67,12,135,19,'#F5F3E7'),child('shape','生命值','',67,40,135,9,'#E56E55',5)]:kind==='skills'?[child('button','技能按钮','技能',0,15,58,58,'#567B55',29),child('button','技能按钮','技能',68,15,58,58,'#315A4A',29),child('button','普通攻击','攻击',160,4,68,68,'#D86C4F',34)]:[child('text','任务类别','任务目标',12,9,130,16,'#9B7045'),child('text','任务描述','在地图中寻找目标',12,34,200,22,'#344C3D')];
  nodes.push(group,...parts);collapsedLayers.delete(group.id);pushHistory();setSelection([group.id]);showToast(`${preset.name}已添加`);
}
function copySelected() {
  const roots=selectedRoots();if(!roots.length)return;
  clipboard=roots.map(id=>{const root=getNode(id),ids=new Set([id,...descendants(id)]);return {rootId:id,parentId:root.parent,local:{x:root.x,y:root.y},world:world(root),items:nodes.filter(node=>ids.has(node.id)).map(clone)};});
  pasteCount=0;updatePanels();showToast('已复制所选对象');
}
function cutSelected() {
  if(!selected.length)return;
  copySelected();deleteSelected();showToast('已剪切所选对象');
}
function pasteClipboard() {
  if(!clipboard?.length)return;
  const newRoots=[];const offset=Math.min(128,16*(pasteCount+1));pasteCount++;
  clipboard.forEach(entry=>{
    const idMap=new Map(entry.items.map(item=>[item.id,makeNodeId(item.type)]));
    const clones=entry.items.map(item=>{const next=clone(item);next.id=idMap.get(item.id);next.parent=idMap.get(item.parent)||item.parent;if(item.id===entry.rootId){if(getNode(entry.parentId)){next.parent=entry.parentId;next.x=entry.local.x+offset;next.y=entry.local.y+offset;}else{next.parent=null;next.x=entry.world.x+offset;next.y=entry.world.y+offset;}newRoots.push(next.id);}return next;});
    nodes.push(...clones);
  });
  pushHistory();setSelection(newRoots);showToast('已粘贴');
}
function duplicateSelected() { if(!selected.length)return;copySelected();pasteClipboard();showToast('已复制一份'); }
function deleteSelected() {
  if (!selected.length) return;
  const removing=new Set(selected.flatMap(id=>[id,...descendants(id)])); nodes=nodes.filter(node=>!removing.has(node.id));selected=[];pushHistory();render();updatePanels();showToast('已删除所选图层');
}
let contextTargetId=null;
function showContextMenu(event,id,source='node') {
  event.preventDefault();
  if(id&&!selected.includes(id))setSelection([id]);
  contextTargetId=id;
  const menu=$('context-menu'),renameItem=menu.querySelector('[data-menu-action="rename"]'),separator=menu.querySelector('[data-layer-menu-separator]');
  const canRename=source==='layer'&&Boolean(getNode(id));
  renameItem.classList.toggle('hidden',!canRename);separator.classList.toggle('hidden',!canRename);
  menu.classList.remove('hidden');
  const width=menu.offsetWidth||200,height=menu.offsetHeight||198;
  menu.style.left=`${Math.max(6,Math.min(event.clientX,innerWidth-width-6))}px`;
  menu.style.top=`${Math.max(6,Math.min(event.clientY,innerHeight-height-6))}px`;
}
function closeContextMenu() { $('context-menu').classList.add('hidden'); }
function openShapeMenu() {
  const menu=$('shape-menu'),open=menu.classList.contains('hidden');
  menu.classList.toggle('hidden',!open);$('shape-menu-toggle').setAttribute('aria-expanded',String(open));
}
function restoreHistory(delta) {
  const next=historyIndex+delta;if(next<0||next>=history.length)return;
  historyIndex=next;applyHistoryVersion(historyIndex);
}
function applyHistoryVersion(index) {
  const snapshot=JSON.parse(history[index].value);
  nodes=Array.isArray(snapshot.nodes)?snapshot.nodes:snapshot;
  if(Number.isFinite(snapshot.width))BOARD.width=snapshot.width;
  if(Number.isFinite(snapshot.height))BOARD.height=snapshot.height;
  artboard.style.width=`${BOARD.width}px`;artboard.style.height=`${BOARD.height}px`;
  workspace.style.setProperty('--board-width',`${BOARD.width}px`);
  $('canvas-width').value=BOARD.width;$('canvas-height').value=BOARD.height;
  document.querySelector('.artboard-size').textContent=`${BOARD.width} × ${BOARD.height}`;
  selected=selected.filter(id=>getNode(id));render();updatePanels();renderPageOptions();saveDocument();$('save-state').textContent='已保存';
}
function renderVersionList() {
  $('version-list').innerHTML=history.map((entry,index)=>`<button type="button" class="version-item ${index===historyIndex?'current':''}" data-version-index="${index}"><span><strong>${escapeHtml(entry.label||'编辑')}</strong><small>${new Date(entry.time||Date.now()).toLocaleString('zh-CN',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'})}</small></span><em>${index===historyIndex?'当前':'恢复'}</em></button>`).reverse().join('');
}
function setCanvasSize() {
  const width=Math.max(320,Math.min(2400,parseInt($('canvas-width').value,10)||BOARD.width));
  const height=Math.max(240,Math.min(1600,parseInt($('canvas-height').value,10)||BOARD.height));
  BOARD.width=width;BOARD.height=height;artboard.style.width=`${width}px`;artboard.style.height=`${height}px`;workspace.style.setProperty('--board-width',`${width}px`);$('canvas-status').textContent=`画布 ${width} × ${height}`;$('artboard-label');
  document.querySelector('.artboard-size').textContent=`${width} × ${height}`;renderNodes();pushHistory();markPageDirty();saveDocument();
}
function setupMobile() {
  const layers=$('layers-panel'), inspector=$('inspector-panel'), dimmer=$('mobile-dimmer');
  const compact=()=>window.matchMedia('(max-width:760px), (max-height:600px) and (orientation:landscape)').matches;
  function close(){layers.classList.remove('mobile-open');inspector.classList.remove('mobile-open');dimmer.classList.remove('show');}
  function closeInspector(){
    close();
    if (!compact()) document.querySelector('.workspace').classList.add('inspector-collapsed');
  }
  openInspector = () => {
    document.querySelector('.workspace').classList.remove('inspector-collapsed');
    if (compact()) {
      layers.classList.remove('mobile-open');
      inspector.classList.add('mobile-open');
      dimmer.classList.add('show');
    }
  };
  $('mobile-layers').addEventListener('click',()=>{const open=!layers.classList.contains('mobile-open');close();if(open){layers.classList.add('mobile-open');dimmer.classList.add('show');revealSelectedLayer();}});
  $('mobile-inspector').addEventListener('click',()=>{const open=!inspector.classList.contains('mobile-open');close();if(open){inspector.classList.add('mobile-open');dimmer.classList.add('show');}});
  $('inspector-close').addEventListener('click',closeInspector);dimmer.addEventListener('click',close);
  const syncLayout=()=>{if(!compact())close();};
  window.addEventListener('resize',syncLayout);
  window.addEventListener('orientationchange',syncLayout);
}

document.querySelectorAll('[data-inspector-view]').forEach(button=>button.addEventListener('click',()=>{
  if(button.dataset.inspectorView==='element'&&!selected.length)return;
  inspectorView=button.dataset.inspectorView;
  updatePanels();
  openInspector();
}));

const GUIDE_KEY='233-ui-editor-guide-seen-v1';
const guideSteps=[
  {icon:'▣',title:'认识画布',description:'画布是游戏界面的工作区。选择页面后，可在属性面板调整画布宽高；滚轮或缩放按钮可改变视图比例。',tip:'画布缩放只改变编辑视图，不会改变组件的实际尺寸。'},
  {icon:'＋',title:'添加界面元素',description:'用工具栏添加文本、容器和按钮，也可以打开“素材”选择游戏常用样式或整组推荐组件。',tip:'新增元素会放入当前指定的图层；拖到画布上可以决定初始位置。'},
  {icon:'▤',title:'用图层组织界面',description:'左侧图层树按父子关系展示场景、HUD、操作区和其中的组件。用“＋”添加根分组或子分组，也可调整层级顺序。',tip:'选中画布中的组件后，可在属性面板更改它所属的图层。'},
  {icon:'⌖',title:'选中后直接编辑',description:'点选组件即可移动；选中后可拖动控制点缩放或旋转，也能在属性面板精确修改位置、尺寸、颜色和对齐。',tip:'按住 Shift 可以多选组件，再使用对齐操作。'},
  {icon:'✋',title:'触屏与画布操作',description:'手机上可双指捏合缩放、双指移动画布；点底部图层或属性按钮可打开侧边面板。电脑上可用滚轮缩放，选择平移工具后拖动画布。',tip:'手机单指拖动选中的组件；手势操作针对画布视图。'},
  {icon:'↶',title:'预览、回退与继续',description:'用顶部预览检查界面效果，撤销/重做或从页面信息中回看历史版本。项目会自动保存在当前浏览器。',tip:'本地保存不会自动同步到其他设备；重新打开引导可点击顶部“？”按钮。'}
];
let guideIndex=0;
function renderGuide(){
  const step=guideSteps[guideIndex];
  $('guide-step-label').textContent=`快速上手 · ${guideIndex+1} / ${guideSteps.length}`;
  $('guide-progress').style.width=`${(guideIndex+1)/guideSteps.length*100}%`;
  $('guide-icon').textContent=step.icon;$('guide-title').textContent=step.title;
  $('guide-description').textContent=step.description;$('guide-tip').textContent=step.tip;
  $('guide-back').disabled=guideIndex===0;
  $('guide-next').innerHTML=guideIndex===guideSteps.length-1?'开始使用 <span>✓</span>':'下一步 <span>→</span>';
}
function openGuide(){
  if(previewMode){previewMode=false;document.body.classList.remove('preview-mode');$('preview').innerHTML='<span class="preview-icon">▷</span><span>预览</span>';}
  guideIndex=0;renderGuide();$('guide-overlay').classList.remove('hidden');$('guide-next').focus();
}
function closeGuide(){
  $('guide-overlay').classList.add('hidden');
  try{localStorage.setItem(GUIDE_KEY,'1');}catch{}
  $('guide-open').focus();
}
$('guide-open').addEventListener('click',openGuide);
$('guide-close').addEventListener('click',closeGuide);
$('guide-skip').addEventListener('click',closeGuide);
$('guide-back').addEventListener('click',()=>{if(guideIndex>0){guideIndex--;renderGuide();}});
$('guide-next').addEventListener('click',()=>{if(guideIndex<guideSteps.length-1){guideIndex++;renderGuide();}else closeGuide();});
$('guide-overlay').addEventListener('click',event=>{if(event.target===$('guide-overlay'))closeGuide();});
document.addEventListener('keydown',event=>{if($('guide-overlay').classList.contains('hidden'))return;if(event.key==='Escape'){event.preventDefault();closeGuide();}else if(event.key==='ArrowRight'&&guideIndex<guideSteps.length-1){guideIndex++;renderGuide();}else if(event.key==='ArrowLeft'&&guideIndex>0){guideIndex--;renderGuide();}});

function deleteActivePage() {
  if (activeProject.pages.length < 2) { showToast('项目至少保留一个页面'); return; }
  if (!window.confirm(`确定删除页面“${activePage.name}”吗？此操作无法撤销。`)) return;
  const index=activeProject.pages.findIndex(page=>page.id===activePage.id);
  activeProject.pages.splice(index,1);
  activePage=activeProject.pages[Math.max(0,index-1)];
  $('page-dialog').close();
  loadPage(activePage);
  showToast('页面已删除');
}

const canvasViewport=$('canvas-viewport');
canvasViewport.addEventListener('pointerdown',handleTouchStart,true);
canvasViewport.addEventListener('pointermove',handleTouchMove,true);
canvasViewport.addEventListener('pointerup',handleTouchEnd,true);
canvasViewport.addEventListener('pointercancel',handleTouchEnd,true);
nodeLayer.addEventListener('pointerdown',onNodeDown);
nodeLayer.addEventListener('contextmenu',event=>{const node=event.target.closest('[data-node]');if(node)showContextMenu(event,node.dataset.node);});
selectionLayer.addEventListener('pointerdown',onSelectionDown);
document.addEventListener('pointerdown',event=>{if(!$('context-menu').contains(event.target))closeContextMenu();if(!$('shape-menu').contains(event.target)&&event.target!==$('shape-menu-toggle')){$('shape-menu').classList.add('hidden');$('shape-menu-toggle').setAttribute('aria-expanded','false');}if(!$('project-menu').contains(event.target)&&!$('project-menu-toggle').contains(event.target))closeProjectMenu();if(!$('layer-add-menu').contains(event.target)&&event.target!==$('add-menu')){$('layer-add-menu').classList.add('hidden');$('add-menu').setAttribute('aria-expanded','false');}if(!$('asset-menu').contains(event.target)&&!$('asset-menu-toggle').contains(event.target)){$('asset-menu').classList.add('hidden');$('asset-menu-toggle').setAttribute('aria-expanded','false');}});
 $('project-menu-toggle').addEventListener('click',()=>{const open=$('project-menu').classList.contains('hidden');$('project-menu').classList.toggle('hidden',!open);$('project-menu-toggle').setAttribute('aria-expanded',String(open));});
 $('project-list').addEventListener('click',event=>{const item=event.target.closest('[data-project-id]');if(item)switchProject(item.dataset.projectId);});
 $('new-project-open').addEventListener('click',()=>{closeProjectMenu();$('project-name-input').value='未命名游戏项目';$('project-dialog').showModal();$('project-name-input').select();});
 $('project-cancel').addEventListener('click',()=>$('project-dialog').close());
 $('project-form').addEventListener('submit',event=>{event.preventDefault();const name=$('project-name-input').value.trim();if(!name){$('project-name-input').focus();return;}createProject(name);$('project-dialog').close();});
 $('page-select').addEventListener('change',event=>{const page=activeProject.pages.find(item=>item.id===event.target.value);if(page)loadPage(page);});
 $('add-page').addEventListener('click',createPage);
 $('page-details-open').addEventListener('click',()=>{$('page-name-input').value=activePage.name;$('page-description-input').value=activePage.description||'';renderVersionList();$('page-dialog').showModal();});
 $('page-dialog-close').addEventListener('click',()=>$('page-dialog').close());$('page-dialog-cancel').addEventListener('click',()=>$('page-dialog').close());
 $('delete-page').addEventListener('click',deleteActivePage);
 $('delete-active-page').addEventListener('click',deleteActivePage);
 $('page-form').addEventListener('submit',event=>{event.preventDefault();const name=$('page-name-input').value.trim();if(!name){$('page-name-input').focus();return;}activePage.name=name;activePage.description=$('page-description-input').value.trim();renderPageOptions();saveDocument();$('page-dialog').close();showToast('页面信息已保存');});
 $('version-list').addEventListener('click',event=>{const button=event.target.closest('[data-version-index]');if(!button)return;historyIndex=Number(button.dataset.versionIndex);applyHistoryVersion(historyIndex);renderVersionList();showToast('已恢复所选历史版本');});
 function applyQuickValue(field,commit=false){const node=getNode(selected[0]),value=Number(field.value);if(!node||!Number.isFinite(value))return;const key=field.dataset.quick;node[key]=key==='w'||key==='h'?Math.max(1,value):value;const element=nodeLayer.querySelector(`[data-node="${CSS.escape(node.id)}"]`);if(element){if(key==='w')element.style.width=`${node.w}px`;else if(key==='h')element.style.height=`${node.h}px`;else element.style.transform=`rotate(${node.rotation}deg)`;}clearTimeout(applyQuickValue.timer);if(commit){render();updatePanels();pushHistory();return;}applyQuickValue.timer=setTimeout(()=>{if(selected.length===1){render();updatePanels();pushHistory();}},650);}
 selectionLayer.addEventListener('input',event=>{const field=event.target.closest('[data-quick]');if(field&&selected.length===1)applyQuickValue(field);});
 selectionLayer.addEventListener('change',event=>{const field=event.target.closest('[data-quick]');if(field&&selected.length===1)applyQuickValue(field,true);});
 selectionLayer.addEventListener('click',event=>{const button=event.target.closest('button');if(!button)return;if(button.dataset.turn&&selected.length===1){const node=getNode(selected[0]);commitTransform(()=>node.rotation=(node.rotation||0)+Number(button.dataset.turn));return;}if(button.dataset.hierarchy&&selected.length===1)changeHierarchy(selected[0],button.dataset.hierarchy);});
 selectionLayer.addEventListener('pointerdown',event=>{if(event.target.closest('.selection-tools'))event.stopPropagation();});
 $('canvas-viewport').addEventListener('wheel',event=>{if(event.target.closest('input,select,textarea,.selection-tools'))return;event.preventDefault();manualZoom=true;const factor=Math.exp(-event.deltaY*.0015);zoomAt(zoom*factor,event.clientX,event.clientY);},{passive:false});
artboard.addEventListener('dragover',event=>{event.preventDefault();artboard.classList.add('drop-ready');});
artboard.addEventListener('dragleave',event=>{if(!artboard.contains(event.relatedTarget))artboard.classList.remove('drop-ready');});
artboard.addEventListener('drop',event=>{event.preventDefault();artboard.classList.remove('drop-ready');try{const data=JSON.parse(event.dataTransfer.getData('application/x-game-ui-node'));const point=clientToBoard(event);const w=data.type==='text'?180:data.type==='button'?120:data.geometry==='circle'?120:180;const h=data.type==='text'?34:data.type==='button'?42:data.geometry==='circle'?120:120;addNode(data.type,data.geometry,{x:Math.max(0,point.x-w/2),y:Math.max(0,point.y-h/2)});}catch{showToast('无法添加此元素');}});
document.querySelectorAll('#add-text,#add-box,#add-button').forEach(button=>{
  button.addEventListener('dragstart',event=>{const type=button.id==='add-text'?'text':button.id==='add-button'?'button':'frame';event.dataTransfer.setData('application/x-game-ui-node',JSON.stringify({type,geometry:'rect'}));});
  button.addEventListener('dragend',()=>artboard.classList.remove('drop-ready'));
});
window.addEventListener('pointermove',onPointerMove);window.addEventListener('pointerup',onPointerUp);window.addEventListener('pointercancel',onPointerUp);
artboard.addEventListener('pointerdown',event=>{
  if(activeTool==='custom'){
    event.preventDefault();event.stopPropagation();
    if(event.detail>=2){finishCustomDrawing();return;}
    const point=clientToBoard(event),last=customDrawing.points.at(-1);
    if(!last||Math.hypot(point.x-last.x,point.y-last.y)>4){customDrawing.points.push(point);customDrawing.cursor=point;renderCustomPreview();}
    if(customDrawing.points.length>=12)finishCustomDrawing();
    return;
  }
  if(activeTool==='hand')return;
  if(event.target.closest('[data-node]')||event.target.closest('[data-handle]'))return;
  if(!event.shiftKey)setSelection([]);
});
function beginCanvasPan(event){
  if(activeTool!=='hand'||event.button!==0||event.target.closest('input,select,textarea,button'))return;
  event.preventDefault();drag={kind:'pan',pointerId:event.pointerId,startClient:{x:event.clientX,y:event.clientY},pan:{...canvasPan}};
  $('canvas-viewport').classList.add('panning');$('canvas-viewport').setPointerCapture?.(event.pointerId);
}
$('canvas-viewport').addEventListener('pointerdown',beginCanvasPan);
window.addEventListener('pointermove',event=>{if(!drag||drag.kind!=='pan'||event.pointerId!==drag.pointerId)return;canvasPan.x=drag.pan.x+(event.clientX-drag.startClient.x);canvasPan.y=drag.pan.y+(event.clientY-drag.startClient.y);applyCanvasPan();});
function endCanvasPan(){if(drag?.kind!=='pan')return;$('canvas-viewport').classList.remove('panning');drag=null;}
window.addEventListener('pointerup',endCanvasPan);window.addEventListener('pointercancel',endCanvasPan);
 $('layer-tree').addEventListener('click',event=>{const row=event.target.closest('[data-layer]');if(!row)return;const node=getNode(row.dataset.layer);if(event.target.closest('[data-rename-layer]')){event.preventDefault();event.stopPropagation();startLayerRename(node.id);return;}if(event.target.closest('[data-rename-layer-input]'))return;if(event.target.dataset.layerOrder){event.stopPropagation();reorderLayer(node.id,event.target.dataset.layerOrder);return;}if(event.target.dataset.collapse){const id=event.target.dataset.collapse;collapsedLayers.has(id)?collapsedLayers.delete(id):collapsedLayers.add(id);renderLayers();return;}if(event.target.classList.contains('layer-eye')){node.visible=!node.visible;render();pushHistory();return;}setSelection(event.shiftKey?[...selected,node.id]:[node.id]);});
let lastLayerTap=null;
$('layer-tree').addEventListener('pointerup',event=>{
  const row=event.target.closest('[data-layer]');if(!row||event.target.closest('button,input'))return;
  const now=Date.now(),id=row.dataset.layer;
  if(lastLayerTap?.id===id&&now-lastLayerTap.time<450&&Math.hypot(event.clientX-lastLayerTap.x,event.clientY-lastLayerTap.y)<24){
    lastLayerTap=null;setTimeout(()=>startLayerRename(id),0);
  }else lastLayerTap={id,time:now,x:event.clientX,y:event.clientY};
});
$('layer-tree').addEventListener('dblclick',event=>{const label=event.target.closest('.layer-name'),row=label?.closest('[data-layer]');if(row){event.preventDefault();event.stopPropagation();startLayerRename(row.dataset.layer);}});
$('layer-tree').addEventListener('contextmenu',event=>{const row=event.target.closest('[data-layer]');if(row)showContextMenu(event,row.dataset.layer,'layer');});
$('layer-search').addEventListener('input',renderLayers);
 $('undo').addEventListener('click',()=>restoreHistory(-1));$('redo').addEventListener('click',()=>restoreHistory(1));
 $('mobile-undo').addEventListener('click',()=>restoreHistory(-1));$('mobile-redo').addEventListener('click',()=>restoreHistory(1));
 $('add-text').addEventListener('click',()=>addNode('text'));$('add-box').addEventListener('click',()=>addNode('frame'));$('add-button').addEventListener('click',()=>addNode('button'));
 $('add-menu').addEventListener('click',()=>{const menu=$('layer-add-menu'),open=menu.classList.contains('hidden');menu.classList.toggle('hidden',!open);$('add-menu').setAttribute('aria-expanded',String(open));});
 $('layer-add-menu').addEventListener('click',event=>{const action=event.target.closest('[data-add-layer]')?.dataset.addLayer;if(!action)return;$('layer-add-menu').classList.add('hidden');$('add-menu').setAttribute('aria-expanded','false');const selectedNode=getNode(selected[0]);if(action==='root')addLayerGroup();else if(action==='child')addLayerGroup(selectedNode?.type==='frame'?selectedNode.id:selectedNode?.parent||null);else{$('asset-menu').classList.remove('hidden');$('asset-menu-toggle').setAttribute('aria-expanded','true');}});
 $('asset-menu-toggle').addEventListener('click',()=>{const menu=$('asset-menu'),open=menu.classList.contains('hidden');menu.classList.toggle('hidden',!open);$('asset-menu-toggle').setAttribute('aria-expanded',String(open));});
 $('insert-parent').addEventListener('change',event=>{insertionParentId=event.target.value||null;});
 $('asset-menu').addEventListener('click',event=>{const assetButton=event.target.closest('[data-asset]'),asset=assetButton?.dataset.asset,preset=event.target.closest('[data-preset]')?.dataset.preset;if(asset){$('asset-menu').classList.add('hidden');$('asset-menu-toggle').setAttribute('aria-expanded','false');if(asset==='custom'){beginCustomDrawing();return;}if(asset==='text'||asset==='button'){addNode(asset);const node=getNode(selected[0]);if(asset==='text'){const style=assetButton.dataset.textStyle;node.name=style==='title'?'标题文本':style==='number'?'数值文本':'说明文本';node.text=style==='title'?'界面标题':style==='number'?'99':'说明文字';node.fontSize=style==='title'?22:style==='number'?16:12;node.weight=style==='title'||style==='number'?700:500;node.fill='#344C3D';}else{const style=assetButton.dataset.buttonStyle;node.name=style==='primary'?'主操作按钮':style==='secondary'?'技能按钮':'次要按钮';node.text=style==='primary'?'确认':style==='secondary'?'技能':'返回';node.fill=style==='primary'?'#EF765D':style==='secondary'?'#567B55':'#343A40';node.radius=style==='secondary'?30:6;if(style==='secondary'){node.w=60;node.h=60;}renderNodes();updatePanels();pushHistory();}}else addNode('frame',asset);}if(preset){$('asset-menu').classList.add('hidden');$('asset-menu-toggle').setAttribute('aria-expanded','false');addPreset(preset);}});
$('shape-menu-toggle').addEventListener('click',openShapeMenu);
document.querySelectorAll('[data-add-shape]').forEach(button=>button.addEventListener('click',()=>{const geometry=button.dataset.addShape;$('shape-menu').classList.add('hidden');$('shape-menu-toggle').setAttribute('aria-expanded','false');if(geometry==='custom')beginCustomDrawing();else addNode('frame',geometry);}));
$('copy-element').addEventListener('click',copySelected);$('cut-element').addEventListener('click',cutSelected);$('paste-element').addEventListener('click',pasteClipboard);$('duplicate-element').addEventListener('click',duplicateSelected);
$('toolbar-paste').addEventListener('click',pasteClipboard);
$('context-menu').addEventListener('click',event=>{const action=event.target.closest('[data-menu-action]')?.dataset.menuAction;if(!action)return;closeContextMenu();if(action==='rename'){if(contextTargetId)startLayerRename(contextTargetId);return;}({copy:copySelected,cut:cutSelected,paste:pasteClipboard,duplicate:duplicateSelected,delete:deleteSelected})[action]?.();});
$('select-tool').addEventListener('click',()=>{activeTool='select';$('select-tool').classList.add('active');$('hand-tool').classList.remove('active');$('canvas-viewport').classList.remove('hand-mode');showToast('选择模式：点击组件进行编辑');});
$('hand-tool').addEventListener('click',()=>{activeTool='hand';setSelection([]);$('hand-tool').classList.add('active');$('select-tool').classList.remove('active');$('canvas-viewport').classList.add('hand-mode');showToast('平移模式：按住并拖动画布或空白区域');});
$('zoom-in').addEventListener('click',()=>{manualZoom=true;setZoom(zoom+.1);});$('zoom-out').addEventListener('click',()=>{manualZoom=true;setZoom(zoom-.1);});$('fit-canvas').addEventListener('click',()=>{manualZoom=true;resetCanvasPan();const available=$('canvas-viewport').clientWidth-72;setZoom(Math.min(1,available/BOARD.width));$('canvas-viewport').scrollTo({left:0,top:0,behavior:'smooth'});});
$('toggle-grid').addEventListener('click',()=>{gridVisible=!gridVisible;artboard.classList.toggle('show-grid',gridVisible);$('grid-toggle').checked=gridVisible;});$('grid-toggle').addEventListener('change',event=>{gridVisible=event.target.checked;artboard.classList.toggle('show-grid',gridVisible);});
$('snap-toggle').addEventListener('change',()=>showToast($('snap-toggle').checked?'智能参考线已开启':'智能参考线已关闭'));$('snap-grid-toggle').addEventListener('change',()=>showToast($('snap-grid-toggle').checked?'吸附到 8px 网格':'网格吸附已关闭'));
document.querySelectorAll('[data-align]').forEach(button=>button.addEventListener('click',()=>alignSelection(button.dataset.align)));
function propInput(id,key,kind='number'){
  function applyValue(event){const node=getNode(selected[0]);if(!node)return;const value=kind==='text'?event.target.value:parseFloat(event.target.value);if(!Number.isFinite(value)&&kind!=='text')return;if(key==='x'||key==='y'){const p=world(node),next=localPosition(node,key==='x'?value:p.x,key==='y'?value:p.y);node.x=next.x;node.y=next.y;}else node[key]=value;}
  $(id).addEventListener('input',event=>{if(!propertyPending)propertyPending=true;applyValue(event);renderNodes();clearTimeout(propertyTimer);propertyTimer=setTimeout(commitPendingProperty,450);});
  $(id).addEventListener('change',event=>{applyValue(event);render();updatePanels();commitPendingProperty();});
  $(id).addEventListener('blur',commitPendingProperty);
  $(id).addEventListener('keydown',event=>{if(event.key==='Enter'){event.preventDefault();commitPendingProperty();event.target.blur();}});
}
propInput('prop-x','x');propInput('prop-y','y');propInput('prop-w','w');propInput('prop-h','h');propInput('prop-rotation','rotation');propInput('prop-text','text','text');
$('prop-shape').addEventListener('change',event=>{const node=getNode(selected[0]);if(!node||node.type!=='frame')return;node.geometry=event.target.value;if(node.geometry==='custom'&&!node.points)node.points=clone(DEFAULT_CUSTOM_POINTS);render();updatePanels();pushHistory();});
$('prop-points').addEventListener('input',event=>{const node=getNode(selected[0]),points=parsePoints(event.target.value);if(!node||node.type!=='frame'||node.geometry!=='custom')return;event.target.setAttribute('aria-invalid',String(!points));if(!points)return;node.points=points;renderNodes();propertyPending=true;clearTimeout(propertyTimer);propertyTimer=setTimeout(commitPendingProperty,450);});
$('prop-points').addEventListener('change',event=>{if(event.target.getAttribute('aria-invalid')==='true'){showToast('请输入 3 到 12 组有效顶点');event.target.value=formatPoints(getNode(selected[0])?.points||DEFAULT_CUSTOM_POINTS);event.target.setAttribute('aria-invalid','false');return;}renderNodes();commitPendingProperty();});
$('rotate-reset').addEventListener('click',()=>{const node=getNode(selected[0]);if(node)commitTransform(()=>node.rotation=0);});
$('lock-element').addEventListener('click',()=>{const node=getNode(selected[0]);if(node){node.locked=!node.locked;render();updatePanels();pushHistory();}});
$('visibility-element').addEventListener('click',()=>{const node=getNode(selected[0]);if(node){node.visible=!node.visible;render();updatePanels();pushHistory();}});
$('delete-element').addEventListener('click',deleteSelected);$('fill-edit').addEventListener('click',()=>$('fill-picker').click());$('color-swatches').addEventListener('click',event=>{const color=event.target.closest('[data-color]')?.dataset.color,node=getNode(selected[0]);if(!color||!node)return;node.fill=color;$('fill-chip').style.background=color;$('fill-value').textContent=color;renderNodes();renderColorSwatches(color);pushHistory();});$('fill-picker').addEventListener('input',event=>{const node=getNode(selected[0]);if(node){node.fill=event.target.value;$('fill-chip').style.background=node.fill;$('fill-value').textContent=node.fill.toUpperCase();renderNodes();renderColorSwatches(node.fill);}});$('fill-picker').addEventListener('change',pushHistory);
$('prop-parent').addEventListener('change',event=>moveNodeToParent(selected[0],event.target.value));
$('canvas-width').addEventListener('change',setCanvasSize);$('canvas-height').addEventListener('change',setCanvasSize);
$('preview').addEventListener('click',()=>{previewMode=!previewMode;document.body.classList.toggle('preview-mode',previewMode);$('preview').innerHTML=previewMode?'<span class="preview-icon">✎</span><span>返回编辑</span>':'<span class="preview-icon">▷</span><span>预览</span>';if(previewMode)setSelection([]);});$('publish').addEventListener('click',()=>showToast('页面已准备好发布'));
$('device-menu').addEventListener('click',()=>{showToast(`当前画布尺寸：${BOARD.width} × ${BOARD.height}`);});
document.addEventListener('keydown',event=>{
  const target=event.target;const typing=target.matches('input,textarea,select,[contenteditable="true"]');const command=event.metaKey||event.ctrlKey;
  if(activeTool==='custom'&&event.key==='Enter'){event.preventDefault();finishCustomDrawing();return;}
  if(activeTool==='custom'&&event.key==='Escape'){event.preventDefault();cancelCustomDrawing();return;}
  if(event.key==='Escape'&&!$('context-menu').classList.contains('hidden')){closeContextMenu();return;}
  if(typing)return;
  if(command&&event.key.toLowerCase()==='z'){event.preventDefault();restoreHistory(event.shiftKey?1:-1);return;}
  if(command&&event.key.toLowerCase()==='y'){event.preventDefault();restoreHistory(1);return;}
  if(command&&event.key.toLowerCase()==='c'){event.preventDefault();copySelected();return;}
  if(command&&event.key.toLowerCase()==='x'){event.preventDefault();cutSelected();return;}
  if(command&&event.key.toLowerCase()==='v'){event.preventDefault();pasteClipboard();return;}
  if(command&&event.key.toLowerCase()==='d'){event.preventDefault();duplicateSelected();return;}
  if(command&&event.key.toLowerCase()==='a'&&!typing){event.preventDefault();setSelection(nodes.filter(node=>!node.parent).map(node=>node.id));return;}
  if(command&&event.key.toLowerCase()==='k'){event.preventDefault();$('layer-search').focus();return;}
  if(event.key==='Delete'||event.key==='Backspace'){event.preventDefault();deleteSelected();return;}
  if(event.key==='Escape'){setSelection([]);$('mobile-dimmer').click();return;}
  if(!typing&&selected.length&&['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(event.key)){
    event.preventDefault();const distance=event.shiftKey?10:1;const dx=event.key==='ArrowLeft'?-distance:event.key==='ArrowRight'?distance:0;const dy=event.key==='ArrowUp'?-distance:event.key==='ArrowDown'?distance:0;
    selectedRoots().forEach(id=>{const node=getNode(id);node.x+=dx;node.y+=dy;});render();updatePanels();pushHistory();
  }
});
setupMobile();renderProjectMenu();renderPageOptions();$('canvas-width').value=BOARD.width;$('canvas-height').value=BOARD.height;artboard.style.width=`${BOARD.width}px`;artboard.style.height=`${BOARD.height}px`;workspace.style.setProperty('--board-width',`${BOARD.width}px`);document.querySelector('.artboard-size').textContent=`${BOARD.width} × ${BOARD.height}`;document.querySelector('.preview-copy span').textContent=`横屏 · ${BOARD.width} × ${BOARD.height}`;saveDocument();artboard.classList.toggle('show-grid',gridVisible);setZoom(Math.min(.88,($('canvas-viewport').clientWidth-44)/BOARD.width));
window.addEventListener('resize',()=>{if(!manualZoom)setZoom(Math.min(.88,($('canvas-viewport').clientWidth-44)/BOARD.width));});
render();updatePanels();
try{if(!localStorage.getItem(GUIDE_KEY))setTimeout(openGuide,500);}catch{}
