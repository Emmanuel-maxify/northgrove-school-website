// Pure estimation logic for the footprint estimator.
// Kept separate from the component so it can be checked independently.
//
// Model (simplified, planning-level — see ESTIMATOR.factorsNote):
//   operations  = employees × sector intensity (t CO2e / employee / year)
//   electricity = annual kWh × 0.386 kg CO2e / kWh  (US grid average) / 1000
//   flights     = round trips × 0.42 t CO2e (average domestic round trip)
// Total is presented as a range of ±30%.

export const ELECTRICITY_KG_PER_KWH = 0.386
export const FLIGHT_T_PER_ROUND_TRIP = 0.42
export const RANGE_SPREAD = 0.3

export function estimateFootprint({ perEmployee, employees, kwh, flights }) {
  const operations = perEmployee * employees
  const electricity = (kwh * ELECTRICITY_KG_PER_KWH) / 1000
  const travel = flights * FLIGHT_T_PER_ROUND_TRIP
  const total = operations + electricity + travel
  const parts = [
    { id: 'operations', label: 'Operations (sector intensity)', tonnes: operations },
    { id: 'electricity', label: 'Purchased electricity', tonnes: electricity },
    { id: 'travel', label: 'Business flights', tonnes: travel },
  ].sort((a, b) => b.tonnes - a.tonnes)
  return {
    parts,
    total,
    low: total * (1 - RANGE_SPREAD),
    high: total * (1 + RANGE_SPREAD),
    largest: parts[0].id,
  }
}

export const FIRST_STEPS = {
  operations: [
    'Start a Scope 1–3 inventory from source data, so this estimate is replaced by measured figures.',
    'Ask your largest suppliers for their reported emissions instead of relying on spend-based guesses.',
    'Set a baseline year now — reductions cannot be evidenced without one.',
  ],
  electricity: [
    'Get interval or monthly meter data for every site; you cannot manage what is billed annually in one line.',
    'Run an efficiency pass first — lighting, HVAC scheduling and idle loads are usually the cheapest tonnes.',
    'Appraise green tariffs or a PPA for the remaining load, and check what each option lets you claim.',
  ],
  travel: [
    'Pull a full year of travel records and rank routes; a small number of routes usually drives most flight emissions.',
    'Set a simple policy: rail or video first under a set distance, economy as default.',
    'Track flights per employee each quarter so the trend is visible, not anecdotal.',
  ],
}
