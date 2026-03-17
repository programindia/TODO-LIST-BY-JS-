let input = document.querySelector('input');
let btn = document.querySelector('button');
let ul = document.querySelector('ul');

btn.addEventListener('click', function(){

    // making li for button 
    let list = document.createElement('li');
    ul.appendChild(list);
    list.innerText = input.value;

    // making del button 
    let del = document.createElement('button');
    list.appendChild(del);
    del.innerText = 'delete';

    // engine  of delte 
    del.addEventListener('click', function() {
        list.remove()
        console.log('item has been deleted');
    });

    input.value = "";


});