$(function () {
  // === 1. ハンバーガーメニューの開閉処理 ===
  $(".hamburger").on("click", function () {
    $(".menu").toggleClass("open");
    $(this).toggleClass("active");
  });

  // === 2. メニュー内のロゴがクリックされたとき ===
  $(".menu-logo a, .menu ul li a").on("click", function () {
    $(".hamburger").removeClass("active"); // 三本線に戻す
    $(".menu").removeClass("open"); // active から open に変更
  });

  // === 3. 自動スライドショーの処理 ===
  const slides = $(".slide"); // スライド要素を取得
  const slideCount = slides.length; // スライドの総数
  let currentIndex = 0; // 現在表示しているスライドのインデックス

  // 1枚目のスライドを表示
  slides.eq(currentIndex).addClass("active");

  // スライドを切り替える関数
  function changeSlide() {
    // 現在のスライドを非表示に
    slides.eq(currentIndex).removeClass("active");

    // 次のスライドのインデックスを計算
    currentIndex = (currentIndex + 1) % slideCount;

    // 次のスライドを表示
    slides.eq(currentIndex).addClass("active");
  }

  // 自動スライドのタイマー (5秒ごとに切り替え)
  setInterval(changeSlide, 5000);
});
