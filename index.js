const qiymatinp = document.getElementById("qiymatinp");
const Birlikdan1 = document.getElementById("Birlikdanone");
const Birlikdan2 = document.getElementById("Birlikdantwo");
const btn = document.getElementById("btn");
const natija = document.getElementById("natija");

function tekshir() {
  if (qiymatinp.value && Birlikdan1.value && Birlikdan2.value) {
    btn.disabled = false;
  } else {
    btn.disabled = true;
  }
}

qiymatinp.addEventListener("input", tekshir);
Birlikdan1.addEventListener("change", tekshir);
Birlikdan2.addEventListener("change", tekshir);

btn.addEventListener("click", function () {
  const qiymat = parseFloat(qiymatinp.value);
  const dan = Birlikdan1.value;
  const ga = Birlikdan2.value;

  let selsiy;
  if (dan === "C") selsiy = qiymat; 
  if (dan === "F") selsiy = (qiymat - 32) * 5 / 9;
  if (dan === "K") selsiy = qiymat - 273.15;

  let natijaQiymat;
  if (ga === "C") natijaQiymat = selsiy;
  if (ga === "F") natijaQiymat = selsiy * 9 / 5 + 32;
  if (ga === "K") natijaQiymat = selsiy + 273.15;

  natijaQiymat = Math.round(natijaQiymat * 100) / 100;

  natija.textContent = qiymat + " " + dan + " = " + natijaQiymat + " " + ga;
});