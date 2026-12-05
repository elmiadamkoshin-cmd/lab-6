// Name: Elmi Koshin

// Create variables
let modelName = "XYZ";
let duration = 0;

// Calculate total cost
function recalculate() {
  let costLabel = document.getElementById("calculated-cost");
  let totalCost;

  if (modelName === "XYZ") {
    totalCost = duration * 100;
  } else {
    totalCost = duration * 213;
  }

  costLabel.innerHTML = totalCost.toFixed(2);
}

// Switch Model button
let modelButton = document.getElementById("model-button");

function changeModel() {
  let modelLabel = document.getElementById("model-text");

  if (modelName === "XYZ") {
    modelName = "CPRG";
    modelLabel.innerHTML = "Model CPRG";
  } else {
    modelName = "XYZ";
    modelLabel.innerHTML = "Model XYZ";
  }

  recalculate();
}

modelButton.addEventListener("click", changeModel);

// Change Duration button
let durationButton = document.getElementById("duration-button");

function changeDuration() {
  let durationLabel = document.getElementById("duration-text");

  duration = prompt("Enter the number of days:");

  durationLabel.innerHTML = duration;

  recalculate();
}

durationButton.addEventListener("click", changeDuration);
