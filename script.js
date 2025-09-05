// Grab elements
let imgBox = document.getElementById('img-box');
let qrImg = document.getElementById('qr-img');
let qrText = document.getElementById('qr-text');

function generateQR() {
  // get the text value
  let text = qrText.value.trim();

  // if input not empty
  if (text.length > 0) {
  // build the local PHP QR generator url
  let apiUrl = 'http://localhost:8080/generate_qr.php?text=' + encodeURIComponent(text);
  // set image src to generated URL
  qrImg.src = apiUrl;

    // add class to show box (expands max-height)
    imgBox.classList.add('show');

    // ensure no error class on input
    qrText.classList.remove('error');
  } else {
    // empty input: show error animation on input
    qrText.classList.add('error');

    // remove error class after 1s (1000 ms)
    setTimeout(() => {
      qrText.classList.remove('error');
    }, 1000);

    // also hide image box if present
    imgBox.classList.remove('show');
    qrImg.src = '';
  }
}