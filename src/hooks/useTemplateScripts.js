import { useEffect } from 'react';

function destroyOwlCarousel(selector) {
  const $ = window.jQuery;
  const $el = $(selector);
  if ($el.length && $el.hasClass('owl-loaded')) {
    $el.trigger('destroy.owl.carousel');
    $el.removeClass('owl-loaded owl-drag');
  }
}

export function useTemplateScripts() {
  useEffect(() => {
    const $ = window.jQuery;
    if (!$) return undefined;

    $('.mean-menu').meanmenu({ meanScreenWidth: '991' });

    const onScroll = () => {
      if ($(window).scrollTop() > 150) {
        $('.navbar-area').addClass('is-sticky');
      } else {
        $('.navbar-area').removeClass('is-sticky');
      }

      const scrolled = $(window).scrollTop();
      if (scrolled > 300) {
        $('.go-top').addClass('active');
      } else {
        $('.go-top').removeClass('active');
      }
    };

    $(window).on('scroll', onScroll);
    onScroll();

    destroyOwlCarousel('.testimonials-slider');
    $('.testimonials-slider').owlCarousel({
      loop: true,
      nav: false,
      autoplay: true,
      autoplayHoverPause: true,
      mouseDrag: true,
      margin: 30,
      center: true,
      dots: true,
      smartSpeed: 1000,
      responsive: {
        0: { items: 1 },
        576: { items: 1 },
        768: { items: 1 },
        992: { items: 3 },
        1200: { items: 3 },
      },
    });

    $('.go-top').on('click.template', () => {
      $('html, body').animate({ scrollTop: 0 }, 0);
    });

    $('.others-option-for-responsive .dot-menu').on('click.template', function () {
      $('.others-option-for-responsive .container .container').toggleClass('active');
    });

    $('.odometer').appear(function () {
      $('.odometer').each(function () {
        const countNumber = $(this).attr('data-count');
        $(this).html(countNumber);
      });
    });

    if ($('.wow').length && window.WOW) {
      const wow = new window.WOW({ mobile: false });
      wow.init();
    }

    if (window.jarallax) {
      window.jarallax(document.querySelectorAll('.jarallax'));
    }

    const hidePreloader = () => {
      $('.preloader').addClass('preloader-deactivate');
    };

    if (document.readyState === 'complete') {
      hidePreloader();
    } else {
      $(window).on('load.template', hidePreloader);
    }

    return () => {
      $(window).off('scroll', onScroll);
      $(window).off('load.template');
      $('.go-top').off('click.template');
      $('.others-option-for-responsive .dot-menu').off('click.template');
      destroyOwlCarousel('.testimonials-slider');
    };
  }, []);
}
