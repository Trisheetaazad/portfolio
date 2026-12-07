const form = document.querySelector('#calculator');
const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
function calculate() {
  if (!form.reportValidity()) return;
  const values = Object.fromEntries(new FormData(form));
  const missed = Number(values.calls) * (1 - Number(values.answer) / 100) * (Number(values.rate) / 100) * Number(values.value);
  const loss = Number(values.bookings) * (Number(values.noShow) / 100) * Number(values.value);
  document.querySelector('#business-name').textContent = values.business || 'Revenue review';
  document.querySelector('#website').textContent = values.website ? `Website: ${values.website}` : '';
  document.querySelector('#missed').textContent = money.format(missed);
  document.querySelector('#loss').textContent = money.format(loss);
  document.querySelector('#missed-year').textContent = `${money.format(missed * 12)} / year`;
  document.querySelector('#loss-year').textContent = `${money.format(loss * 12)} / year`;
}
form.addEventListener('submit', event => { event.preventDefault(); calculate(); });
calculate();
