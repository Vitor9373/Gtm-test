let model, imageElement;

const URL = "./tm-my-image-model/"; // Substitua pelo seu link

async function loadModel() {
  model = await tmImage.load(URL + "model.json", URL + "metadata.json");
}

document.getElementById('imageInput').addEventListener('change', function(e) {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function(event) {
    const img = document.createElement('img');
    img.src = event.target.result;
    img.onload = () => imageElement = img;
    const preview = document.getElementById('preview');
    preview.innerHTML = '';
    preview.appendChild(img);
  };
  reader.readAsDataURL(file);
});

document.getElementById('predictBtn').addEventListener('click', async function() {
  if (!model) await loadModel();
  if (!imageElement) {
    document.getElementById('result').innerText = "Selecione uma imagem primeiro.";
    return;
  }
  const prediction = await model.predict(imageElement);
  // Ordena por probabilidade decrescente
  prediction.sort((a, b) => b.probability - a.probability);
  // Monta HTML com todas as classes
  let html = '<ul style="list-style:none;padding:0;margin:0;">';
  prediction.forEach((p, i) => {
    html += `<li style="margin-bottom:6px;${i===0?'font-weight:bold;color:#1d4ed8;':''}">`;
    html += `${p.className}: ${(p.probability*100).toFixed(2)}%`;
    if(i===0) html += ' <span style="background:#e0e7ff;color:#2563eb;padding:2px 8px;border-radius:8px;font-size:0.9em;margin-left:6px;">Mais provável</span>';
    html += '</li>';
  });
  html += '</ul>';
  document.getElementById('result').innerHTML = html;
});