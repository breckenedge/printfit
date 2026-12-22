export const features = {
  split: 'Split oversized bins',
  lightweight: 'Lightweight printing',
  scoop: 'Finger scoops',
  rows: 'Stepped row heights',
  heights: 'Custom per-bin heights',
  color: 'Custom colors',
}

export const entries = {
  header: 'Header Pro opens',
  download: 'Gated download attempts',
  remove: 'Remove Pro options',
}

export const featureKeys = Object.fromEntries(Object.keys(features).map(id => [id, {
  try: 'ev_pro_try_' + id,
  download: 'ev_pro_download_' + id,
  remove: 'ev_pro_remove_' + id,
}]))

export function recordInterest(track, pro, action, active = [], previous = []) {
  if (pro) return
  if (action === 'header') return track('ev_pro_header')
  if (action === 'download' || action === 'remove') {
    if (!active.length) return
    track('ev_pro_' + action)
    for (const id of Object.keys(features)) {
      if (active.includes(id)) track(featureKeys[id][action])
    }
  } else if (Object.hasOwn(features, action) && active.includes(action) && !previous.includes(action)) {
    track(featureKeys[action].try)
  }
}
