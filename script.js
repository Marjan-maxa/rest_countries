const countryList = document.getElementById("country-list");

fetch("https://restcountries.com/v3.1/all?fields=name,capital,currencies,flags")
  .then(res => res.json())
  .then(data => {
    let country = "";

    data.forEach(item => {
      country += `
        <div class="w-1/3 shadow-lg px-6 my-3 rounded-md">
          
          <img src="${item.flags.png}" class="w-full h-40 object-cover rounded-md" />

          <h1 class="text-2xl font-bold mt-2">${item.name.common}</h1>

          <p>Capital : ${item.capital ? item.capital[0] : "No Capital"}</p>

          <p>
            Currencies :
            ${
              item.currencies
                ? Object.values(item.currencies)
                    .map(c => `${c.name} (${c.symbol})`)
                    .join(", ")
                : "No Currency Info"
            }
          </p>

          <!-- ▶️ Button added here -->
          <button class="mt-3 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700">
            Details
          </button>

        </div>
      `;
    });

    countryList.innerHTML = country;
  });