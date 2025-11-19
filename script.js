
  $(document).ready(function(){
    $('.hero-carousel').slick({
      autoplay: true,
      autoplaySpeed: 3000,
      dots: true,
      arrows: false,
      fade: true,
      cssEase: 'linear'
    });
  });



   $(document).ready(function(){
    $('.featured-carousel').slick({
      slidesToShow: 4,
      slidesToScroll: 1,
      autoplay: true,
      autoplaySpeed: 3000,
      dots: true,
      
      // nextArrow: '<button type="button" class="text-black slick-next">Next</button>',
      // prevArrow: '<button type="button" class="text-black slick-prev">Prev</button>',

      prevArrow: $('#slick-prev'),
      nextArrow: $('#slick-next'),


      arrows: false,
      responsive: [
        {
          breakpoint: 1024,
          settings: { slidesToShow: 3 }
        },
        {
          breakpoint: 768,
          settings: { slidesToShow: 2 }
        },
        {
          breakpoint: 480,
          settings: { slidesToShow: 1 }
        }
      ]
    });
  });



  $(document).ready(function(){
    $('.card-carousel').slick({
      slidesToShow: 1,
      slidesToScroll: 1,
      autoplay: true,
      autoplaySpeed: 3000,
      dots: false,
      arrows: false,
      responsive: [
        {
          breakpoint: 1024,
          settings: { slidesToShow: 3 }
        },
        {
          breakpoint: 768,
          settings: { slidesToShow: 2 }
        },
        {
          breakpoint: 480,
          settings: { slidesToShow: 1 }
        }
      ]
    });
  });






const toggleBtn = document.getElementById('searchToggle');
  const searchInput = document.getElementById('searchInput');

  toggleBtn.addEventListener('click', () => {
    searchInput.classList.toggle('hidden');
    if (!searchInput.classList.contains('hidden')) {
      searchInput.focus();
    }
  });


