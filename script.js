const quizquestions = document.getElementById("quizquestions");
const questionoptions = document.getElementById("questionoptions");
const btn = document.getElementById("btn");
const rbtn = document.getElementById("rbtn")
const toggle = document.getElementById("toggle")
const progress = document.getElementById("progress")
const timer = document.getElementById("timer")

let Questionsarray = [
    {
        question: "What is the capital of Australia?", 
        options: ["Sydney", "Canberra", "London", "Belgium"],
        correctIndex: 1
    },
    {
        question: "What element does the chemical symbol Au stand for?",
        options: ["Gold", "Silver", "Platinum", "Iron"],
        correctIndex: 0
    },
    {
        question: "What is the sign directly opposite Scorpio in the zodiac?",
        options: ["Tauras", "Aquarius", "Pisces", "Leo"],
        correctIndex: 0
    },
    {
        question: "What is the smallest planet in our solar system?",
        options: ["Jupiter", "Mars", "Pluto", "Mercury"],
        correctIndex: 3
    },
    {    
        question: "What is the human body’s largest organ?",
        options: ["Kidney", "Lungs", "Liver", "Skin"],
        correctIndex: 3
    },
    {
        question: "How many feet are in a yard?",
        options: ["1", "2", "3", "4"],
        correctIndex: 2 
    }
];

let curindex = 0;

function showquestions() {
    questionoptions.innerHTML = "";
    const curquestion = Questionsarray[curindex];
    quizquestions.textContent = curquestion.question;

    curquestion.options.forEach((option, index) => {
        const li = document.createElement("li");
        li.textContent = option;
        li.classList.add("option");
        li.style.cursor = "pointer"
        questionoptions.appendChild(li);

        li.addEventListener("click", () => {
            document.querySelectorAll(".option").forEach(opt => {
                opt.style.pointerEvents = "none";
            });
           
            if (index === curquestion.correctIndex) {
                li.style.background = "lightgreen";
                score++
                console.log({score})
            } else {
                li.style.background = "#FF033E";
                document.querySelectorAll(".option")[curquestion.correctIndex].style.background = "lightgreen";
            }
            btn.disabled = false
        });
    });
btn.disabled = true
}

let score = 0;
function showscore(){
        alert("Congratulations! You have scored: " + score + " out of " + Questionsarray.length);
    console.log(score)
    localStorage.setItem("Quizscore" , score);
    //Will be triggered when the game ends
    //If you put this in the end of the program then it never be triggered
}

rbtn.addEventListener("click", () => {
    curindex = 0;
    score = 0;
    showquestions(); 
    resettimer();
    resetprogress();
})

let currentprogress = 0;
btn.addEventListener("click", () => {
    curindex++;
    if (curindex < Questionsarray.length) {
        showquestions();
        resettimer();
    } else {
        showscore();
        stoptimer();
    }
    
   function increaseProgress(){
        if(currentprogress<100){
            currentprogress += 16.75
            progress.style.width = currentprogress + "%";
        }
    }
    increaseProgress()
});
showquestions();

function resetprogress(){
    currentprogress = 0
        progress.style.width = 0
}

let currentmode = "light"
toggle.addEventListener("click", ()=>{
    if(currentmode === "light"){
        currentmode = "dark"
        document.querySelector("body").style.backgroundColor  = "black";
        document.getElementById("toggle").style.background="white";
        document.getElementById("toggle").style.color="black";
    }
    else{
        currentmode = "light"
        document.querySelector("body").style.backgroundColor  = "white";
        document.getElementById("toggle").style.background="black";
        document.getElementById("toggle").style.color="white";
    }
});


let time;
let timeleft = 10;

function resettimer() {
    clearInterval(time);              
    timeleft = 10;                    
    timer.textContent = timeleft;     

    time = setInterval(() => {
        timeleft--;
        timer.textContent = timeleft;

        if (timeleft <= 0) {
            clearInterval(time);      
            curindex++;              
                showquestions()
                resettimer()
            }        
        
    }, 1000);
}
resettimer()

function stoptimer(){
    console.log("Stopping")
    clearInterval(time)
    timeleft = 0
    timer.textContent = timeleft
}