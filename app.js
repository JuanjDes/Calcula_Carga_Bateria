"use strict";

const MAX_AMPS = 150;
const FULL_CHARGE_HOURS_AT_MAX = 2;
const REFERENCE_BATTERY_CAPACITY_KWH = 200;

const form = document.getElementById("chargeForm");
const result = document.getElementById("result");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const selectedBatteryModel = document.querySelector('input[name="batteryCapacity"]:checked');
  const batteryCapacity = Number(selectedBatteryModel?.value);
  const batteryModelName = selectedBatteryModel?.parentElement.textContent.trim();
  const currentBattery = Number(document.getElementById("currentBattery").value);
  const targetBattery = Number(document.getElementById("targetBattery").value);
  const hours = Number(document.getElementById("hours").value);

  result.className = "result";

  if (!Number.isFinite(batteryCapacity) || batteryCapacity <= 0) {
    showResult("error", "Selecciona un modelo de batería válido.");
    return;
  }

  if (!isValidPercentage(currentBattery) || !isValidPercentage(targetBattery)) {
    showResult("error", "Los porcentajes deben estar entre 0 y 100.");
    return;
  }

  if (targetBattery <= currentBattery) {
    showResult("error", "La batería objetivo debe ser mayor que la batería actual.");
    return;
  }

  if (!Number.isFinite(hours) || hours <= 0) {
    showResult("error", "Introduce un número de horas válido.");
    return;
  }

  const percentToCharge = (targetBattery - currentBattery) / 100;
  const capacityFactor = batteryCapacity / REFERENCE_BATTERY_CAPACITY_KWH;
  const requiredAmps =
    (MAX_AMPS * FULL_CHARGE_HOURS_AT_MAX * capacityFactor * percentToCharge) / hours;

  const estimatedHoursAtMax = FULL_CHARGE_HOURS_AT_MAX * capacityFactor * percentToCharge;

  if (requiredAmps > MAX_AMPS) {
    showResult(
      "warning",
      `
        <p>Para cargar el modelo ${batteryModelName} (${batteryCapacity} kWh) del ${currentBattery}% al ${targetBattery}% en ${hours} h necesitarías:</p>
        <p><strong>${requiredAmps.toFixed(1)} A</strong></p>
        <p>Pero el máximo permitido es ${MAX_AMPS} A.</p>
        <p>Tiempo mínimo aproximado a ${MAX_AMPS} A: <strong>${estimatedHoursAtMax.toFixed(2)} h</strong></p>
      `
    );
    return;
  }

  showResult(
    "ok",
    `
      <p>Para cargar el modelo ${batteryModelName} (${batteryCapacity} kWh) del ${currentBattery}% al ${targetBattery}% en ${hours} h:</p>
      <p>Poner aproximadamente:</p>
      <p><strong>${requiredAmps.toFixed(1)} A</strong></p>
      <p>Equivale a cargar un ${(percentToCharge * 100).toFixed(0)}% de batería.</p>
    `
  );
});

function isValidPercentage(value) {
  return Number.isFinite(value) && value >= 0 && value <= 100;
}

function showResult(type, html) {
  result.classList.remove("hidden", "ok", "warning", "error");
  result.classList.add(type);
  result.innerHTML = html;
}