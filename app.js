/*
 * app.js
 * Tab switching and Mermaid rendering for LinkedIn MCP System Design.
 */

/* ── Tab switching ── */
function switchTab(i) {
  document.querySelectorAll('.tab').forEach((t, idx) =>
    t.classList.toggle('active', idx === i)
  );
  document.querySelectorAll('.section').forEach((s, idx) =>
    s.classList.toggle('active', idx === i)
  );
}

/* ── Mermaid render helper ── */
let renderCounter = 0;

async function renderDiagram(containerId, diagramKey) {
  const wrap = document.getElementById(containerId);
  if (!wrap) return;

  const src = DIAGRAMS[diagramKey];
  if (!src) {
    wrap.innerHTML = `<div class="diag-error">Unknown diagram key: "${diagramKey}"</div>`;
    return;
  }

  wrap.innerHTML = '<div class="diag-loading">Rendering diagram...</div>';

  try {
    const uid = 'mermaid_' + diagramKey + '_' + (++renderCounter);
    const { svg } = await mermaid.render(uid, src.trim());
    wrap.innerHTML = svg;
  } catch (err) {
    wrap.innerHTML =
      `<div class="diag-error">Render error in [${diagramKey}]:\n${err.message || err}</div>`;
    console.error('[diagrams]', diagramKey, err);
  }
}

/* ── Render all diagrams for the current visible tab ── */
async function renderAll() {
  const jobs = [
    // TAB 0
    ['diag-overview-arch',   'overview_arch'],
    // TAB 1
    ['diag-a1-component',    'a1_component'],
    ['diag-a1-seq-jobs',     'a1_seq_jobs'],
    ['diag-a1-seq-profile',  'a1_seq_profile'],
    // TAB 2
    ['diag-a2-component',    'a2_component'],
    ['diag-a2-seq-post',     'a2_seq_post'],
    ['diag-a2-seq-oauth',    'a2_seq_oauth'],
    // TAB 3
    ['diag-a3-component',    'a3_component'],
    ['diag-a3-seq-post',     'a3_seq_post'],
    ['diag-a3-seq-jobs',     'a3_seq_jobs'],
    // TAB 4
    ['diag-data-erd',        'data_erd'],
    // TAB 5
    ['diag-decision',        'decision'],
    ['diag-prod-arch',       'prod_arch'],
  ];

  // Render sequentially to avoid Mermaid ID collisions
  for (const [id, key] of jobs) {
    await renderDiagram(id, key);
  }
}

/* ── Boot ── */
document.addEventListener('DOMContentLoaded', () => {
  mermaid.initialize({
    startOnLoad: false,
    theme: 'dark',
    themeVariables: {
      background:          '#0a0c10',
      mainBkg:             '#0f1117',
      nodeBorder:          '#2a3142',
      lineColor:           '#5a6478',
      primaryTextColor:    '#e2e8f0',
      secondaryTextColor:  '#8892a4',
      tertiaryTextColor:   '#e2e8f0',
      fontFamily:          'JetBrains Mono, monospace',
      fontSize:            '13px',
      clusterBkg:          '#0f1117',
      clusterBorder:       '#2a3142',
      edgeLabelBackground: '#0a0c10',
      // sequence specific
      actorBkg:            '#161b24',
      actorBorder:         '#3a4458',
      actorTextColor:      '#e2e8f0',
      actorLineColor:      '#2a3142',
      signalColor:         '#8892a4',
      signalTextColor:     '#e2e8f0',
      labelBoxBkgColor:    '#0f1117',
      labelBoxBorderColor: '#2a3142',
      labelTextColor:      '#e2e8f0',
      noteBkgColor:        '#161b24',
      noteBorderColor:     '#3a4458',
      noteTextColor:       '#e2e8f0',
      activationBorderColor: '#a78bfa',
      activationBkgColor:    '#1e1040',
      // er diagram
      attributeBackgroundColorEven: '#0f1117',
      attributeBackgroundColorOdd:  '#161b24',
    }
  });

  renderAll();
});
