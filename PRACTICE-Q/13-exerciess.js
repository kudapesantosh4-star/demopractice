let timeoutId;

function addtocart(){
    const messageelement = document.querySelector('.add-message');
    messageelement.innerHTML = 'Added';

    clearTimeout(timeoutId);
    timeoutId = setTimeout(function (){
        messageelement.innerHTML = '';

    }, 2000);
}
console.log(addtocart);