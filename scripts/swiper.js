'use strict';

// Swiperを動かすとこ///////////////////////////////////////////
{
  const sliders = document.querySelectorAll('.my-carousel');

  //繰り返し処理
  sliders.forEach((slider) => {
    //要素を取得
    const thumbs = slider.querySelector('.swiper-thumbs'),
      main = slider.querySelector('.swiper-main');

    //サムネイルスライダー
    const swiperThumbs = new Swiper('.swiper-thumbs', {
      loop: true,
      spaceBetween: 16,// スライド間の余白を2pxに設定
      slidesPerView: 4,// 1度に表示するスライド数は4
      freeMode: true,// フリーモード（スライドがスナップせず自由に動く）
      watchSlidesProgress: true,// サムネイルの進行状況を監視
    });

    //メインイルスライダー
    const swiperMain = new Swiper('.swiper-main', {
      loop: true,
      grabCursor: true,
      navigation: {
        nextEl: ".button-next",
        prevEl: ".button-prev",
      },
      thumbs: {
        swiper: swiperThumbs,
      },
    });
  });
}

// index.html の main部分を動かすとこ////////////////////////////
$(function() {
  $(".submenu-title-1").click(function() {
      $(".hidden-1").slideToggle("200");
  });
  $(".submenu-title-2").click(function() {
    $(".hidden-2").slideToggle("200");
});
});