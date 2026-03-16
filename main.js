


const doneStatus = document.querySelector('.button--js');
console.log(doneStatus);

// const clickFunction = () => {
//     console.log('klik, klik');
// }

const clickFunction = (e) => {
    const task = document.querySelector('.task--js');
    //task.innerHTML = 'klik, klik';
    task.classList.add('done') ;
    console.log(task.classList);
}

doneStatus.addEventListener('click', clickFunction);
