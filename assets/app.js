let addressData = {};

fetch('data/thai_address_map.json')
  .then(res => res.json())
  .then(data => {
    addressData = data;
    const provinceSelect = document.getElementById('province');
    Object.keys(addressData).forEach(province => {
      const opt = document.createElement('option');
      opt.value = province;
      opt.textContent = province;
      provinceSelect.appendChild(opt);
    });
  });

// ตรวจเลขบัตรประชาชน
function validateThaiID(id) {
  if (!/^\d{13}$/.test(id)) return false;
  let sum = 0;
  for (let i = 0; i < 12; i++) {
    sum += parseInt(id.charAt(i)) * (13 - i);
  }
  const checkDigit = (11 - (sum % 11)) % 10;
  return checkDigit === parseInt(id.charAt(12));
}

// ตรวจอีเมลรูปแบบ
function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

const provinceSelect = document.getElementById('province');
const districtSelect = document.getElementById('district');
const subdistrictSelect = document.getElementById('subdistrict');
const zipcodeInput = document.getElementById('zipcode');

provinceSelect.addEventListener('change', () => {
  districtSelect.innerHTML = '<option value="">-- เลือกอำเภอ --</option>';
  subdistrictSelect.innerHTML = '<option value="">-- เลือกตำบล --</option>';
  zipcodeInput.value = '';
  districtSelect.disabled = true;
  subdistrictSelect.disabled = true;

  const province = provinceSelect.value;
  if (!province) return;

  Object.keys(addressData[province]).forEach(district => {
    const opt = document.createElement('option');
    opt.value = district;
    opt.textContent = district;
    districtSelect.appendChild(opt);
  });
  districtSelect.disabled = false;
});

districtSelect.addEventListener('change', () => {
  subdistrictSelect.innerHTML = '<option value="">-- เลือกตำบล --</option>';
  zipcodeInput.value = '';
  subdistrictSelect.disabled = true;

  const province = provinceSelect.value;
  const district = districtSelect.value;
  if (!district) return;

  Object.keys(addressData[province][district]).forEach(subdistrict => {
    const opt = document.createElement('option');
    opt.value = subdistrict;
    opt.textContent = subdistrict;
    subdistrictSelect.appendChild(opt);
  });
  subdistrictSelect.disabled = false;
});

subdistrictSelect.addEventListener('change', () => {
  const province = provinceSelect.value;
  const district = districtSelect.value;
  const subdistrict = subdistrictSelect.value;
  if (!subdistrict) return;

  zipcodeInput.value = addressData[province][district][subdistrict];
});

document.getElementById('userForm').addEventListener('submit', (e) => {
  e.preventDefault();

  const citizenId = document.getElementById('citizenId').value.trim();
  const email = document.getElementById('email').value.trim();
  const idFeedback = document.getElementById('idFeedback');
  const emailFeedback = document.getElementById('emailFeedback');

  const idValid = validateThaiID(citizenId);
  const emailValid = validateEmail(email);

  idFeedback.textContent = idValid ? 'เลขบัตรประชาชนถูกต้อง' : 'เลขบัตรประชาชนไม่ถูกต้อง';
  idFeedback.className = idValid ? 'valid' : 'invalid';

  emailFeedback.textContent = emailValid ? 'รูปแบบอีเมลถูกต้อง' : 'รูปแบบอีเมลไม่ถูกต้อง';
  emailFeedback.className = emailValid ? 'valid' : 'invalid';

  const resultBox = document.getElementById('resultBox');
  resultBox.style.display = 'block';
  resultBox.textContent = JSON.stringify({
    citizenId,
    email,
    province: provinceSelect.value,
    district: districtSelect.value,
    subdistrict: subdistrictSelect.value,
    zipcode: zipcodeInput.value,
    addressLine: document.getElementById('addressLine').value
  }, null, 2);
});
