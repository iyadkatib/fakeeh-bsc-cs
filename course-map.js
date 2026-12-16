(() => {
'use strict';
const {courses, categories, semesters} = JSON.parse(document.getElementById('map-data').textContent);
function showCourse(id) {
  const c = courses[id];
  if (c.choices) {
    document.querySelector('.map-choices').open = true;
    selectors.get(id).focus();
  } else document.dispatchEvent(new CustomEvent('course-preview',{detail:c.slug}));
}
const byId = (id) => document.getElementById(id);
const records = new Map(Object.entries(courses));

function element(tag, className, value) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (value !== undefined) node.textContent = value;
  return node;
}

function button(className, label, onClick) {
  const node = element("button", className, label);
  node.type = "button";
  node.addEventListener("click", onClick);
  return node;
}

function courseLabel(id) {
  const course = courses[id];
  return course ? [course.code, course.name].filter(Boolean).join(" · ") : id;
}

function creditLabel(credits) {
  return credits == null ? "Pending" : `${credits} ${credits === 1 ? "credit" : "credits"}`;
}

function courseTile(course, className, onClick, showCredits = false) {
  const node = button(className, undefined, onClick);
  node.dataset.category = course.category;
  if(!course.choices) node.setAttribute("aria-haspopup", "dialog");
  const category = categories[course.category];
  node.append(
    element("span", "course-code", course.code || category),
    element("span", "course-name", course.name)
  );
  if (showCredits) {
    const credit = course.credits == null ? "" : ` · ${creditLabel(course.credits)}`;
    node.append(element("span", "course-tag", category + credit));
  }
  return node;
}

const mapViewport = byId("map-viewport");
const mapSpace = byId("map-space");
const mapCanvas = byId("map-canvas");
const mapSelect = byId("map-select");
const nodeWidth = 156;
const nodeHeight = 84;
const columnGap = 12;
const sideInset = 47;
const bandHeight = 147;
const mapBands = semesters.map((semester, index) => ({
  label: `Semester ${index + 1}`,
  details: `Year ${semester.year} · ${creditLabel(semester.credits)}`,
  courses: semester.courses
}));
const largestSemester = Math.max(...mapBands.map((band) => band.courses.length));
const mapWidth = Math.max(680, 2 * sideInset + largestSemester * (nodeWidth + columnGap) - columnGap);
const mapHeight = mapBands.length * bandHeight + 10;
const positions = new Map();
const mapNodes = new Map();
const links = [];
let selection = "";
let scale = 1;
let fitMap = false;

function position(node, x, y, width, height) {
  Object.assign(node.style, { left: `${x}px`, top: `${y}px`, width: `${width}px`, height: `${height}px` });
}

function svgElement(tag, attributes) {
  const node = document.createElementNS("http://www.w3.org/2000/svg", tag);
  Object.entries(attributes).forEach(([key, value]) => node.setAttribute(key, value));
  return node;
}

function buildMap() {
  mapCanvas.replaceChildren();
  byId("map-legend").replaceChildren();
  mapSelect.replaceChildren(element("option", null, "Choose a course"));
  mapSelect.firstChild.value = "";
  positions.clear();mapNodes.clear();links.length=0;
  Object.assign(mapCanvas.style, { width: `${mapWidth}px`, height: `${mapHeight}px` });
  const visibleCategories = new Set(mapBands.flatMap((band) => band.courses.map((id) => courses[id].category)));
  const legend = byId("map-legend");
  Object.entries(categories).forEach(([category, label]) => {
    if (!visibleCategories.has(category)) return;
    const item = element("span", "legend-item");
    const swatch = element("i", "legend-swatch");
    swatch.dataset.category = category;
    item.append(swatch, document.createTextNode(label));
    legend.append(item);
  });

  const edges = svgElement("svg", { class: "map-edges", width: mapWidth, height: mapHeight, "aria-hidden": "true" });
  const defs = svgElement("defs", {});
  const marker = svgElement("marker", { id: "prerequisite-arrow", viewBox: "0 0 8 8", refX: 7, refY: 4, markerWidth: 6, markerHeight: 6, orient: "auto" });
  marker.append(svgElement("path", { d: "M 0 0 L 8 4 L 0 8 z", fill: "#3a8494" }));
  defs.append(marker);
  edges.append(defs);

  const courseButtons = [];
  mapBands.forEach((semester, index) => {
    const bandY = index * bandHeight + 8;
    const band = element("div", "map-band");
    band.append(element("strong", null, semester.label), element("span", null, semester.details));
    position(band, sideInset - 12, bandY, mapWidth - 2 * (sideInset - 12), bandHeight - 14);
    mapCanvas.append(band);
    const group = document.createElement("optgroup");
    group.label = semester.label;
    const startX = (mapWidth - semester.courses.length * (nodeWidth + columnGap) + columnGap) / 2;
    semester.courses.forEach((id, column) => {
      const x = startX + column * (nodeWidth + columnGap);
      const y = bandY + 31;
      const course = records.get(id);
      const node = courseTile(course, "course-tile map-course", () => {
        focusCourse(id);
        showCourse(id);
      });
      position(node, x, y, nodeWidth, nodeHeight);
      mapNodes.set(id, node);
      positions.set(id, { x, y, row: index });
      courseButtons.push(node);
      const option = element("option", null, courseLabel(id));
      option.value = id;
      group.append(option);
    });
    mapSelect.append(group);
  });

  for (const id of positions.keys()) {
    courses[id].prerequisites.filter((from) => positions.has(from)).forEach((from) => addLink(from, id));
  }
  for (const [id,pt] of positions) {
    for (const from of courses[id].together) {
      const prev=positions.get(from);
      const x=Math.min(pt.x,prev.x)+nodeWidth;
      const y=pt.y+nodeHeight/2;
      const line=svgElement("path",{class:"map-edge paired",d:`M ${x} ${y} H ${Math.max(pt.x,prev.x)}`});
      edges.append(line);
      links.push({from,to:id,line,paired:true});
    }
  }
  const edgeLegend = element("span", "legend-item");
  edgeLegend.append(element("i", "legend-edge"), document.createTextNode("Prerequisite"));
  const pair = element("span","legend-item");
  pair.append(element("i","legend-edge paired"),document.createTextNode("Taken together"));
  legend.append(edgeLegend,pair);

  function addLink(from, to) {
    const a = positions.get(from);
    const b = positions.get(to);
    const x1 = a.x + nodeWidth / 2;
    const x2 = b.x + nodeWidth / 2;
    const y1 = a.y + nodeHeight;
    const y2 = b.y - 2;
    const middle = (y1 + y2) / 2;
    let path = `M ${x1} ${y1} C ${x1} ${middle}, ${x2} ${middle}, ${x2} ${y2}`;
    if (b.row - a.row > 1) {
      const laneOffset = 9 + (links.length % 5) * 5;
      const lane = x1 + x2 < mapWidth ? laneOffset : mapWidth - laneOffset;
      const out = y1 + 14;
      const into = y2 - 18;
      path = `M ${x1} ${y1} Q ${x1} ${out}, ${lane} ${out} L ${lane} ${into} Q ${x2} ${into}, ${x2} ${y2}`;
    }
    const line = svgElement("path", { class: "map-edge", d: path, "marker-end": "url(#prerequisite-arrow)" });
    edges.append(line);
    links.push({ from, to, line });
  }

  mapCanvas.append(edges, ...courseButtons);
}

function focusCourse(id, scroll = false) {
  selection = id;
  mapSelect.value = id;
  const neighbors = new Set();
  const before=[], after=[], paired=[];

  links.forEach(({ from, to, line, paired: same }) => {
    const active = Boolean(id) && (from === id || to === id);
    line.classList.toggle("active-edge", active);
    line.classList.toggle("muted-edge", Boolean(id) && !active);
    if (!active) return;
    neighbors.add(from === id ? to : from);
    if(same) paired.push(from===id?to:from);
    else if(to===id) before.push(from);
    else after.push(to);
  });
  if (courses[id]?.requiresTerms) semesters.slice(0,courses[id].requiresTerms).forEach(t=>t.courses.forEach(k=>neighbors.add(k)));
  for (const [key, node] of mapNodes) {
    node.classList.toggle("is-selected", key === id);
    node.classList.toggle("is-related", neighbors.has(key));
  }
  byId("map-clear").hidden = !id;
  if (!id) {
    byId("map-focus").textContent = "Select a course to highlight its connections.";
    return;
  }

  const summary = [courseLabel(id),courses[id].note,
    before.length && "Prerequisites: "+before.join(", "),
    paired.length && !courses[id].note && "Taken with "+paired.join(", "),
    after.length && "Required for: "+after.join(", ")].filter(Boolean);
  if(summary.length===1) summary.push("No direct links in this plan");
  byId("map-focus").textContent = summary.join(" · ");
  if (scroll) centerCourse(id);
}

function centerCourse(id) {
  const { x, y } = positions.get(id);
  mapViewport.scrollTo({
    left: (x + nodeWidth / 2) * scale - mapViewport.clientWidth / 2,
    top: (y + nodeHeight / 2) * scale - mapViewport.clientHeight / 2
  });
}

function zoomTo(nextScale) {
  const previous = scale;
  const focusX = (mapViewport.scrollLeft + mapViewport.clientWidth / 2) / previous;
  const focusY = mapViewport.scrollTop / previous;
  scale = nextScale;
  mapSpace.style.width = `${Math.ceil(mapWidth * scale)}px`;
  mapSpace.style.height = `${Math.ceil(mapHeight * scale)}px`;
  mapCanvas.style.transform = `scale(${scale})`;
  byId("zoom-value").textContent = `${Math.round(scale * 100)}%`;
  byId("zoom-in").disabled = scale >= 1.5;
  byId("zoom-out").disabled = scale <= .25;
  if (selection) centerCourse(selection);
  else mapViewport.scrollTo({ left: focusX * scale - mapViewport.clientWidth / 2, top: focusY * scale });
}

function zoomBy(delta) {
  fitMap = false;
  zoomTo(Math.max(.25, Math.min(1.5, scale + delta)));
}

function fitWidth() {
  fitMap = true;
  zoomTo(Math.min(1.5, mapViewport.clientWidth / mapWidth));
}

const selectors = new Map();
semesters.forEach((term,i)=>term.courses.forEach((slot,j)=>{
  if (!courses[slot].choices) return;
  const label=element("label",null,"Semester "+(i+1)+" · "+slot);
  const sel=element("select");
  selectors.set(slot,sel);
  for(const key of [slot,...courses[slot].choices]){
    const opt=element("option",null,key===slot?"Choose a course":courseLabel(key));
    opt.value=key;sel.append(opt);
  }
  sel.value=slot;
  sel.addEventListener("change",()=>{
    mapBands[i].courses=[...mapBands[i].courses];
    mapBands[i].courses[j]=sel.value;
    const chosen=new Set([...selectors.values()].map(x=>x.value));
    selectors.forEach(select=>Array.from(select.options).forEach(opt=>opt.disabled=chosen.has(opt.value)&&select.value!==opt.value));
    buildMap();focusCourse(sel.value,true);
  });
  label.append(sel);byId("slot-choices").append(label);
}));
buildMap();
if (mapViewport.clientWidth >= mapWidth * .75) fitWidth();
else {zoomTo(.75);mapViewport.scrollTo({top:0,left:0});}
byId("zoom-out").addEventListener("click", () => zoomBy(-.15));
byId("zoom-in").addEventListener("click", () => zoomBy(.15));
byId("zoom-fit").addEventListener("click", fitWidth);
byId("map-clear").addEventListener("click", () => {
  focusCourse("");
  mapSelect.focus();
});
mapSelect.addEventListener("change", () => focusCourse(mapSelect.value, true));
new ResizeObserver(() => { if (fitMap) fitWidth(); }).observe(mapViewport);


})();
