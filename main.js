



document.getElementById('calculate').addEventListener('click', function() {

  const heightInput = document.getElementById('height');
  const weightInput = document.getElementById('weight');
  
  if (!heightInput.value || !weightInput.value) {
    alert('Please enter both height and weight');
    return;
  }

  const height = parseFloat(heightInput.value) / 100; 
  const weight = parseFloat(weightInput.value);
  
  const bmi = (weight / (height * height)).toFixed(1);
  

  let category = '';
  if (bmi < 18.5) category = 'Underweight';
  else if (bmi < 25) category = 'Normal weight';
  else if (bmi < 30) category = 'Overweight';
  else category = 'Obese';
  
  const resultElement = document.getElementById('result');
  resultElement.innerHTML = `
    <h4>Your BMI: <strong>${bmi}</strong></h4>
    <p>Category: <strong>${category}</strong></p>
  `;
  resultElement.style.display = 'block';
});
