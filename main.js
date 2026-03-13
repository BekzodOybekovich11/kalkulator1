function qosh(){
    let a = Number(document.getElementById("son1").value);
    let b = Number(document.getElementById("son2").value);
    document.getElementById("javob").innerText = "Javob: " + (a + b);
}

function ayir(){
    let a = Number(document.getElementById("son1").value);
    let b = Number(document.getElementById("son2").value);
    document.getElementById("javob").innerText = "Javob: " + (a - b);
}

function kopaytir(){
    let a = Number(document.getElementById("son1").value);
    let b = Number(document.getElementById("son2").value);
    document.getElementById("javob").innerText = "Javob: " + (a * b);
}

function bol(){
    let a = Number(document.getElementById("son1").value);
    let b = Number(document.getElementById("son2").value);
    document.getElementById("javob").innerText = "Javob: " + (a / b);
}