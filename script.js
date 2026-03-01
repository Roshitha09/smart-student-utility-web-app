
// STUDENT GRADE CALCULATOR
function calculateGrade(){
    let name = document.getElementById("studentName").value.trim();
    let marks = document.getElementsByClassName("mark");

    let total = 0;
    let count = marks.length;

    for(let i=0;i<marks.length;i++){
        total += Number(marks[i].value);
    }

    let average = total / count;
    if(isNaN(average)){
        document.getElementById("gradeResult").innerText = "Please enter valid marks.";
        return;
    }

    let grade = "";
    let badgeClass = "";

    if(average >= 90){ grade="A+"; badgeClass="Aplus";}
    else if(average >=75){ grade="A"; badgeClass="A";}
    else if(average >=60){ grade="B"; badgeClass="B";}
    else if(average >=50){ grade="C"; badgeClass="C";}
    else{ grade="Fail"; badgeClass="Fail";}

    document.getElementById("gradeResult").innerHTML =
        `Name: ${name || '—'} <br>
         Total: ${total} <br>
         Average: ${average.toFixed(2)} <br>
         Grade: <span class="badge ${badgeClass}">${grade}</span>`;
}

function resetGrade(){
    document.getElementById("studentName").value="";
    let marks=document.getElementsByClassName("mark");
    for(let i=0;i<marks.length;i++){
        marks[i].value="";
    }
    document.getElementById("gradeResult").innerHTML="";
}

// PALINDROME CHECKER
function countChars(){
    let text=document.getElementById("palInput").value;
    document.getElementById("charCount").innerText=text.length;
}

function checkPalindrome(){
    let raw = document.getElementById("palInput").value;
    if(!raw){
        document.getElementById("palResult").innerText = "Enter text to check.";
        return;
    }

    let cleaned = raw.toLowerCase().replace(/[^a-z0-9]/g,'');
    let reversed = cleaned.split('').reverse().join('');

    if(cleaned === reversed && cleaned.length>0){
        document.getElementById("palResult").innerText="Palindrome";
    }else{
        document.getElementById("palResult").innerText="Not Palindrome";
    }
}

function resetPalindrome(){
    document.getElementById("palInput").value="";
    document.getElementById("palResult").innerText="";
    document.getElementById("charCount").innerText="0";
}

// NUMBER ANALYZER
function analyzeNumber(){
    let raw = document.getElementById("numberInput").value;
    let num = Number(raw);

    if(raw === "" || isNaN(num)){
        document.getElementById("numberResult").innerText = "Please enter a valid number.";
        document.getElementById("loopResult").innerText = "";
        return;
    }

    let result = "";
    if(num>0) result += "Positive ";
    else if(num<0) result += "Negative ";
    else result += "Zero ";

    if(Number.isInteger(num)){
        if(Math.abs(num) % 2 === 0) result += "and Even";
        else result += "and Odd";
    } else {
        result += "and Non-integer";
    }

    document.getElementById("numberResult").innerText = result;

    // Build a simple range display
    let numbers = "";
    if(num > 0){
        let end = Math.floor(num);
        for(let i=1;i<=end;i++) numbers += i + " ";
    } else if (num < 0){
        let start = Math.ceil(num);
        for(let i=start;i<=-1;i++) numbers += i + " ";
    }

    document.getElementById("loopResult").innerText = numbers;
}

function resetNumber(){
    document.getElementById("numberInput").value="";
    document.getElementById("numberResult").innerText="";
    document.getElementById("loopResult").innerText="";
}

// THEME SWITCHING UTILITIES
function updateToggleIcon(){
    let btn = document.getElementById('themeToggle');
    if(!btn) return;
    btn.textContent = document.body.classList.contains('light') ? '🌙' : '☀️';
}

function applyStoredTheme(){
    let theme = localStorage.getItem('smartAppTheme') || 'dark';
    if(theme === 'light') document.body.classList.add('light');
    updateToggleIcon();
    let meta = document.querySelector('meta[name="theme-color"]');
    if(meta){
        meta.setAttribute('content', document.body.classList.contains('light') ? '#f5f5f5' : '#0b1320');
    }
}

function toggleTheme(){
    document.body.classList.toggle('light');
    let theme = document.body.classList.contains('light') ? 'light' : 'dark';
    localStorage.setItem('smartAppTheme', theme);
    updateToggleIcon();
    let meta = document.querySelector('meta[name="theme-color"]');
    if(meta){
        meta.setAttribute('content', document.body.classList.contains('light') ? '#f5f5f5' : '#0b1320');
    }
}

// HISTORY LOGGING & UTIL
function addHistory(entry){
    // History feature removed
}

function renderHistory(){
    // History feature removed
}

window.addEventListener('DOMContentLoaded', ()=>{
    applyStoredTheme();
    // subtitle reveal on scroll
    const subtitle = document.querySelector('.hero-subtitle');
    if(subtitle){
        window.addEventListener('scroll', ()=>{
            if(window.scrollY > window.innerHeight * 0.3) subtitle.classList.add('visible');
            else subtitle.classList.remove('visible');
        });
    }
});

// LOGIN VALIDATION
function login(){
    let user=document.getElementById("username").value.trim();
    let pass=document.getElementById("password").value;

    if(user === "admin" && pass === "12345"){
        document.getElementById("loginResult").innerText="Login Successful";
    }else{
        document.getElementById("loginResult").innerText="Invalid Credentials";
    }
}

function resetLogin(){
    document.getElementById("username").value="";
    document.getElementById("password").value="";
    document.getElementById("loginResult").innerText="";
}

