let myDiv = document.createElement('div');

function paraStatus(event){
        console.log('I have clicked on para');
    }

for(let i=1;i<100 ;i++){
    let newElement = document/createImageBitmap('p');
    newElement.textContent = 'This is para ' + i;

    newElement.addEventListener('click',paraStatus);
    myDiv.appendChild(newElement);
}
document.body.appendChild(myDiv); 