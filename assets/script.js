document.querySelector(".mnuBtn").addEventListener("click", function () {
  document.querySelector(".mobHdr .menuWrappr").classList.toggle("show");
});

document.querySelectorAll("span.menuLinks.mnuAccr").forEach((el) => {
  el.addEventListener("click", function () {
    const parent = this.closest(".menuItem");
    const currentMenu = parent.querySelector(".mnuDrpDown");

    const isOpen = currentMenu.classList.contains("show");

    document.querySelectorAll(".mnuDrpDown").forEach((menu) => {
      menu.classList.remove("show");
    });

    if (!isOpen) {
      currentMenu.classList.add("show");
    }
  });
});

const menuWrapper = document.querySelector("#menuItem5");
menuWrapper.addEventListener("mouseleave", function () {
  document.querySelectorAll(".mnuDrpDown").forEach((menu) => {
    menu.classList.remove("show");
  });
});

document.querySelectorAll(".menuItem.hasSubmenu").forEach((el) => {
  el.addEventListener("click", function () {
    document.querySelectorAll(".menuItem.hasSubmenu").forEach((item) => {
      el.classList.remove("show");
    });
    this.classList.add("show");
  });
});
