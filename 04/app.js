const divEl = document.querySelectorAll('div');
const bodyEl = document.querySelector('body');

if(divEl.length > 0) {
  divEl.forEach(function(item) {
    item.addEventListener('click', function(e) {
      const divTimeEl = e.currentTarget;
      const time = Number(divTimeEl.dataset.time) || 0;
      setTimeout(function() {
        divTimeEl.classList.add('clicked');
      }, time)      
    })  
  })  
}

if(bodyEl) {
  const removeClass = function(e) {
    if(e.currentTarget === e.target) {
      divEl.forEach(function(item) {
        item.classList.remove('clicked');
      })
      console.log('clicked was delete');
    }
  }
  bodyEl.addEventListener('click', removeClass);
}


