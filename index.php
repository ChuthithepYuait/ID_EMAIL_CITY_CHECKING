<!DOCTYPE html>
<html lang="th">
<head>
  <meta charset="UTF-8">
  <title>ระบบตรวจสอบข้อมูลผู้ใช้</title>
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">
  <link rel="stylesheet" href="assets/style.css">
</head>
<body>
<div class="container py-5">
  <div class="card shadow-lg p-4">
    <h3 class="mb-4 text-center">🪪 ระบบตรวจสอบเลขบัตรประชาชน / อีเมล / ที่อยู่</h3>

    <form id="userForm" novalidate>
      <div class="mb-3">
        <label class="form-label">เลขบัตรประชาชน</label>
        <input type="text" id="citizenId" class="form-control" maxlength="13" placeholder="กรอก 13 หลัก">
        <div id="idFeedback" class="form-text"></div>
      </div>

      <div class="mb-3">
        <label class="form-label">อีเมล</label>
        <input type="email" id="email" class="form-control" placeholder="example@email.com">
        <div id="emailFeedback" class="form-text"></div>
      </div>

      <div class="row">
        <div class="col-md-3 mb-3">
          <label class="form-label">จังหวัด</label>
          <select id="province" class="form-select">
            <option value="">-- เลือกจังหวัด --</option>
          </select>
        </div>
        <div class="col-md-3 mb-3">
          <label class="form-label">อำเภอ/เขต</label>
          <select id="district" class="form-select" disabled>
            <option value="">-- เลือกอำเภอ --</option>
          </select>
        </div>
        <div class="col-md-3 mb-3">
          <label class="form-label">ตำบล/แขวง</label>
          <select id="subdistrict" class="form-select" disabled>
            <option value="">-- เลือกตำบล --</option>
          </select>
        </div>
        <div class="col-md-3 mb-3">
          <label class="form-label">รหัสไปรษณีย์</label>
          <input type="text" id="zipcode" class="form-control" readonly>
        </div>
      </div>

      <div class="mb-3">
        <label class="form-label">ที่อยู่ (บ้านเลขที่/ถนน)</label>
        <textarea id="addressLine" class="form-control" rows="2"></textarea>
      </div>

      <button type="submit" class="btn btn-primary w-100">ตรวจสอบข้อมูล</button>
    </form>

    <pre class="mt-4 p-3 bg-light" id="resultBox" style="display:none;"></pre>
  </div>
</div>

<script src="assets/app.js"></script>
</body>
</html>
