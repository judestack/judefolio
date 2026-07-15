const buttons = document.querySelectorAll(".filters button");
const items = document.querySelectorAll(".item");

buttons.forEach(btn => {
  btn.addEventListener("click", () => {

    document.querySelector(".active").classList.remove("active");
    btn.classList.add("active");

    const filter = btn.getAttribute("data-filter");

    items.forEach(item => {
      if (filter === "all") {
        item.style.display = "block";
      } else {
        item.style.display = item.classList.contains(filter)
          ? "block"
          : "none";
      }
    });

  });
});