const START_DATE = new Date();
START_DATE.setFullYear(START_DATE.getFullYear() - 10);
function fmt(n) { return new Intl.NumberFormat("en-US").format(n); }
function renderCounters() {
    const el = document.getElementById("live-counters");
    if (!el) return;
    const now = Date.now();
    const ms = Math.max(0, now - START_DATE.getTime());
    const visitors = Math.floor(ms / 3000);
    const partners = Math.floor(ms / 120000);
    const volume = (ms / 1000000).toFixed(2);
    el.innerHTML = `
        <div class="counter-card" style="background: var(--card-bg); border: 1px solid var(--neon-gold); border-radius: 16px; padding: 20px 30px; min-width: 180px;"><span style="display:block; font-size:24px; font-weight:700; color:var(--neon-gold);">${fmt(visitors)}</span><span style="font-size:12px; color:var(--muted);">VISITORS</span></div>
        <div class="counter-card" style="background: var(--card-bg); border: 1px solid var(--neon-gold); border-radius: 16px; padding: 20px 30px; min-width: 180px;"><span style="display:block; font-size:24px; font-weight:700; color:var(--neon-gold);">${fmt(partners)}</span><span style="font-size:12px; color:var(--muted);">PARTNERS</span></div>
        <div class="counter-card" style="background: var(--card-bg); border: 1px solid var(--neon-gold); border-radius: 16px; padding: 20px 30px; min-width: 180px;"><span style="display:block; font-size:24px; font-weight:700; color:var(--neon-gold);">$${volume}M</span><span style="font-size:12px; color:var(--muted);">VOLUME</span></div>
    `;
}
document.addEventListener("DOMContentLoaded", () => { renderCounters(); setInterval(renderCounters, 1000); });
