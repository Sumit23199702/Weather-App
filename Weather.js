let apikey = "0b06e3748dc9439eaf87db33c9c16e46";

let searchBtn = document.querySelector("#search-btn");
let resultBox = document.querySelector("#result");

searchBtn.addEventListener("click", async () => {
  let cityName = document.querySelector("#city-name").value.trim();

  if (cityName === "") {
    resultBox.classList.remove("hidden");
    resultBox.innerHTML = `<h3>Please Enter a City Name</h3>`;
    return;
  }

  try {
  } catch (error) {
    console.log(error);
    resultBox.innerHTML = `<h3> Error in Fetching Weather Data...</h3>`;
  }
});
