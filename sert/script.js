const monthBtn = document.getElementById("monthBtn");
const yearBtn = document.getElementById("yearBtn");

const prices = {
    month: ["$0 month", "$5 month", "$9 month", "$12 month"],
    year: ["$0 year", "$50 year", "$90 year", "$120 year"]
};

function showMonth() {
    document.getElementById("price1").textContent = prices.month[0];
    document.getElementById("price2").textContent = prices.month[1];
    document.getElementById("price3").textContent = prices.month[2];
    document.getElementById("price4").textContent = prices.month[3];

    monthBtn.classList.add("active");
    yearBtn.classList.remove("active");
}

function showYear() {
    document.getElementById("price1").textContent = prices.year[0];
    document.getElementById("price2").textContent = prices.year[1];
    document.getElementById("price3").textContent = prices.year[2];
    document.getElementById("price4").textContent = prices.year[3];

    yearBtn.classList.add("active");
    monthBtn.classList.remove("active");
}

monthBtn.addEventListener("click", showMonth);
yearBtn.addEventListener("click", showYear);

showMonth();

const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");

menuBtn.addEventListener("click", () => {
    mobileMenu.classList.toggle("active");
});