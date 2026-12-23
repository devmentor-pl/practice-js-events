const init = function() {

  const divEl = document.querySelector('div');
  
  const onMove = function(e) {
    divEl.style.backgroundColor = `rgb(${e.y}, ${Math.round(Math.random() * 255)}, ${e.y})`;
    console.log(`X: ${e.x} Y: ${e.y}`);
  };
  
  const onLeave = function(e) {
    divEl.style.backgroundColor = '';
    console.log(`Po za divem`)
  };
  
  if(divEl) {
    divEl.addEventListener('mousemove', onMove);
    divEl.addEventListener('mouseleave', onLeave);
  }
}

document.addEventListener('DOMContentLoaded', init);