document.getElementById('bookingForm').addEventListener('submit', function(e) {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const pickup = document.getElementById('pickup').value.trim();
  const dropoff = document.getElementById('dropoff').value.trim();
  const date = document.getElementById('date').value;
  const time = document.getElementById('time').value;
  const carType = document.getElementById('carType').value;

  if (!name || !pickup || !dropoff || !date || !time || !carType) {
    alert("Please fill in all fields.");
    return;
  }

  const summaryText = `
    Name: ${name} <br>
    Pickup: ${pickup} <br>
    Dropoff: ${dropoff} <br>
    Date: ${date} <br>
    Time: ${time} <br>
    Car Type: ${carType}
  `;

  document.getElementById('summaryText').innerHTML = summaryText;
  document.getElementById('summary').classList.remove('hidden');
});
