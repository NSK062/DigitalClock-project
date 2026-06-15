const clock = document.getElementById("clock");
const date = document.getElementById("date");

let is24Hour = false;
let showSeconds = true;

function updateClock(){

    const now = new Date();

    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();

    let ampm = hours >= 12 ? "PM" : "AM";

    if(!is24Hour){
        hours = hours % 12 || 12;
    }

    hours = String(hours).padStart(2,'0');
    minutes = String(minutes).padStart(2,'0');
    seconds = String(seconds).padStart(2,'0');

    if(showSeconds){
        clock.textContent =
        `${hours}:${minutes}:${seconds} ${ampm}`;
    }
    else{
        clock.textContent =
        `${hours}:${minutes} ${ampm}`;
    }

    date.textContent =
    now.toDateString();
}

setInterval(updateClock,1000);
updateClock();

document
.getElementById("formatBtn")
.onclick = ()=>{

    is24Hour = !is24Hour;
};

document
.getElementById("secondBtn")
.onclick = ()=>{

    showSeconds = !showSeconds;
};

document
.getElementById("themeBtn")
.onclick = ()=>{

    document.body.classList.toggle("light");
};

document
.getElementById("copyBtn")
.onclick = ()=>{

    navigator.clipboard.writeText(
        clock.textContent
    );

    alert("Time Copied!");
};