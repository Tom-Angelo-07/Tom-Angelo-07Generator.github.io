function calculate(type) {
  let result, formulaText;

  if (type === 'pout') {
    let VL = parseFloat(document.getElementById('VL').value);
    let IL = parseFloat(document.getElementById('IL').value);
    if (isNaN(VL) || isNaN(IL)) return alert("กรอกค่าตัวเลขให้ครบ");
    result = VL * IL;
    formulaText = `Pout = ${VL} × ${IL} = ${result} W`;

  } else if (type === 'pin') {
    let Vin = parseFloat(document.getElementById('Vin').value);
    let Iin = parseFloat(document.getElementById('Iin').value);
    if (isNaN(Vin) || isNaN(Iin)) return alert("กรอกค่าตัวเลขให้ครบ");
    result = Vin * Iin;
    formulaText = `Pin = ${Vin} × ${Iin} = ${result} W`;

  } else if (type === 'nrge') {
    let Nonload = parseFloat(document.getElementById('Nonload').value);
    let Nload = parseFloat(document.getElementById('Nload').value);
    if (isNaN(Nonload) || isNaN(Nload) || Nload === 0) return alert("กรอกค่าตัวเลขให้ครบ");
    result = ((Nonload - Nload) / Nload) * 100;
    formulaText = `%NRge = ((${Nonload} - ${Nload}) ÷ ${Nload}) × 100 = ${result.toFixed(2)} %`;

  } else if (type === 'ia') {
    let Iin2 = parseFloat(document.getElementById('Iin2').value);
    let Ifm = parseFloat(document.getElementById('Ifm').value);
    if (isNaN(Iin2) || isNaN(Ifm)) return alert("กรอกค่าตัวเลขให้ครบ");
    result = Iin2 - Ifm;
    formulaText = `Ia = ${Iin2} - ${Ifm} = ${result} A`;

  } else if (type === 'torque') {
    let PoutTorque = parseFloat(document.getElementById('PoutTorque').value);
    let N = parseFloat(document.getElementById('N').value);
    if (isNaN(PoutTorque) || isNaN(N) || N === 0) return alert("กรอกค่าตัวเลขให้ครบ");
    result = (PoutTorque * 60) / (2 * Math.PI * N);
    formulaText = `T = (${PoutTorque} × 60) ÷ (2π × ${N}) = ${result.toFixed(2)} Nm`;
  } else if (type === 'efficiency') {
    let EffPout = parseFloat(document.getElementById('EffPout').value);
    let EffPin = parseFloat(document.getElementById('EffPin').value);
    if (isNaN(EffPout) || isNaN(EffPin) || EffPin === 0) return alert("กรอกค่าตัวเลขให้ครบและ Pin ต้องไม่เป็น 0");
    result = (EffPout / EffPin) * 100;
    formulaText = `η = (${EffPout} ÷ ${EffPin}) × 100% = ${result.toFixed(2)} %`;
  }


  saveHistory(formulaText);
  localStorage.setItem('lastResult', formulaText);
  window.location.href = 'result.html';
}

function saveHistory(entry) {
  let history = JSON.parse(localStorage.getItem('calcHistory')) || [];
  history.push(entry);
  localStorage.setItem('calcHistory', JSON.stringify(history));
}
function calculateAll() {
  let results = [];

  let Pout = null;
  let Pin = null;

  // Pout = VL x IL
  let VL = parseFloat(document.getElementById('VL').value);
  let IL = parseFloat(document.getElementById('IL').value);
  if (!isNaN(VL) && !isNaN(IL)) {
    Pout = VL * IL;
    results.push(`Pout = VL × IL = ${VL} × ${IL} = ${Pout.toFixed(2)} W`);
  }

  // Pin = Vin x Iin
  let Vin = parseFloat(document.getElementById('Vin').value);
  let Iin = parseFloat(document.getElementById('Iin').value);
  if (!isNaN(Vin) && !isNaN(Iin)) {
    Pin = Vin * Iin;
    results.push(`Pin = Vin × Iin = ${Vin} × ${Iin} = ${Pin.toFixed(2)} W`);
  }

  // %NRge
  let Nonload = parseFloat(document.getElementById('Nonload').value);
  let Nload = parseFloat(document.getElementById('Nload').value);
  if (!isNaN(Nonload) && !isNaN(Nload) && Nload !== 0) {
    let NRge = ((Nonload - Nload) / Nload) * 100;
    results.push(`%NRge = ((${Nonload} - ${Nload}) ÷ ${Nload}) × 100 = ${NRge.toFixed(2)} %`);
  }

  // Ia = Iin2 - Ifm
  let Iin2 = parseFloat(document.getElementById('Iin2').value);
  let Ifm = parseFloat(document.getElementById('Ifm').value);
  if (!isNaN(Iin2) && !isNaN(Ifm)) {
    let Ia = Iin2 - Ifm;
    results.push(`Ia = Iin - Ifm = ${Iin2} - ${Ifm} = ${Ia.toFixed(2)} A`);
  }

  // Torque T = (Pout × 60) / (2π × N)
  let N = parseFloat(document.getElementById('N').value);
  if (Pout !== null && !isNaN(N) && N !== 0) {
    let T = (Pout * 60) / (2 * Math.PI * N);
    results.push(`T = (Pout × 60) ÷ (2π × N) = (${Pout.toFixed(2)} × 60) ÷ (2π × ${N}) = ${T.toFixed(2)} Nm`);
  }

  // Efficiency η = (Pout / Pin) × 100%
  if (Pout !== null && Pin !== null && Pin !== 0) {
    let Eff = (Pout / Pin) * 100;
    results.push(`η = (Pout ÷ Pin) × 100% = (${Pout.toFixed(2)} ÷ ${Pin.toFixed(2)}) × 100% = ${Eff.toFixed(2)} %`);
  }

  if (results.length === 0) {
    alert("กรุณากรอกข้อมูลอย่างน้อยหนึ่งสูตร");
    return;
  }

  // เก็บผลลัพธ์ใน localStorage
  localStorage.setItem('allResults', JSON.stringify(results));
  window.location.href = "result.html";
}


function viewHistory() {
  let history = JSON.parse(localStorage.getItem('calcHistory')) || [];
  if (history.length === 0) {
    alert("ยังไม่มีประวัติการคำนวณ");
  } else {
    alert("ประวัติการคำนวณ:\n" + history.join("\n"));
  }
}
