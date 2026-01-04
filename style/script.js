
const second = document.querySelector('.s'),
minut = document.querySelector('.m'),
hour = document.querySelector('.h'),
minHour = document.querySelector('.hours'),
minminutes = document.querySelector('.minutes');
function clock() {
    let time = new Date(),
    soat = time.getHours()*30,
    min = time.getMinutes()*6,
    soniya = time.getSeconds()*6;
    second.style ='transform: rotate(${soniya}deg)'
    minut.style = 'transform: rotate(${min}deg)'
    hour.style = 'transform: rotate(${soat}deg)'
    minHour.innerHTML = time.getHours() < 10 ? "0" + time.getHours()  :  time.getHours()
    minminutes.innerHTML = time.getMinutes() < 10 ? "0" + time.getMinutes()  :  time.getMinutes()
    setTimeout(() => {
        clock()
    },1000);
}
clock()
const tabletm = document.querySelectorAll(" .tabletm "),
content = document.querySelectorAll(".tabscontentItems");
for (let i = 0; i < tabsItems.length; i++) {
   tabsItems[i].addEventListener("click",()=>{
    for (let k = 0; k < tabsItems.length; k++) {
        const element = array[k];
        
    }
   })
    
}