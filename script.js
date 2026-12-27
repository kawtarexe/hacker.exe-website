const bootLog = document.getElementById("boot-log");
const progressBar = document.getElementById("progress-bar");
const bootStatus = document.getElementById("boot-status");
const enterButton = document.getElementById("enter-button");
const bootScreen = document.getElementById("boot-screen");
const site = document.getElementById("site");
const bootMessages = ["Checking local memory ............ OK","Detecting network interface ...... FOUND","Loading community files .......... OK","Locating Casablanca node ......... OK","Starting HACKER.exe .............. READY"];
let line = 0;
function printNextLine(){if(line>=bootMessages.length){bootStatus.textContent="SYSTEM READY — WAITING FOR USER";enterButton.hidden=false;return;}const row=document.createElement("div");row.textContent=bootMessages[line];bootLog.appendChild(row);line+=1;progressBar.style.width=`${(line/bootMessages.length)*100}%`;bootStatus.textContent=`LOADING ${Math.round((line/bootMessages.length)*100)}%`;window.setTimeout(printNextLine,520);}
window.setTimeout(printNextLine,350);
enterButton.addEventListener("click",()=>{bootScreen.classList.add("boot-close");window.setTimeout(()=>{bootScreen.hidden=true;site.hidden=false;window.scrollTo(0,0);},420);});
document.getElementById("scroll-up").addEventListener("click",()=>window.scrollTo({top:0,behavior:"smooth"}));
document.getElementById("scroll-down").addEventListener("click",()=>window.scrollTo({top:document.documentElement.scrollHeight,behavior:"smooth"}));
