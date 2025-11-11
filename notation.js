
function mean(scores) {
  if (!Array.isArray(scores) || scores.length === 0) {
    return 0; 
  }
  const nums = scores.map(Number).filter(x => Number.isFinite(x));
  if (nums.length === 0) return 0;
  const sum = nums.reduce((acc, v) => acc + v, 0);
  return sum / nums.length;
}


module.exports = { mean };
