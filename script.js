// Saat klik tombol, buka dialog print otomatis
// lalu beri nama file default
document.getElementById("print-btn").addEventListener("click", (e) => {
  e.preventDefault();

  // Gunakan API print (browser default)
  const beforePrint = () => {
    document.title = "Muhammad_Taftiyan_Ilham_Akbar_Resume";
  };

  const afterPrint = () => {
    document.title = "Muhammad Taftiyan Ilham Akbar - Resume";
  };

  window.addEventListener("beforeprint", beforePrint);
  window.addEventListener("afterprint", afterPrint);

  window.print();
});
