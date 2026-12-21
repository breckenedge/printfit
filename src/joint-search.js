// Dimensions in mm. Search a symmetric double dovetail with a straight
// central neck, sloped bearing faces and flat ends. The two keys float,
// so each half can move by its own clearance before the joint stops.
export function searchJoint() {
  let tried = 0, feasible = 0, best
  for (let w=10; w<=18; w++)
  for (let f=6; f<=18; f++)
  for (let a=5; a<=30; a++)
  for (let r=5; r<=40; r++) {
    tried++
    const waist=w/10, flare=f/10, start=a/10, run=r/10
    const slope=flare/run
    // Keep the original 0.25 mm design envelope for socket compatibility.
    const c=0.25
    const neck=2*(waist-c)
    const shell=3.5-waist-flare
    const pad=6-c-start-run-c*slope/(1+Math.hypot(1,slope))
    const land=start-0.30
    const bearing=flare-c
    // Keep printable lands on both sides of the shoulder, and preserve
    // a flat tip. Limit steepness to avoid fragile acute inside corners.
    if (neck<1.8 || shell<0.99999 || pad<1.2 || land<0.8 ||
        bearing<0.6 || slope>1.5) continue
    feasible++
    const pull=2*c*Math.hypot(1,slope)/slope
    // Minimize predicted pull slack relative to the weakest normalized
    // section. These ratios are geometric design targets, not stress data.
    const margin=Math.min(neck/2,shell/1.2,pad/1.6,land/1.6,bearing/1)
    const score=pull/margin
    if (!best || score<best.score || (score===best.score && pad>best.pad))
      best={score, pull, pad, profile:{waist,flare,start,run}}
  }
  if (!best) throw Error('No feasible joint')
  return {tried,feasible,...best}
}

export const bestProfile = searchJoint().profile
