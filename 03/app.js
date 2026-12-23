const btnList = document.querySelectorAll('button');
if(btnList.length > 0) {
  const handleClick = function(e) {
    this.innerText = 'clicked';
    console.log(this.innerText);

    this.removeEventListener('click', handleClick);
  }

  btnList.forEach(function(item) {
    item.addEventListener('click', handleClick);
    console.log(item)
  })
  

}