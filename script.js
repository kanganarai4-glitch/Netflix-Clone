const signInBtn = document.querySelector(".signin");
const getStartedBtn = document.querySelector(".email-box button");
const emailInput = document.querySelector(".email-box input");

// signInBtn.addEventListener("click", () => {
//     alert("Sign In page coming soon!");
// });
signInBtn.addEventListener("click", () => {
    window.location.href = "login.html";
});
getStartedBtn.addEventListener("click", () => {
    const email = emailInput.value.trim();

    if (email === "") {
        alert("Please enter your email address.");
        return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        alert("Please enter a valid email address.");
        return;
    }

    alert(`Welcome!\nEmail: ${email}`);
    emailInput.value = "";
});

emailInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        getStartedBtn.click();
    }
});
const movieRow = document.querySelector(".movie-row");
const next = document.querySelector(".next");
const prev = document.querySelector(".prev");

next.addEventListener("click", () => {
    movieRow.scrollBy({
        left: 600,
        behavior: "smooth"
    });
});

prev.addEventListener("click", () => {
    movieRow.scrollBy({
        left: -600,
        behavior: "smooth"
    });
});

// const questions = document.querySelectorAll(".question");

// questions.forEach(question => {

//     question.addEventListener("click", () => {

//         const answer = question.nextElementSibling;

//         question.classList.toggle("active");
//         answer.classList.toggle("show");

//     });

// });

const questions = document.querySelectorAll(".question");

questions.forEach((question) => {

    question.addEventListener("click", () => {

        const answer = question.nextElementSibling;

        if(answer.classList.contains("show")){
            answer.classList.remove("show");
            question.classList.remove("active");
        }

        else{

            document.querySelectorAll(".answer").forEach(ans=>{
                ans.classList.remove("show");
            });

            document.querySelectorAll(".question").forEach(btn=>{
                btn.classList.remove("active");
            });

            answer.classList.add("show");
            question.classList.add("active");

        }

    });

});