const MODEL_URL = "./model/model.json";
const METADATA_URL = "./model/metadata.json";

let model = null;
let selectedFile = null;

const imageInput = document.getElementById("imageInput");
const preview = document.getElementById("preview");
const uploadContent = document.getElementById("uploadContent");
const changeHint = document.getElementById("changeHint");
const predictBtn = document.getElementById("predictBtn");
const resetBtn = document.getElementById("resetBtn");
const dropzone = document.getElementById("dropzone");
const modelStatus = document.getElementById("modelStatus");
const resultEmpty = document.getElementById("resultEmpty");
const resultContent = document.getElementById("resultContent");

async function loadModel() {
  try {
    modelStatus.textContent = "Loading model";
    model = await tmImage.load(MODEL_URL, METADATA_URL);
    modelStatus.innerHTML = '<span class="status-dot"></span> Model ready';
    modelStatus.classList.add("ready");
    predictBtn.disabled = !selectedFile;
  } catch (error) {
    console.error("Model loading failed:", error);
    modelStatus.textContent = "Could not load model";
    modelStatus.classList.add("error");
    resultEmpty.querySelector("strong").textContent = "Model could not be loaded";
    resultEmpty.querySelector("span").textContent =
      "Run this project using a local web server and check that the model folder is present.";
  }
}

function showImage(file) {
  if (!file || !file.type.startsWith("image/")) {
    alert("Please choose a valid image file.");
    return;
  }
  selectedFile = file;
  preview.src = URL.createObjectURL(file);
  preview.hidden = false;
  uploadContent.hidden = true;
  changeHint.hidden = false;
  predictBtn.disabled = !model;
  resultContent.hidden = true;
  resultEmpty.hidden = false;
}

imageInput.addEventListener("change", event => showImage(event.target.files[0]));

["dragenter", "dragover"].forEach(name => {
  dropzone.addEventListener(name, event => {
    event.preventDefault();
    dropzone.classList.add("dragover");
  });
});
["dragleave", "drop"].forEach(name => {
  dropzone.addEventListener(name, event => {
    event.preventDefault();
    dropzone.classList.remove("dragover");
  });
});
dropzone.addEventListener("drop", event => {
  const file = event.dataTransfer.files[0];
  showImage(file);
});

predictBtn.addEventListener("click", async () => {
  if (!model || !selectedFile) return;
  predictBtn.disabled = true;
  predictBtn.textContent = "Analyzing...";
  try {
    const predictions = await model.predict(preview);
    predictions.sort((a, b) => b.probability - a.probability);
    const winner = predictions[0];
    document.getElementById("predictionName").textContent = winner.className;
    document.getElementById("predictionConfidence").textContent =
      `${(winner.probability * 100).toFixed(1)}% confidence`;
    document.getElementById("predictionIcon").textContent =
      winner.className.toLowerCase().includes("cat") ? "🐱" :
      winner.className.toLowerCase().includes("dog") ? "🐶" : "🐾";

    const scoreList = document.getElementById("scoreList");
    scoreList.innerHTML = "";
    predictions.forEach(item => {
      const percent = item.probability * 100;
      const row = document.createElement("div");
      row.className = "score-row";
      const label = document.createElement("span");
      label.textContent = item.className;
      const track = document.createElement("div");
      track.className = "score-track";
      const fill = document.createElement("div");
      fill.className = "score-fill";
      fill.style.width = `${percent}%`;
      track.appendChild(fill);
      const value = document.createElement("span");
      value.className = "score-value";
      value.textContent = `${percent.toFixed(1)}%`;
      row.append(label, track, value);
      scoreList.appendChild(row);
    });
    resultEmpty.hidden = true;
    resultContent.hidden = false;
  } catch (error) {
    console.error("Prediction failed:", error);
    alert("Prediction failed. Please try another image.");
  } finally {
    predictBtn.disabled = !model;
    predictBtn.innerHTML = 'Classify image <span>↗</span>';
  }
});

resetBtn.addEventListener("click", () => {
  selectedFile = null;
  imageInput.value = "";
  preview.removeAttribute("src");
  preview.hidden = true;
  uploadContent.hidden = false;
  changeHint.hidden = true;
  predictBtn.disabled = !model;
  resultContent.hidden = true;
  resultEmpty.hidden = false;
});

loadModel();
