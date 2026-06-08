const buttons = document.querySelectorAll('.nav-item');
const views = document.querySelectorAll('.view');
buttons.forEach(btn => {
  btn.addEventListener('click', () => {
    buttons.forEach(b => b.classList.remove('active'));
    views.forEach(v => v.classList.remove('active-view'));
    btn.classList.add('active');
    document.getElementById(btn.dataset.view).classList.add('active-view');
  });
});
