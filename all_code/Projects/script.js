// Language Toggle
const langButton = document.getElementById("languageButton");
const langText = document.getElementById("languageText");
const langIcon = document.getElementById("languageIcon");
langButton.addEventListener("click", () => {
  if (langText.textContent.trim() === "العربية") {
    langText.textContent = "English";
    langIcon.textContent = "🇬🇧";
  } else {
    langText.textContent = "العربية";
    langIcon.textContent = "🇪🇬";
  }
});

// Mobile Menu Toggle
const menuButton = document.getElementById("menuButton");
const popupMenu = document.getElementById("popupMenu");
const overlay = document.getElementById("overlay");
let menuOpen = false;
menuButton.addEventListener("click", () => {
  menuOpen = !menuOpen;
  if (menuOpen) {
    popupMenu.classList.remove("hidden");
    overlay.classList.remove("hidden");
  } else {
    popupMenu.classList.add("hidden");
    overlay.classList.add("hidden");
  }
});

// Hide Mobile Menu on Resize
window.addEventListener("resize", () => {
  if (window.innerWidth >= 768 && !popupMenu.classList.contains("hidden")) {
    popupMenu.classList.add("hidden");
    overlay.classList.add("hidden");
    menuOpen = false;
  }
});

// Desktop Services Menu
const servicesButton = document.getElementById("servicesButton");
const servicesMenu = document.getElementById("servicesMenu");
const arrowIcon = document.getElementById("arrowIcon");

servicesButton.addEventListener("click", () => {
  servicesMenu.classList.toggle("hidden");
  arrowIcon.classList.toggle("rotate-180");
});

// Mobile Services Menu
const mobileServicesButton = document.getElementById("mobileServicesButton");
const mobileServicesMenu = document.getElementById("mobileServicesMenu");
const mobileArrowIcon = document.getElementById("mobileArrowIcon");
mobileServicesButton.addEventListener("click", () => {
  mobileServicesMenu.classList.toggle("hidden");
  mobileArrowIcon.classList.toggle("rotate-180");
});

// Interactive Star Rating
document.addEventListener("DOMContentLoaded", () => {
  const stars = document.querySelectorAll("#starRating svg");
  stars.forEach((star) => {
    star.addEventListener("click", () => {
      star.classList.toggle("active");
    });
  });
});

/////////////////////////////////////////////////////////////////////////////////////////////////

const yearSelect = document.getElementById("yearSelect");
const departmentSelect = document.querySelector("#departmentFilter select");
const departmentFilter = document.getElementById("departmentFilter");
const filter = document.querySelector(".cont .filter");
const header = document.querySelector(".cont .card_text h2");
const allCards = document.querySelector(".departments_cards");
const years = document.getElementById("year");
const btnFilter = document.querySelector(".buttons .btn2");
const typeOfProject = document.getElementById("type");
const btn = document.querySelector(".cont .filter .btn");
const rank = document.querySelectorAll(".rank");
const software = document.querySelectorAll(".software");

yearSelect.addEventListener("change", function () {
  const selectedValue = yearSelect.value;

  if (selectedValue === "3" || selectedValue === "4") {
    filter.classList.remove("max-h-[80vh]");
    filter.classList.add("max-h-[90vh]");
    departmentFilter.classList.remove("hidden");
  } else {
    filter.classList.add("max-h-[80vh]");
    filter.classList.remove("max-h-[90vh]");
    departmentFilter.classList.add("hidden");
  }
});

btnFilter.addEventListener("click", function () {
  let frqa = yearSelect.options[yearSelect.selectedIndex].text;
  let year = years.options[years.selectedIndex].text;
  let type = typeOfProject.options[typeOfProject.selectedIndex].text;
  let dep = departmentSelect.options[departmentSelect.selectedIndex].text;

  if (
    frqa == "-- Choose The Band --" &&
    year == "-- Choose Year --" &&
    type == "-- Choose The Type --" &&
    dep == "-- Choose The Department --"
  ) {
    header.innerHTML = "All Projects";
  } else if (frqa == "-- Choose The Band --") {
    header.innerHTML = `All ${type} Projects of Year ${year}`;
  } else if (year == "-- Choose Year --") {
    if (yearSelect.value == "1" || yearSelect.value == "2") {
      header.innerHTML = `All ${type} Projects of ${frqa} Band (All years)`;
    } else {
      header.innerHTML = `All ${type} Projects of ${frqa} (${dep}) (All years)`;
    }
  } else if (type == "-- Choose The Type --") {
    if (yearSelect.value == "1" || yearSelect.value == "2") {
      header.innerHTML = `All Projects of ${frqa} Band of Year ${year}`;
    } else {
      header.innerHTML = `All Projects of ${frqa} Band of Year ${year} (${dep})`;
    }
  } else if (
    (yearSelect.value == "3" || yearSelect.value == "4") &&
    dep == "-- Choose The Department --"
  ) {
    header.innerHTML = `All ${type} Projects of ${frqa} Band of Year ${year} (All Departments)`;
  } else {
    if (yearSelect.value == "1" || yearSelect.value == "2") {
      header.innerHTML = `All ${type} Projects of ${frqa} Band of Year ${year}`;
    } else {
      header.innerHTML = `All ${type} Projects of ${frqa} Band of Year ${year} (${dep})`;
    }
  }
});

/////////////////////////////////////////////////////////////////////////////////////////////////

btn.addEventListener("click", function () {
  btn.classList.toggle("active");
  rank.forEach(function (e) {
    e.classList.toggle("hidden");
  });
  software.forEach(function (s) {
    s.classList.toggle("hidden");
  });
});

/////////////////////////////////////////////////////////////////////////////////////////////////

function openAddProjectModal() {
  document.getElementById('modal-container-add-project').classList.remove('hidden');
}

function closeAddProjectModal() {
  document.getElementById('modal-container-add-project').classList.add('hidden');
}