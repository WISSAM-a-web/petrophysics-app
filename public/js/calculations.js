function calculatePorosity() {
  let vp = parseFloat(document.getElementById('vp').value);
  let vt = parseFloat(document.getElementById('vt').value);
  let result = (vp/vt)*100;
  document.getElementById('result').innerText = "Porosity: " + result.toFixed(2) + "%";
}

function calculatePorosityTool() {
  let vp = parseFloat(document.getElementById('vpTool').value);
  let vt = parseFloat(document.getElementById('vtTool').value);
  let result = (vp/vt)*100;
  document.getElementById('resultTool').innerText = "Porosity: " + result.toFixed(2) + "%";
}

function calculateFlow() {
  let k = parseFloat(document.getElementById('k').value);
  let a = parseFloat(document.getElementById('a').value);
  document.getElementById('flowResult').innerText = "Flow = " + (k*a);
}

function calculateFlowTool() {
  let k = parseFloat(document.getElementById('kTool').value);
  let a = parseFloat(document.getElementById('aTool').value);
  document.getElementById('flowResultTool').innerText = "Flow = " + (k*a);
}

function calculateSaturation() {
  let s = parseFloat(document.getElementById('saturationValue').value);
  document.getElementById('saturationResult').innerText = "Saturation = " + s + "%";
}
