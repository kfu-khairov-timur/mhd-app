async function getWeather() {
    const city = document.getElementById("city").value.trim();
    const apiKey = "4ccae9931475fc2163462171debc1775";

    if (!city) {
        alert("Введите город");
        return;
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&lang=ru&units=metric`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        const result = document.getElementById("weatherResult");
        result.innerHTML = "";

        if (data.cod !== 200) {
            result.innerText = "Город не найден.";
            return;
        }

        result.innerHTML = `
      <strong>${data.name}</strong><br>
      🌡 Температура: ${data.main.temp}°C<br>
      ☁️ Погода: ${data.weather[0].description}<br>
      <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png" />
    `;
    } catch (err) {
        console.error(err);
        document.getElementById("weatherResult").innerText = "Ошибка запроса.";
    }
}
async function searchImages() {
    const query = document.getElementById("image-query").value.trim();
    const accessKey = "Lm0Leptn4GjcxYs9iP5IltKYNqRuC0Jx0bDWwIQse0E";

    if (!query) {
        alert("Введите поисковый запрос");
        return;
    }

    const url = `https://api.unsplash.com/search/photos?query=${query}&per_page=9&client_id=${accessKey}`;

    try {
        const res = await fetch(url);
        const data = await res.json();

        const grid = document.getElementById("images-grid");
        grid.innerHTML = "";

        if (!data.results.length) {
            grid.innerText = "Ничего не найдено.";
            return;
        }

        data.results.forEach(photo => {
            const img = document.createElement("img");
            img.src = photo.urls.small;
            img.alt = photo.alt_description || "Image";
            grid.appendChild(img);
        });
    } catch (error) {
        console.error("Ошибка загрузки изображений:", error);
        document.getElementById("images-grid").innerText = "Ошибка загрузки изображений.";
    }
}
function handleFlightSearch(event) {
    event.preventDefault();

    const from = document.getElementById("from").value;
    const to = document.getElementById("to").value;
    const departure = document.getElementById("departure").value;
    const returnDate = document.getElementById("return").value;

    const resultDiv = document.getElementById("flightResult");

    resultDiv.innerHTML = `
    ✈️ Поиск билетов: <br>
    <strong>${from}</strong> → <strong>${to}</strong><br>
    Дата вылета: ${departure} ${returnDate ? `<br>Обратно: ${returnDate}` : ""}
  `;
}

function clearFlightForm() {
    document.getElementById("from").value = "";
    document.getElementById("to").value = "";
    document.getElementById("departure").value = "";
    document.getElementById("return").value = "";
    document.getElementById("flightResult").innerHTML = "";
}