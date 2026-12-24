/* QuoteShield repair-quote sanity widget — CC BY 4.0
 * https://creativecommons.org/licenses/by/4.0/
 * Embedded fallback: exact selected fields from data/benchmarks-2026.json, edition 2026.12.18.
 */
(function () {
  'use strict';
  const script = document.currentScript;
  const site = 'https://aoktaykilinc.github.io/auto-repair-cost-benchmarks/';
  const source = new URL('../data/benchmarks-2026.json', script && script.src || site + 'widgets/quote-sanity-widget.js');
  const FALLBACK = {"synthetic_dataset":{"dataset_version":"2026.12.18","kind":"synthetic_illustrative_reference_ranges","row_count":20,"synthetic_usd_hourly_rate_min":100,"synthetic_usd_hourly_rate_max":180},"operations":[{"operation_id":"front-brake-pads-rotors","operation_label":"Front pads and two rotors, one axle","safety_critical":true,"typical_labor_hours_range":{"min":1.2,"max":2.5,"unit":"hours","status":"synthetic_illustrative_not_book_time"},"usd_range_min":320,"usd_range_max":950,"synthetic_non_labor_usd_min":200,"synthetic_non_labor_usd_max":500,"overlapping_labor_notes":"Wheel and caliper access may be shared; ask for the combined per-axle allowance rather than two standalone jobs. Hardware and inspection can add work.","cad_reference_notes":"No Canadian price estimate or FX conversion. Request a same-scope local CAD parts/consumables allowance, vehicle-specific combined hours, labor rate, taxes and applicable fees.","data_kind":"synthetic_illustrative_reference_range_not_observed","license":"CC-BY-4.0"},{"operation_id":"rear-brakes-fluid-exchange","operation_label":"Rear pads and two rotors, one axle, plus brake-fluid exchange","safety_critical":true,"typical_labor_hours_range":{"min":1.8,"max":3.8,"unit":"hours","status":"synthetic_illustrative_not_book_time"},"usd_range_min":410,"usd_range_max":1240,"synthetic_non_labor_usd_min":230,"synthetic_non_labor_usd_max":550,"overlapping_labor_notes":"Pad and rotor access may overlap. Electronic parking-brake procedures and fluid exchange/bleeding may be distinct; confirm the combined scope.","cad_reference_notes":"No Canadian price estimate or FX conversion. Request a same-scope local CAD parts/consumables allowance, vehicle-specific combined hours, labor rate, taxes and applicable fees.","data_kind":"synthetic_illustrative_reference_range_not_observed","license":"CC-BY-4.0"},{"operation_id":"timing-belt-water-pump-kit","operation_label":"Timing belt, tensioner/idlers, timing-belt-driven water pump and coolant","safety_critical":true,"typical_labor_hours_range":{"min":3,"max":8,"unit":"hours","status":"synthetic_illustrative_not_book_time"},"usd_range_min":550,"usd_range_max":2140,"synthetic_non_labor_usd_min":250,"synthetic_non_labor_usd_max":700,"overlapping_labor_notes":"Timing-drive teardown is shared only on the matching engine design. Pump seals, coolant refill and verification still require work.","cad_reference_notes":"No Canadian price estimate or FX conversion. Request a same-scope local CAD parts/consumables allowance, vehicle-specific combined hours, labor rate, taxes and applicable fees.","data_kind":"synthetic_illustrative_reference_range_not_observed","license":"CC-BY-4.0"},{"operation_id":"alternator-accessory-belt","operation_label":"Alternator plus serpentine belt, conventional 12-V system","safety_critical":true,"typical_labor_hours_range":{"min":1,"max":3,"unit":"hours","status":"synthetic_illustrative_not_book_time"},"usd_range_min":350,"usd_range_max":1340,"synthetic_non_labor_usd_min":250,"synthetic_non_labor_usd_max":800,"overlapping_labor_notes":"Belt release is often included in alternator access; ask about incremental new-belt routing and separate electrical testing.","cad_reference_notes":"No Canadian price estimate or FX conversion. Request a same-scope local CAD parts/consumables allowance, vehicle-specific combined hours, labor rate, taxes and applicable fees.","data_kind":"synthetic_illustrative_reference_range_not_observed","license":"CC-BY-4.0"},{"operation_id":"ac-compressor-drier-recharge","operation_label":"A/C compressor, receiver/drier (where separately replaceable), recovery and recharge, standard non-EV system","safety_critical":false,"typical_labor_hours_range":{"min":2.5,"max":6,"unit":"hours","status":"synthetic_illustrative_not_book_time"},"usd_range_min":700,"usd_range_max":2380,"synthetic_non_labor_usd_min":450,"synthetic_non_labor_usd_max":1300,"overlapping_labor_notes":"Compressor and refrigerant service may share setup. Recovery, evacuation, leak checks, drier replacement and recharge can be distinct operations; contamination repairs are excluded.","cad_reference_notes":"No Canadian price estimate or FX conversion. Request a same-scope local CAD parts/consumables allowance, vehicle-specific combined hours, labor rate, taxes and applicable fees.","data_kind":"synthetic_illustrative_reference_range_not_observed","license":"CC-BY-4.0"},{"operation_id":"wheel-hub-and-rotor","operation_label":"One bolt-on wheel hub/bearing plus same-corner rotor; pads excluded","safety_critical":true,"typical_labor_hours_range":{"min":1.5,"max":4,"unit":"hours","status":"synthetic_illustrative_not_book_time"},"usd_range_min":330,"usd_range_max":1220,"synthetic_non_labor_usd_min":180,"synthetic_non_labor_usd_max":500,"overlapping_labor_notes":"Wheel, caliper and rotor removal may be shared; press-in bearing designs and extra axle access can change labor. Confirm whether same-axle brake work is separately required.","cad_reference_notes":"No Canadian price estimate or FX conversion. Request a same-scope local CAD parts/consumables allowance, vehicle-specific combined hours, labor rate, taxes and applicable fees.","data_kind":"synthetic_illustrative_reference_range_not_observed","license":"CC-BY-4.0"},{"operation_id":"check-engine-scan-targeted-test","operation_label":"Initial code retrieval plus a bounded targeted fault-isolation test; no replacement","safety_critical":false,"typical_labor_hours_range":{"min":0.5,"max":2,"unit":"hours","status":"synthetic_illustrative_not_book_time"},"usd_range_min":50,"usd_range_max":400,"synthetic_non_labor_usd_min":0,"synthetic_non_labor_usd_max":40,"overlapping_labor_notes":"Code retrieval can be part of diagnosis rather than a separate full charge; additional testing and any written diagnostic credit are distinct.","cad_reference_notes":"No Canadian price estimate or FX conversion. Request a same-scope local CAD parts/consumables allowance, vehicle-specific combined hours, labor rate, taxes and applicable fees.","data_kind":"synthetic_illustrative_reference_range_not_observed","license":"CC-BY-4.0"},{"operation_id":"oil-filter-tire-rotation","operation_label":"Engine oil and filter change plus rotation of four tires","safety_critical":true,"typical_labor_hours_range":{"min":0.5,"max":1,"unit":"hours","status":"synthetic_illustrative_not_book_time"},"usd_range_min":80,"usd_range_max":280,"synthetic_non_labor_usd_min":35,"synthetic_non_labor_usd_max":100,"overlapping_labor_notes":"Lift setup may be shared, but wheel handling, torque verification and fluid service are distinct tasks. Tire balancing and repairs excluded.","cad_reference_notes":"No Canadian price estimate or FX conversion. Request a same-scope local CAD parts/consumables allowance, vehicle-specific combined hours, labor rate, taxes and applicable fees.","data_kind":"synthetic_illustrative_reference_range_not_observed","license":"CC-BY-4.0"},{"operation_id":"coolant-exchange-pressure-test","operation_label":"Coolant exchange/refill and cooling-system pressure test; no coolant-leak repair","safety_critical":true,"typical_labor_hours_range":{"min":1,"max":2.5,"unit":"hours","status":"synthetic_illustrative_not_book_time"},"usd_range_min":130,"usd_range_max":570,"synthetic_non_labor_usd_min":35,"synthetic_non_labor_usd_max":120,"overlapping_labor_notes":"Coolant handling may share preparation; pressure testing and refill/bleeding are separate tasks. Ask whether any diagnosis is already authorized.","cad_reference_notes":"No Canadian price estimate or FX conversion. Request a same-scope local CAD parts/consumables allowance, vehicle-specific combined hours, labor rate, taxes and applicable fees.","data_kind":"synthetic_illustrative_reference_range_not_observed","license":"CC-BY-4.0"},{"operation_id":"transmission-pan-filter-fluid","operation_label":"Automatic transmission pan removal, serviceable filter and drain/refill (not a machine flush or rebuild)","safety_critical":false,"typical_labor_hours_range":{"min":1.5,"max":3.5,"unit":"hours","status":"synthetic_illustrative_not_book_time"},"usd_range_min":230,"usd_range_max":880,"synthetic_non_labor_usd_min":80,"synthetic_non_labor_usd_max":250,"overlapping_labor_notes":"Pan access and drain/refill may be shared with filter replacement. Gasket, fluid-level procedure and leak verification add scope.","cad_reference_notes":"No Canadian price estimate or FX conversion. Request a same-scope local CAD parts/consumables allowance, vehicle-specific combined hours, labor rate, taxes and applicable fees.","data_kind":"synthetic_illustrative_reference_range_not_observed","license":"CC-BY-4.0"},{"operation_id":"battery-test-register","operation_label":"12-V battery replacement, charging-system check and battery registration where required; no traction battery","safety_critical":false,"typical_labor_hours_range":{"min":0.5,"max":1.5,"unit":"hours","status":"synthetic_illustrative_not_book_time"},"usd_range_min":180,"usd_range_max":620,"synthetic_non_labor_usd_min":130,"synthetic_non_labor_usd_max":350,"overlapping_labor_notes":"Access and electrical testing may be shared. Registration/programming can require separate equipment and should match the vehicle.","cad_reference_notes":"No Canadian price estimate or FX conversion. Request a same-scope local CAD parts/consumables allowance, vehicle-specific combined hours, labor rate, taxes and applicable fees.","data_kind":"synthetic_illustrative_reference_range_not_observed","license":"CC-BY-4.0"},{"operation_id":"starter-circuit-test-replace","operation_label":"Starter replacement plus bounded starting-circuit verification","safety_critical":false,"typical_labor_hours_range":{"min":1.5,"max":4,"unit":"hours","status":"synthetic_illustrative_not_book_time"},"usd_range_min":310,"usd_range_max":1220,"synthetic_non_labor_usd_min":160,"synthetic_non_labor_usd_max":500,"overlapping_labor_notes":"Access may involve intake or undertray removal. Electrical diagnosis and post-repair verification may legitimately be distinct from replacement.","cad_reference_notes":"No Canadian price estimate or FX conversion. Request a same-scope local CAD parts/consumables allowance, vehicle-specific combined hours, labor rate, taxes and applicable fees.","data_kind":"synthetic_illustrative_reference_range_not_observed","license":"CC-BY-4.0"},{"operation_id":"spark-plugs-ignition-coils","operation_label":"Four spark plugs and four ignition coils, accessible four-cylinder gasoline engine","safety_critical":false,"typical_labor_hours_range":{"min":1,"max":3,"unit":"hours","status":"synthetic_illustrative_not_book_time"},"usd_range_min":190,"usd_range_max":1140,"synthetic_non_labor_usd_min":90,"synthetic_non_labor_usd_max":600,"overlapping_labor_notes":"The same ignition-coil and upper-cover removal may expose plugs; confirm quantities and whether access is already counted.","cad_reference_notes":"No Canadian price estimate or FX conversion. Request a same-scope local CAD parts/consumables allowance, vehicle-specific combined hours, labor rate, taxes and applicable fees.","data_kind":"synthetic_illustrative_reference_range_not_observed","license":"CC-BY-4.0"},{"operation_id":"valve-cover-gasket-spark-plugs","operation_label":"One valve-cover gasket and four spark plugs, accessible four-cylinder engine","safety_critical":false,"typical_labor_hours_range":{"min":1.5,"max":5,"unit":"hours","status":"synthetic_illustrative_not_book_time"},"usd_range_min":210,"usd_range_max":1150,"synthetic_non_labor_usd_min":60,"synthetic_non_labor_usd_max":250,"overlapping_labor_notes":"Coil and cover removal may overlap. Gasket surface preparation and plug replacement remain separate work; engine layout matters.","cad_reference_notes":"No Canadian price estimate or FX conversion. Request a same-scope local CAD parts/consumables allowance, vehicle-specific combined hours, labor rate, taxes and applicable fees.","data_kind":"synthetic_illustrative_reference_range_not_observed","license":"CC-BY-4.0"},{"operation_id":"front-struts-alignment","operation_label":"Two front complete strut assemblies plus four-wheel alignment check/adjustment","safety_critical":true,"typical_labor_hours_range":{"min":3,"max":6.5,"unit":"hours","status":"synthetic_illustrative_not_book_time"},"usd_range_min":650,"usd_range_max":2170,"synthetic_non_labor_usd_min":350,"synthetic_non_labor_usd_max":1000,"overlapping_labor_notes":"Access may overlap with nearby suspension components; alignment uses distinct measurement and adjustment time and is not automatically included.","cad_reference_notes":"No Canadian price estimate or FX conversion. Request a same-scope local CAD parts/consumables allowance, vehicle-specific combined hours, labor rate, taxes and applicable fees.","data_kind":"synthetic_illustrative_reference_range_not_observed","license":"CC-BY-4.0"},{"operation_id":"cv-axle-output-seal","operation_label":"One CV axle and accessible transmission output seal with fluid top-up","safety_critical":true,"typical_labor_hours_range":{"min":1.5,"max":4,"unit":"hours","status":"synthetic_illustrative_not_book_time"},"usd_range_min":300,"usd_range_max":1220,"synthetic_non_labor_usd_min":150,"synthetic_non_labor_usd_max":500,"overlapping_labor_notes":"Axle removal may expose the output seal; seal extraction, installation, fluid replenishment and leak verification still add work.","cad_reference_notes":"No Canadian price estimate or FX conversion. Request a same-scope local CAD parts/consumables allowance, vehicle-specific combined hours, labor rate, taxes and applicable fees.","data_kind":"synthetic_illustrative_reference_range_not_observed","license":"CC-BY-4.0"},{"operation_id":"radiator-hoses-coolant","operation_label":"Radiator, upper/lower hoses and coolant refill","safety_critical":true,"typical_labor_hours_range":{"min":2,"max":5,"unit":"hours","status":"synthetic_illustrative_not_book_time"},"usd_range_min":400,"usd_range_max":1500,"synthetic_non_labor_usd_min":200,"synthetic_non_labor_usd_max":600,"overlapping_labor_notes":"Cooling-system drain/refill and front-end access can be shared. Hose/clamp changes and bleeding remain distinct tasks.","cad_reference_notes":"No Canadian price estimate or FX conversion. Request a same-scope local CAD parts/consumables allowance, vehicle-specific combined hours, labor rate, taxes and applicable fees.","data_kind":"synthetic_illustrative_reference_range_not_observed","license":"CC-BY-4.0"},{"operation_id":"external-water-pump-thermostat","operation_label":"Externally accessible mechanically driven water pump, thermostat and coolant","safety_critical":true,"typical_labor_hours_range":{"min":2,"max":5,"unit":"hours","status":"synthetic_illustrative_not_book_time"},"usd_range_min":350,"usd_range_max":1350,"synthetic_non_labor_usd_min":150,"synthetic_non_labor_usd_max":450,"overlapping_labor_notes":"Drain/refill may be shared, but thermostat access can be remote. Excludes timing-drive teardown and electric pump systems.","cad_reference_notes":"No Canadian price estimate or FX conversion. Request a same-scope local CAD parts/consumables allowance, vehicle-specific combined hours, labor rate, taxes and applicable fees.","data_kind":"synthetic_illustrative_reference_range_not_observed","license":"CC-BY-4.0"},{"operation_id":"catalytic-converter-oxygen-sensor","operation_label":"One compatible direct-fit catalytic converter and one oxygen sensor; conventional gasoline vehicle","safety_critical":false,"typical_labor_hours_range":{"min":1.5,"max":5,"unit":"hours","status":"synthetic_illustrative_not_book_time"},"usd_range_min":550,"usd_range_max":2700,"synthetic_non_labor_usd_min":400,"synthetic_non_labor_usd_max":1800,"overlapping_labor_notes":"Exhaust/sensor access may overlap. Sensor diagnosis, electrical verification and compliant part selection remain distinct; seized fasteners and additional converters excluded.","cad_reference_notes":"No Canadian price estimate or FX conversion. Request a same-scope local CAD parts/consumables allowance, vehicle-specific combined hours, labor rate, taxes and applicable fees.","data_kind":"synthetic_illustrative_reference_range_not_observed","license":"CC-BY-4.0"},{"operation_id":"front-tie-rods-alignment","operation_label":"Two front outer tie-rod ends plus four-wheel alignment check/adjustment","safety_critical":true,"typical_labor_hours_range":{"min":2,"max":4,"unit":"hours","status":"synthetic_illustrative_not_book_time"},"usd_range_min":300,"usd_range_max":1070,"synthetic_non_labor_usd_min":100,"synthetic_non_labor_usd_max":350,"overlapping_labor_notes":"Wheel access may be shared, but replacing steering joints and measuring/adjusting alignment are distinct. Inner tie rods, steering rack and calibration excluded.","cad_reference_notes":"No Canadian price estimate or FX conversion. Request a same-scope local CAD parts/consumables allowance, vehicle-specific combined hours, labor rate, taxes and applicable fees.","data_kind":"synthetic_illustrative_reference_range_not_observed","license":"CC-BY-4.0"}]};
  const snippet = '<div data-quoteshield-widget>\n  <a href="https://quoteshield.seeitasone.com/try" target="_blank" rel="nofollow noopener">Powered by QuoteShield</a>\n</div>\n<script src="' + site + 'widgets/quote-sanity-widget.js" defer></script>';

  const style = `
    :host { display:block; min-width:0; color-scheme:light; }
    *, *::before, *::after { box-sizing:border-box; }
    .qs { font: 15px/1.5 system-ui,sans-serif; text-align:left; color:#183345; background:#fff; border:1px solid #c8d6dd; border-radius:14px; padding:clamp(12px,3vw,24px); max-width:100%; overflow-wrap:anywhere; }
    h2 { font-size:clamp(19px,4vw,25px); line-height:1.2; margin:0 0 8px; color:#153348; }
    h3 { font-size:16px; margin:0 0 6px; color:#153348; }
    p { margin:6px 0 12px; }
    label { display:grid; gap:4px; font-size:14px; font-weight:600; min-width:0; }
    select,input { width:100%; min-width:0; font:inherit; font-weight:400; color:#183345; background:#fff; border:1px solid #8da3b0; border-radius:6px; padding:9px; }
    select:focus-visible,input:focus-visible,summary:focus-visible,a:focus-visible { outline:3px solid #168c8a; outline-offset:2px; }
    .grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(min(100%,150px),1fr)); gap:10px; margin:12px 0; }
    .note { font-size:13px; color:#3e5868; }
    .panel { border:1px solid #ceDde1; background:#f3f8f8; padding:12px; border-radius:9px; margin:12px 0; }
    .result { margin:12px 0; }
    .result p { margin:5px 0; }
    .error { color:#9d2529; }
    .scope { font-weight:600; }
    details { border:1px solid #d5e0e5; border-radius:8px; padding:10px; }
    summary { cursor:pointer; font-weight:600; }
    footer { border-top:1px solid #d5e0e5; padding-top:12px; font-size:13px; }
    a { color:#075d78; text-decoration:underline; }
    .attribution { font-weight:700; }
  `;

  function valid(data) {
    const m = data && data.synthetic_dataset;
    const rows = data && data.operations;
    const range = (low, high) => Number.isFinite(low) && Number.isFinite(high) && low >= 0 && high >= low;
    return m && m.kind === 'synthetic_illustrative_reference_ranges' &&
      typeof m.dataset_version === 'string' &&
      range(m.synthetic_usd_hourly_rate_min, m.synthetic_usd_hourly_rate_max) &&
      Array.isArray(rows) && rows.length > 0 && rows.length === m.row_count &&
      new Set(rows.map(r => r && r.operation_id)).size === rows.length &&
      rows.every(r => r && typeof r.operation_id === 'string' && typeof r.operation_label === 'string' &&
        typeof r.overlapping_labor_notes === 'string' && typeof r.cad_reference_notes === 'string' &&
        typeof r.safety_critical === 'boolean' &&
        r.license === 'CC-BY-4.0' && r.data_kind === 'synthetic_illustrative_reference_range_not_observed' &&
        r.typical_labor_hours_range && r.typical_labor_hours_range.status === 'synthetic_illustrative_not_book_time' &&
        range(r.typical_labor_hours_range.min, r.typical_labor_hours_range.max) &&
        range(r.usd_range_min, r.usd_range_max) &&
        range(r.synthetic_non_labor_usd_min, r.synthetic_non_labor_usd_max));
  }

  async function getData() {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 3500);
    try {
      const response = await fetch(source.href, { credentials: 'omit', referrerPolicy: 'no-referrer', signal: controller.signal });
      if (!response.ok) throw new Error('Dataset unavailable');
      const data = await response.json();
      if (!valid(data)) throw new Error('Dataset schema mismatch');
      return { data, fallback: false };
    } catch (error) {
      return { data: FALLBACK, fallback: true };
    } finally { clearTimeout(timeout); }
  }

  function mount(host, loaded) {
    const data = loaded.data;
    const rows = data.operations;
    const meta = data.synthetic_dataset;
    const root = host.attachShadow({ mode: 'open' });
    const css = document.createElement('style'); css.textContent = style;
    root.append(css);
    const panel = document.createElement('section');
    panel.className = 'qs';
    panel.innerHTML = `
      <h2>Repair-quote sanity checker</h2>
      <p class="note">Synthetic / illustrative reference ranges, not measured prices or vehicle-specific book labor. For U.S. and Canadian passenger vehicles and light trucks.</p>
      <label>Repair scenario <select id="scenario"></select></label>
      <div class="grid">
        <label>Quote currency <select id="currency"><option value="USD">USD</option><option value="CAD">CAD</option></select></label>
        <label>Parts / required consumables <input id="parts" type="number" min="0" max="10000000" step="0.01" inputmode="decimal" placeholder="Optional"></label>
        <label>Labor <input id="labor" type="number" min="0" max="10000000" step="0.01" inputmode="decimal" placeholder="Optional"></label>
        <label>Shop supplies fee <input id="fee" type="number" min="0" max="10000000" step="0.01" inputmode="decimal" placeholder="Optional"></label>
      </div>
      <p id="currency-note" class="note">Enter same-scope amounts in USD. Blank means not supplied; enter 0 for no charge. Taxes, credits, deposits and unrelated work are excluded. Changing currency clears entered amounts; no conversion.</p>
      <details>
        <summary>Optional: check the shop's disclosed fee rule</summary>
        <div class="grid">
          <label>Fee basis <select id="basis"><option value="labor">Labor</option><option value="parts">Parts</option><option value="subtotal">Parts + labor</option></select></label>
          <label>Disclosed percentage (%) <input id="percent" type="number" min="0" max="100" step="0.01" inputmode="decimal" placeholder="Optional"></label>
          <label>Disclosed maximum fee <input id="cap" type="number" min="0" max="10000000" step="0.01" inputmode="decimal" placeholder="If specified"></label>
        </div>
        <p class="note">Only checks your supplied rule, before tax. Leave cap blank if the shop's rule specifies none. No assumed standard rate or legal cap.</p>
      </details>
      <div class="panel" aria-live="polite">
        <h3 id="reference-title">Illustrative reference</h3>
        <p id="scope" class="scope"></p>
        <p id="hours"></p><p id="range"></p><p id="components" class="note"></p>
        <p id="comparison"></p>
      </div>
      <div class="result" aria-live="polite">
        <p id="error" class="error"></p>
        <h3>Shop supplies arithmetic</h3>
        <p id="subtotal"></p><p id="ratios"></p><p id="fee-rule"></p>
        <p class="note">Ask which expenses the fee covers, what basis, percentage, minimum or cap applies, and whether disposal is separate. A percentage alone does not establish an incorrect charge.</p>
      </div>
      <div class="panel">
        <h3>Labor overlap questions</h3>
        <p id="overlap"></p><p class="note">Dollar amounts alone cannot establish duplicate labor. Ask for vehicle-specific combined hours and incremental tasks; do not subtract a hypothetical overlap discount from an already combined allowance.</p>
        <p id="safety" class="note"></p>
      </div>
      <footer>
        <p id="edition" class="note"></p>
        <a href="https://quoteshield.seeitasone.com/try" target="_blank" rel="nofollow noopener" class="attribution">Powered by QuoteShield</a> ·
        <a href="https://aoktaykilinc.github.io/auto-repair-cost-benchmarks/data/benchmarks-2026/" target="_blank" rel="noopener">Dataset &amp; methodology</a> ·
        <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>
        <p class="note">QuoteShield original hypothetical arithmetic, adapted for this widget. Inputs stay in this widget; there is no quote upload or analytics in its code.</p>
      </footer>`;
    root.append(panel);
    const $ = id => root.getElementById(id);
    const set = (id, value) => { $(id).textContent = value; };
    for (const row of rows) {
      const option = document.createElement('option');
      option.value = row.operation_id;
      option.textContent = row.operation_label;
      $('scenario').append(option);
    }
    const ids = ['parts','labor','fee','percent','cap'];
    const read = id => {
      const field = $(id);
      if (field.validity.badInput || !field.validity.valid) return NaN;
      return field.value === '' ? null : field.valueAsNumber;
    };
    const number = value => new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 }).format(value);
    function render() {
      const currency = $('currency').value;
      const usd = currency === 'USD';
      const money = n => currency + ' ' + new Intl.NumberFormat('en-US',{minimumFractionDigits:2,maximumFractionDigits:2}).format(n);
      const usdMoney = n => 'USD ' + number(n);
      const row = rows.find(r => r.operation_id === $('scenario').value) || rows[0];
      const h = row.typical_labor_hours_range;
      set('scope', row.operation_label);
      set('hours', 'Hypothetical combined billed hours: ' + number(h.min) + '–' + number(h.max) + ' hours (not book time).');
      set('range', usd ? 'Modeled same-scope parts / consumables + labor: ' + usdMoney(row.usd_range_min) + '–' + usdMoney(row.usd_range_max) + ' (before tax and separate fees).' : 'No synthetic CAD dollar bounds are provided. ' + row.cad_reference_notes);
      set('components', usd ? 'Model inputs: parts / necessary consumables ' + usdMoney(row.synthetic_non_labor_usd_min) + '–' + usdMoney(row.synthetic_non_labor_usd_max) + '; assumed labor rate ' + usdMoney(meta.synthetic_usd_hourly_rate_min) + '–' + usdMoney(meta.synthetic_usd_hourly_rate_max) + '/hour. See dataset for exclusions.' : 'USD figures are not converted or relabeled as CAD.');
      set('overlap', row.overlapping_labor_notes);
      set('safety', row.safety_critical ? 'Safety-sensitive scenario: confirm appropriate repair scope and urgency with a qualified technician. Pricing does not determine whether a vehicle is safe to drive.' : 'Pricing does not determine whether a vehicle is safe to drive or whether a repair can be deferred.');
      const [parts, labor, fee, percent, cap] = ids.map(read);
      const invalid = [parts,labor,fee,percent,cap].some(Number.isNaN);
      const sum = parts !== null && labor !== null ? parts + labor : null;
      set('error', invalid ? 'Use nonnegative amounts up to 10,000,000, and a percentage from 0 to 100, with up to two decimal places.' : '');
      ['comparison','subtotal','ratios','fee-rule'].forEach(id => set(id,''));
      if (invalid) return;
      if (sum === null) {
        set('subtotal','Enter both parts and labor to calculate the pre-fee subtotal.');
      } else {
        set('subtotal','Parts + labor: ' + money(sum) + (fee !== null ? ' · Including entered supplies fee: ' + money(sum + fee) : ' · Supplies fee not entered.'));
        if (usd) {
          const cents = Math.round(sum * 100);
          const relation = cents < row.usd_range_min * 100 ? 'below' : cents > row.usd_range_max * 100 ? 'above' : 'within';
          set('comparison','Entered parts + labor subtotal is ' + relation + ' the hypothetical range. Compare only matching scope, part grade and included consumables; this is not a pricing verdict.');
        }
      }
      if (fee === null) {
        set('ratios','Enter the supplies fee to calculate its share of labor and parts + labor.');
      } else {
        const ratio = (value, label) => value === null ? label + ' not entered' : value === 0 ? label + ' is zero; ratio undefined' : number(fee / value * 100) + '% of ' + label;
        set('ratios','Entered fee: ' + money(fee) + ' · ' + ratio(labor,'labor') + ' · ' + ratio(sum,'parts + labor') + '.');
      }
      if (percent !== null) {
        const basis = $('basis').value;
        const base = basis === 'labor' ? labor : basis === 'parts' ? parts : sum;
        if (base === null) {
          set('fee-rule','Enter the disclosed fee basis to check the rule.');
        } else {
          const expectedCents = Math.min(Math.round(Math.round(base * 100) * Math.round(percent * 100) / 10000), cap === null ? Infinity : Math.round(cap * 100));
          const expected = expectedCents / 100;
          let rule = 'Your disclosed rule calculates ' + money(expected) + (cap === null ? ' (no cap entered).' : ' (after entered cap).');
          if (fee !== null) {
            const diff = Math.round((fee - expected) * 100);
            rule += diff === 0 ? ' Entered fee matches this arithmetic.' : ' Entered fee is ' + money(Math.abs(diff)/100) + (diff > 0 ? ' higher' : ' lower') + ' than this calculation. Ask about minimums, rounding, inclusions or other terms.';
          }
          set('fee-rule',rule);
        }
      } else if (cap !== null) {
        set('fee-rule','Enter the disclosed percentage to calculate the capped rule.');
      }
    }
    set('edition', 'Dataset edition ' + meta.dataset_version + (loaded.fallback ? ' · bundled snapshot (live file unavailable).' : ' · live dataset file.'));
    $('currency').addEventListener('change', () => {
      ids.forEach(id => { $(id).value = ''; });
      set('currency-note', 'Currency changed to ' + $('currency').value + '; previous entries cleared. Blank means not supplied; enter 0 for no charge. Taxes, credits, deposits and unrelated work excluded. No currency conversion.');
      render();
    });
    ['scenario','basis'].forEach(id => $(id).addEventListener('change',render));
    ids.forEach(id => $(id).addEventListener('input',render));
    render();
  }

  function setupCopy() {
    for (const area of document.querySelectorAll('[data-quoteshield-snippet]')) {
      area.value = snippet;
    }
    for (const button of document.querySelectorAll('[data-quoteshield-copy]')) {
      if (button.dataset.qsCopyReady) continue;
      button.dataset.qsCopyReady = 'true';
      button.addEventListener('click', async () => {
        const area = document.querySelector('[data-quoteshield-snippet]');
        const status = document.querySelector('[data-quoteshield-copy-status]');
        if (!area || !status) return;
        try {
          await navigator.clipboard.writeText(snippet);
          status.textContent = 'Embed snippet copied.';
        } catch (error) {
          area.focus(); area.select();
          status.textContent = 'Snippet selected. Use your browser’s copy command.';
        }
      });
    }
  }

  async function start() {
    setupCopy();
    const hosts = Array.from(document.querySelectorAll('[data-quoteshield-widget]')).filter(host => !host.shadowRoot && !host.dataset.qsLoading);
    if (!hosts.length) return;
    hosts.forEach(host => { host.dataset.qsLoading = 'true'; });
    const loaded = await getData();
    for (const host of hosts) {
      try { mount(host, loaded); } catch (error) {
        // Preserve the host's fallback link if the browser cannot mount the widget.
        if (host.shadowRoot) {
          const fallback = document.createElement('slot');
          host.shadowRoot.replaceChildren(fallback);
        }
      } finally { delete host.dataset.qsLoading; }
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
  else start();
}());
