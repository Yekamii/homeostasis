// script.js
let temperature = 36.6;
let regulating = false;

const NORMAL_TEMP = 36.6;

function $(id){
    return document.getElementById(id);
}

function updateUI(){
    const tempEl = $("tempValue");
    if(tempEl){
        tempEl.innerText = temperature.toFixed(1) + "°C";
    }

    const bar = $("tempBar");
    if(bar){
        let percent = (temperature - 34) / 6 * 100;
        percent = Math.max(0, Math.min(100, percent));
        bar.style.width = percent + "%";
    }
}

function setStatus(text){
    const el = $("status");
    if(el) el.innerText = text;
}

function setInfo(text){
    const el = $("info");
    if(el) el.innerText = text;
}

function updateBodyState(){
    const body = $("body");
    if(!body) return;

    body.classList.remove("hot","cold","normal");

    if(temperature > 37.2){
        body.classList.add("hot");
    } else if(temperature < 35.8){
        body.classList.add("cold");
    } else {
        body.classList.add("normal");
    }
}

function increaseTemp(){
    if(regulating) return;

    temperature += 1.5;
    setStatus("ცხელა 🥵");
    setInfo("გარემო გათბა → სხეული იწყებს ოფლიანობას სითბოს დაკარგვისთვის.");
    updateAll();
}

function decreaseTemp(){
    if(regulating) return;

    temperature -= 1.5;
    setStatus("ცივა 🥶");
    setInfo("გარემო გაცივდა → იწყება კანკალი სითბოს გამოსამუშავებლად.");
    updateAll();
}

function regulateTemp(){
    if(regulating) return;

    regulating = true;
    setStatus("რეგულაცია მიმდინარეობს ⚖️");
    setInfo("ჰომეოსტაზი აქტიურდება... სხეული აბალანსებს ტემპერატურას.");

    const interval = setInterval(() => {

        const diff = NORMAL_TEMP - temperature;

        if(Math.abs(diff) < 0.05){
            temperature = NORMAL_TEMP;

            clearInterval(interval);
            regulating = false;

            setStatus("ნორმა ✅");
            setInfo("ჰომეოსტაზი დასრულდა — ბალანსი აღდგა.");
        } 
        else {
            temperature += diff * 0.15;

            if(diff < 0){
                setInfo("გაგრილება: ოფლიანობა + სისხლძარღვების გაფართოება");
            } else {
                setInfo("გათბობა: კანკალი + მეტაბოლიზმის ზრდა");
            }
        }

        updateAll();

    }, 250);
}

function updateAll(){
    updateUI();
    updateBodyState();
}

/* MENU */
function initMenu(){
    const toggle = document.querySelector(".menu-toggle");
    const nav = document.querySelector("nav");

    if(toggle && nav){
        toggle.addEventListener("click", () => {
            nav.classList.toggle("active");
        });
    }
}

/* INIT */
document.addEventListener("DOMContentLoaded", () => {
    updateAll();
    initMenu();
});