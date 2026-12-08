document.addEventListener("DOMContentLoaded", function () {

  const menuBtn = document.querySelector(".menu-btn");
  const headerNav = document.querySelector(".header_nav");

  menuBtn.addEventListener("click", function () {

    menuBtn.classList.toggle("active");
    headerNav.classList.toggle("active");

    const isOpen = menuBtn.classList.contains("active");

    menuBtn.setAttribute("aria-expanded", isOpen);
    menuBtn.setAttribute(
      "aria-label",
      isOpen ? "メニューを閉じる" : "メニューを開く"
    );

  });

  // メニュー内のリンクをクリックしたら閉じる
  headerNav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      menuBtn.classList.remove("active");
      headerNav.classList.remove("active");
      menuBtn.setAttribute("aria-expanded", "false");
      menuBtn.setAttribute("aria-label", "メニューを開く");
    });
  });

});