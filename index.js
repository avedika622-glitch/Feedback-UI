
document.addEventListener("DOMContentLoaded", () => {
    const ratings = document.querySelectorAll(".rating");
    const container = document.getElementById("container");
    const btn = document.getElementById("btn");
    
    let selectedRating = "Satisfied"; 
    
    ratings[2].classList.add("active"); 
    
    ratings.forEach((rating) => {
        rating.addEventListener("click", () => {
            
            ratings.forEach(r => r.classList.remove("active"));
            
            rating.classList.add("active");
            
            selectedRating = rating.querySelector("small").innerText;
        });
    });
    
    btn.addEventListener("click", () => {
        container.innerHTML = `
            <strong>Thank You!</strong>
            <br><br>
            <strong>Feedback: ${selectedRating}</strong>
            <p>We'll use your feedback to improve our customer support.</p>
        `;
    });
});