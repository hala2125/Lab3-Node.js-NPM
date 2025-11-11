
function exf(s, n) {
  
  n = Number(n);
  if (!Number.isFinite(n) || n < 0) {
    console.error("Le deuxième argument doit être un entier >= 0");
    return;
  }
  
  for (let i = 0; i < n; i++) {
    console.log(s);
  }
}


exf("echo", 5);
exf("JS from server", 10);
