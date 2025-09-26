// Alternar 
function showSection(id) {
    document.querySelectorAll("section").forEach(sec => sec.classList.remove("active"));
    document.getElementById(id).classList.add("active");
}

// Gráfico de uso
const ctx = document.getElementById('ecoChart').getContext('2d');
new Chart(ctx, {
    type: 'line',
    data: {
        labels: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago'],
        datasets: [{
            label: 'Uso - EcoCult (%)',
            data: [15, 22, 35, 45, 55, 63, 70, 80],
            borderColor: '#2c7a2c',
            backgroundColor: 'rgba(44,122,44,0.3)',
            fill: true,
            tension: 0.3,
            pointStyle: 'circle',
            pointRadius: 6,
            pointHoverRadius: 8
        }]
    },
    options: {
        responsive: true,
        plugins: {
            legend: { display: true }
        },
        scales: {
            y: {
                beginAtZero: true,
                max: 100
            }
        }
    }
});

// Avaliando
let currentRating = 0;
function rate(stars) {
    currentRating = stars;
    document.querySelectorAll(".stars span").forEach((span, index) => {
        span.classList.toggle("active", index < stars);
    });
    document.getElementById("ratingText").innerText = stars > 1 ? 
        "Avaliação de: " + stars + " estrelas." : "Avaliação de: 1 estrela.";
}

function submitFeedback() {
    const comment = document.getElementById("commentBox").value;
    if (currentRating === 0 || comment.trim() === "") {
        alert("Please provide a rating and a comment.");
        return;
    }
    const li = document.createElement("li");
    li.textContent = "⭐".repeat(currentRating) + " - " + comment;
    document.getElementById("commentList").appendChild(li);
    document.getElementById("commentBox").value = "";
    currentRating = 0;
    rate(0);
}
