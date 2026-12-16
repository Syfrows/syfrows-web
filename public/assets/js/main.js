(function ($) {
	"use strict";

/*=============================================
	=    		 Preloader			      =
=============================================*/
function preloader() {
	$('#preloader').delay(0).fadeOut();
};

$(window).on('load', function () {
	preloader();
	mainSlider();
	wowAnimation();
});




/*=============================================
	=    		Mobile Menu			      =
=============================================*/
//SubMenu Dropdown Toggle
if ($('.menu-area li.menu-item-has-children ul').length) {
	$('.menu-area .navigation li.menu-item-has-children').append('<div class="dropdown-btn"><span class="fas fa-angle-down"></span></div>');

}

//Mobile Nav Hide Show
if ($('.mobile-menu').length) {

	var mobileMenuContent = $('.menu-area .main-menu').html();
	$('.mobile-menu .menu-box .menu-outer').append(mobileMenuContent);

	//Dropdown Button
	$('.mobile-menu li.menu-item-has-children .dropdown-btn').on('click', function () {
		$(this).toggleClass('open');
		$(this).prev('ul').slideToggle(300);
	});
	//Menu Toggle Btn
	$('.mobile-nav-toggler').on('click', function () {
		$('body').addClass('mobile-menu-visible');
	});

	//Menu Toggle Btn
	$('.menu-backdrop, .mobile-menu .close-btn').on('click', function () {
		$('body').removeClass('mobile-menu-visible');
	});
}



/*=============================================
	=     Menu sticky & Scroll to top      =
=============================================*/
$(window).on('scroll', function () {
	var scroll = $(window).scrollTop();
	if (scroll < 245) {
		$("#sticky-header").removeClass("sticky-menu");
		$('.scroll-to-target').removeClass('open');

	} else {
		$("#sticky-header").addClass("sticky-menu");
		$('.scroll-to-target').addClass('open');
	}
});


/*=============================================
	=    		 Scroll Up  	         =
=============================================*/
if ($('.scroll-to-target').length) {
  $(".scroll-to-target").on('click', function () {
    var target = $(this).attr('data-target');
    var top = (target === 'html' || target === 'body') ? 0 : $(target).offset().top;
    // A fixed 320ms glide, however long the page is. Native smooth scrolling
    // paces itself by distance, so from the footer of a long page it crawled.
    var startY = window.pageYOffset, delta = top - startY, t0 = null;
    if (Math.abs(delta) < 2) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      window.scrollTo(0, top);
      return;
    }
    function step(ts) {
      if (t0 === null) t0 = ts;
      var k = Math.min((ts - t0) / 320, 1);
      window.scrollTo(0, startY + delta * (1 - Math.pow(1 - k, 3)));
      if (k < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  });
}


/*=============================================
	=    		Button Effect  	         =
=============================================*/
$('.btn').on('mouseenter', function (e) {
	var parentOffset = $(this).offset(),
		relX = e.pageX - parentOffset.left,
		relY = e.pageY - parentOffset.top;
	$(this).find('span').css({ top: relY, left: relX })
}).on('mouseout', function (e) {
	var parentOffset = $(this).offset(),
		relX = e.pageX - parentOffset.left,
		relY = e.pageY - parentOffset.top;
	$(this).find('span').css({ top: relY, left: relX })
});



/*=============================================
	=    		 Main Slider		      =
=============================================*/
function mainSlider() {
	var BasicSlider = $('.slider-active');
	BasicSlider.on('init', function (e, slick) {
		var $firstAnimatingElements = $('.single-slider:first-child').find('[data-animation]');
		doAnimations($firstAnimatingElements);
	});
	BasicSlider.on('beforeChange', function (e, slick, currentSlide, nextSlide) {
		var $animatingElements = $('.single-slider[data-slick-index="' + nextSlide + '"]').find('[data-animation]');
		doAnimations($animatingElements);
	});
	BasicSlider.slick({
		autoplay: false,
		autoplaySpeed: 10000,
		dots: true,
		fade: true,
		arrows: false,
		responsive: [
			{ breakpoint: 767, settings: { dots: false, arrows: false } }
		]
	});

	function doAnimations(elements) {
		var animationEndEvents = 'webkitAnimationEnd mozAnimationEnd MSAnimationEnd oanimationend animationend';
		elements.each(function () {
			var $this = $(this);
			var $animationDelay = $this.data('delay');
			var $animationType = 'animated ' + $this.data('animation');
			$this.css({
				'animation-delay': $animationDelay,
				'-webkit-animation-delay': $animationDelay
			});
			$this.addClass($animationType).one(animationEndEvents, function () {
				$this.removeClass($animationType);
			});
		});
	}
}


/*=============================================
	=    		Brand Active		      =
=============================================*/
$('.brand-active').slick({
	dots: false,
	infinite: true,
	speed: 1000,
	autoplay: true,
	arrows: false,
	slidesToShow: 6,
	slidesToScroll: 2,
	responsive: [
		{
			breakpoint: 1200,
			settings: {
				slidesToShow: 5,
				slidesToScroll: 1,
				infinite: true,
			}
		},
		{
			breakpoint: 992,
			settings: {
				slidesToShow: 4,
				slidesToScroll: 1
			}
		},
		{
			breakpoint: 767,
			settings: {
				slidesToShow: 2,
				slidesToScroll: 1,
				arrows: false,
			}
		},
		{
			breakpoint: 575,
			settings: {
				slidesToShow: 2,
				slidesToScroll: 1,
				arrows: false,
			}
		},
	]
});


/*=============================================
	=    testimonial Active		      =
=============================================*/
$('.testimonial-active').slick({
	dots: true,
	infinite: false,
	speed: 1000,
	autoplay: true,
	arrows: false,
	slidesToShow: 4,
	slidesToScroll: 1,
	responsive: [
		{
			breakpoint: 1200,
			settings: {
				slidesToShow: 3,
				slidesToScroll: 1,
				infinite: true,
			}
		},
		{
			breakpoint: 992,
			settings: {
				slidesToShow: 2,
				slidesToScroll: 1
			}
		},
		{
			breakpoint: 767,
			settings: {
				slidesToShow: 1,
				slidesToScroll: 1,
				arrows: false,
			}
		},
		{
			breakpoint: 575,
			settings: {
				slidesToShow: 1,
				slidesToScroll: 1,
				arrows: false,
			}
		},
	]
});


/*=============================================
	=    testimonial Active		      =
=============================================*/
$('.testimonial-active-two').slick({
	dots: true,
	infinite: false,
	speed: 1000,
	autoplay: true,
	arrows: false,
	slidesToShow: 4,
	slidesToScroll: 1,
	responsive: [
		{
			breakpoint: 1200,
			settings: {
				slidesToShow: 3,
				slidesToScroll: 1,
				infinite: true,
			}
		},
		{
			breakpoint: 992,
			settings: {
				slidesToShow: 2,
				slidesToScroll: 1
			}
		},
		{
			breakpoint: 767,
			settings: {
				slidesToShow: 1,
				slidesToScroll: 1,
				arrows: false,
			}
		},
		{
			breakpoint: 575,
			settings: {
				slidesToShow: 1,
				slidesToScroll: 1,
				arrows: false,
			}
		},
	]
});


/*=============================================
	=    Services Active		      =
=============================================*/
$('.services-active').slick({
	dots: true,
	infinite: false,
	speed: 1000,
	autoplay: true,
	arrows: false,
	slidesToShow: 3,
	slidesToScroll: 1,
	responsive: [
		{
			breakpoint: 1200,
			settings: {
				slidesToShow: 3,
				slidesToScroll: 1,
				infinite: true,
			}
		},
		{
			breakpoint: 992,
			settings: {
				slidesToShow: 2,
				slidesToScroll: 1
			}
		},
		{
			breakpoint: 767,
			settings: {
				slidesToShow: 1,
				slidesToScroll: 1,
				arrows: false,
			}
		},
		{
			breakpoint: 575,
			settings: {
				slidesToShow: 1,
				slidesToScroll: 1,
				arrows: false,
			}
		},
	]
});


/*=============================================
	=    Team Active		      =
=============================================*/
$('.team-active').slick({
	dots: true,
	infinite: false,
	speed: 1000,
	autoplay: true,
	arrows: false,
	slidesToShow: 3,
	slidesToScroll: 1,
	responsive: [
		{
			breakpoint: 1200,
			settings: {
				slidesToShow: 3,
				slidesToScroll: 1,
				infinite: true,
			}
		},
		{
			breakpoint: 992,
			settings: {
				slidesToShow: 2,
				slidesToScroll: 1
			}
		},
		{
			breakpoint: 767,
			settings: {
				slidesToShow: 1,
				slidesToScroll: 1,
				arrows: false,
			}
		},
		{
			breakpoint: 575,
			settings: {
				slidesToShow: 1,
				slidesToScroll: 1,
				arrows: false,
			}
		},
	]
});


/*=============================================
	=    Inner Project Active		      =
=============================================*/
$('.inner-project-active').slick({
	dots: false,
	infinite: true,
	speed: 1000,
	autoplay: true,
	arrows: true,
	prevArrow: '<button type="button" class="slick-prev"><i class="fal fa-long-arrow-left"></i></button>',
	nextArrow: '<button type="button" class="slick-next"><i class="fal fa-long-arrow-right"></i></button>',
	appendArrows: ".inner-project-nav",
	slidesToShow: 3,
	slidesToScroll: 1,
	centerMode: true,
	centerPadding: '295px',
	responsive: [
		{
			breakpoint: 1600,
			settings: {
				slidesToShow: 3,
				slidesToScroll: 1,
				infinite: true,
				centerPadding: '180px',
			}
		},
		{
			breakpoint: 1400,
			settings: {
				slidesToShow: 3,
				slidesToScroll: 1,
				infinite: true,
				centerPadding: '100px',
			}
		},
		{
			breakpoint: 1200,
			settings: {
				slidesToShow: 3,
				slidesToScroll: 1,
				infinite: true,
				centerPadding: '40px',
			}
		},
		{
			breakpoint: 992,
			settings: {
				slidesToShow: 2,
				slidesToScroll: 1,
				centerPadding: '40px',
			}
		},
		{
			breakpoint: 767,
			settings: {
				slidesToShow: 1,
				slidesToScroll: 1,
				arrows: false,
				centerPadding: '20px',
			}
		},
		{
			breakpoint: 575,
			settings: {
				slidesToShow: 1,
				slidesToScroll: 1,
				arrows: false,
				centerPadding: '0px',
			}
		},
	]
});


/*=============================================
	=         Project Active           =
=============================================*/
if (jQuery(".project-active").length > 0) {
	let courses = new Swiper(".project-active", {
		slidesPerView: 1,
		spaceBetween: 20,
		loop: true,
		autoplay: false,
		breakpoints: {
			500: {
				slidesPerView: 1.4,
				spaceBetween: 20,
			},
			768: {
				slidesPerView: 2.2,
				spaceBetween: 20,
			},
			992: {
				slidesPerView: 3,
				spaceBetween: 20,
			},
			1200: {
				slidesPerView: 3.4,
				spaceBetween: 20,
			},
			1500: {
				slidesPerView: 3.3,
				spaceBetween: 20,
			},
		},
		// If we need pagination
		pagination: {
			el: ".project-swiper-pagination",
			clickable: true,
		},

		// Navigation arrows
		navigation: {
			nextEl: ".swiper-button-next",
			prevEl: ".swiper-button-prev",
		},

		// And if we need scrollbar
		scrollbar: {
			el: ".swiper-scrollbar",
		},
	});
}


/*=============================================
	=         Project Active           =
=============================================*/
if (jQuery(".project-active-three").length > 0) {
	let courses = new Swiper(".project-active-three", {
		slidesPerView: 1,
		spaceBetween: 20,
		loop: true,
		autoplay: false,
		breakpoints: {
			500: {
				slidesPerView: 1.4,
				spaceBetween: 20,
			},
			768: {
				slidesPerView: 2,
				spaceBetween: 20,
			},
			992: {
				slidesPerView: 2.4,
				spaceBetween: 20,
			},
			1200: {
				slidesPerView: 2.7,
				spaceBetween: 20,
			},
			1500: {
				slidesPerView: 2.8,
				spaceBetween: 20,
			},
		},
		// If we need pagination
		pagination: {
			el: ".project-swiper-pagination",
			clickable: true,
		},

		// Navigation arrows
		navigation: {
			nextEl: ".swiper-button-next",
			prevEl: ".swiper-button-prev",
		},

		// And if we need scrollbar
		scrollbar: {
			el: ".swiper-scrollbar",
		},
	});
}


/*=============================================
	=          Testimonial Active           =
=============================================*/
// What We Do: one auto-advancing row of service cards.
// Client Results: same side-scrolling carousel as What We Do, so the cards
// stay one row and readable instead of stacking on narrow screens.
if (document.querySelector('.sy-global-active')) {
  /* Working Together: same swipe affordance as the other card rows. Three
     slides only, so loop stays off on desktop where all three already fit. */
  var gCount = document.querySelectorAll('.sy-global-active .swiper-slide').length;
  new Swiper('.sy-global-active', {
    loop: false, slidesPerView: 1, spaceBetween: 24,
    autoHeight: false, grabCursor: true,
    pagination: { el: '.sy-global-active .swiper-pagination', clickable: true },
    breakpoints: { '992': { slidesPerView: Math.min(3, gCount) },
                   '768': { slidesPerView: Math.min(2, gCount) },
                   '576': { slidesPerView: Math.min(2, gCount) },
                   '0':   { slidesPerView: 1.08 } },
  });
}

/* Phones are laid out 780px wide (see head.html), which lands in the tablet
   breakpoint; they show one card at a time plus a peek of the next. */
var syPhone = document.documentElement.classList.contains('sy-phone');
if (document.querySelector('.cases-active-sy')) {
  var cCount = document.querySelectorAll('.cases-active-sy .swiper-slide').length;
  new Swiper('.cases-active-sy', {
    loop: cCount > 3,
    slidesPerView: 1,
    spaceBetween: 24,
    autoHeight: false,
    grabCursor: true,
    autoplay: { delay: 4200, disableOnInteraction: false, pauseOnMouseEnter: true },
    pagination: { el: '.cases-active-sy .swiper-pagination', clickable: true },
    breakpoints: {
      '992': { slidesPerView: Math.min(3, cCount) },
      '768': { slidesPerView: syPhone ? 1.15 : Math.min(2, cCount), spaceBetween: syPhone ? 20 : 24 },
      '576': { slidesPerView: Math.min(2, cCount) },
      '0': { slidesPerView: 1 },
    },
  });
}

/* Home services: no carousel any more. CSS shows all six as a grid on
   desktop and as a swipeable strip on phones and tablets (responsive.css,
   "Layout polish"), so nothing is hidden behind dots or autoplay. */
if (false && document.querySelector('.services-active-sy')) {
  var sCount = document.querySelectorAll('.services-active-sy .swiper-slide').length;
  new Swiper('.services-active-sy', {
    loop: sCount > 3,
    slidesPerView: 1,
    spaceBetween: 24,
    autoplay: { delay: 3200, disableOnInteraction: false, pauseOnMouseEnter: true },
    pagination: { el: '.services-active-sy .swiper-pagination', clickable: true },
    breakpoints: {
      '992': { slidesPerView: Math.min(3, sCount) },
      '768': { slidesPerView: Math.min(2, sCount) },
      '576': { slidesPerView: Math.min(2, sCount) },
      '0': { slidesPerView: Math.min(2, sCount), spaceBetween: 12 },
    },
  });
}

// With only a couple of testimonials, a 3-up loop repeats the same card
// twice on screen. Cap the view count at the number we actually have.
var tCount = document.querySelectorAll('.testimonial-active-three .swiper-slide').length;
var cap = function (n) { return Math.min(n, tCount); };
var serviceSwiper = new Swiper('.testimonial-active-three', {
	// Optional parameters
	loop: tCount > 3,
	slidesPerView: 1,
	spaceBetween: 30,
	autoplay: {
		delay: 5000,
		disableOnInteraction: true,
	},
	breakpoints: {
		'1500': {
			slidesPerView: cap(3),
		},
		'1200': {
			slidesPerView: cap(3),
		},
		'992': {
			slidesPerView: cap(3),
		},
		'768': {
			slidesPerView: cap(2),
		},
		'0': {
			slidesPerView: cap(1),
		},
	},
	// Navigation arrows
	navigation: {
		nextEl: ".swiper-button-next",
		prevEl: ".swiper-button-prev",
	},

	// If we need pagination
	pagination: {
		el: ".testimonial-swiper-pagination",
		clickable: true,
	},

});

/*=============================================
	=          Active Class               =
=============================================*/
$('.services-item-two').on('mouseenter', function () {
	$(this).addClass('active').parent().siblings().find('.services-item-two').removeClass('active');
})

/*=============================================
	=          Team social Active               =
=============================================*/
$('.team-item').hover(function () {
	$(this).find('.team-social').slideToggle(300);
	return false;
});


/*=============================================
	=          header btn active               =
=============================================*/
$(function () {
	$(".header-btn").on('click', function () {
		$('.header-contact-wrap, .body-contact-overlay').toggleClass("active");
		$('body').toggleClass("fix");
		return false;
	});
	$(".body-contact-overlay").on('click', function () {
		$('.header-contact-wrap, .body-contact-overlay').removeClass("active");
		$('body').removeClass("fix");
		return false;
	});
});


/*=============================================
	=        Mouse Active          =
=============================================*/
$(".slider-drag").on("mouseenter", function () {
    $(".mouseCursor").addClass("cursor-big");
});
$(".slider-drag").on("mouseleave", function () {
    $(".mouseCursor").removeClass("cursor-big");
});

$("a,.sub-menu,button").on("mouseenter", function () {
    $(".mouseCursor").addClass("opacity-0");
});
$("a,.sub-menu,button").on("mouseleave", function () {
    $(".mouseCursor").removeClass("opacity-0");
});

// Mouse Custom Cursor
function itCursor() {
    var myCursor = jQuery(".mouseCursor");
    if (myCursor.length) {
        if ($("body")) {
            const e = document.querySelector(".cursor-inner"),
            t = document.querySelector(".cursor-outer");
            let n,
            i = 0,
            o = !1;
            (window.onmousemove = function (s) {
            o ||
                (t.style.transform =
                "translate(" + s.clientX + "px, " + s.clientY + "px)"),
                (e.style.transform =
                "translate(" + s.clientX + "px, " + s.clientY + "px)"),
                (n = s.clientY),
                (i = s.clientX);
            }),
            $("body").on("mouseenter", "button, a, .cursor-pointer", function () {
                e.classList.add("cursor-hover"), t.classList.add("cursor-hover");
            }),
            $("body").on("mouseleave", "button, a, .cursor-pointer", function () {
                ($(this).is("a", "button") &&
                $(this).closest(".cursor-pointer").length) ||
                (e.classList.remove("cursor-hover"),
                t.classList.remove("cursor-hover"));
            }),
            (e.style.visibility = "visible"),
            (t.style.visibility = "visible");
        }
    }
}
itCursor();


/*=============================================
	=        parallaxMouse Active          =
=============================================*/
function parallaxMouse() {
	if ($('.parallax').length) {
		var scene = document.querySelectorAll('.parallax');
		for (var i = 0; i < scene.length; i++) {
			var parallaxInstance = new Parallax(scene[i], {
				relativeInput: true,
				hoverOnly: true,
				selector: '.layer',
				pointerEvents: true,
			});
		}
	};
};
parallaxMouse();

/*=============================================
	=    		Odometer Active  	       =
=============================================*/
/* The numbers are written into the page so they show even before (or
   without) this script. Counters still below the fold are zeroed here, out
   of sight, so they can roll up when scrolled to; any already on screen keep
   their number rather than flashing to 0. */
$('.odometer').each(function () {
	var r = this.getBoundingClientRect();
	if (window.Odometer && r.top > (window.innerHeight || 0)) {
		try { this.odometer = new window.Odometer({ el: this, value: 0, duration: 1800 }); } catch (err) { this.odometer = null; }
	} else {
		this.syShown = true;
	}
});
$('.odometer').appear(function (e) {
	var odo = $(".odometer");
	odo.each(function () {
		var countNumber = $(this).attr("data-count");
		/* Odometer wires itself up on DOMContentLoaded. The site's scripts are
		   deferred until after load, so that moment has already passed by the
		   time this file runs and the elements are never wrapped. Writing the
		   number straight in then printed it with no roll. Creating the
		   instance here and updating through it restores the count-up. */
		if (this.syShown) return;
		if (!this.odometer && window.Odometer) {
			try {
				this.odometer = new window.Odometer({ el: this, value: 0, duration: 1800 });
			} catch (err) { this.odometer = null; }
		}
		if (this.odometer && this.odometer.update) {
			this.odometer.update(countNumber);
		} else {
			$(this).html(countNumber);
		}
	});
});


/*=============================================
	=    		Magnific Popup		      =
=============================================*/
$('.popup-image').magnificPopup({
	type: 'image',
	gallery: {
		enabled: true
	}
});

/* magnificPopup video view */
$('.popup-video').magnificPopup({
	type: 'iframe'
});


/*=============================================
	=    		Isotope	Active  	      =
=============================================*/
$('.project-active-two').imagesLoaded(function () {
	// init Isotope
	var $grid = $('.project-active-two').isotope({
		itemSelector: '.grid-item',
		percentPosition: true,
		masonry: {
			columnWidth: '.grid-sizer',
		}
	});
	// filter items on button click
	$('.project-menu-nav').on('click', 'button', function () {
		var filterValue = $(this).attr('data-filter');
		$grid.isotope({ filter: filterValue });
	});

});
//for menu active class
$('.project-menu-nav button').on('click', function (event) {
	$(this).siblings('.active').removeClass('active');
	$(this).addClass('active');
	event.preventDefault();
});

/*=============================================
	=    		 Wow Active  	         =
=============================================*/
function wowAnimation() {
	var wow = new WOW({
		boxClass: 'wow',
		animateClass: 'animated',
		offset: 0,
		mobile: false,
		live: true
	});
	wow.init();
}


})(jQuery);