export function renderDemoBadge(config) {
  if (!config?.isDemo) return "";
  return `
    <div class="demo-badge" role="status" aria-label="Demo website preview">
      <span class="demo-badge__dot" aria-hidden="true"></span>
      <span>DEMO</span>
    </div>
  `;
}
