function showDetails(bikeId) {
  document.getElementById("home").classList.remove("active");
  document.getElementById(bikeId).classList.add("active");
}

function goBack() {
  document.querySelectorAll(".bike-detail").forEach(el => el.classList.remove("active"));
  document.getElementById("home").classList.add("active");
}
