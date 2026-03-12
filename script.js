function updateProgress() {
  const totalGoal = parseFloat(document.getElementById('totalGoal').value);
  const saved = parseFloat(document.getElementById('savedAmount').value);

  if (isNaN(totalGoal) || isNaN(saved) || totalGoal <= 0) {
    alert("Please enter valid numbers for both fields.");
    return;
  }

  // Calculate sub-goals
  const monthGoal = totalGoal / 12;
  const weekGoal = totalGoal / 52;
  const dayGoal = totalGoal / 365;

  const monthSaved = saved / (totalGoal / monthGoal);
  const weekSaved = saved / (totalGoal / weekGoal);
  const daySaved = saved / (totalGoal / dayGoal);

  updateBar('yearBar', saved / totalGoal, 'yearText', saved, totalGoal);
  updateBar('monthBar', monthSaved / monthGoal, 'monthText', monthSaved, monthGoal);
  updateBar('weekBar', weekSaved / weekGoal, 'weekText', weekSaved, weekGoal);
  updateBar('dayBar', daySaved / dayGoal, 'dayText', daySaved, dayGoal);
}

function updateBar(barId, percent, textId, value, goal) {
  const bar = document.getElementById(barId);
  const text = document.getElementById(textId);
  const progress = Math.min(100, (percent * 100).toFixed(2));
  bar.style.width = `${progress}%`;
  text.textContent = `₹${value.toFixed(2)} / ₹${goal.toFixed(2)} (${progress}%)`;
}
