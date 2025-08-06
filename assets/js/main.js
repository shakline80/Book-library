(function ($) {
	"use strict";

    jQuery(document).ready(function($){

		

				
		         //===== Sticky Menu-Bar Start
		        $(window).on('scroll',function(event) {    
		            var scroll = $(window).scrollTop();
		             if (scroll < 100) {
		                 $(".header-bar-area").removeClass("sticky");
		             }else{
		                 $(".header-bar-area").addClass("sticky");
		             }
		         });
		        //===== Sticky Menu-Bar End


		    
				// Owl-Carousel Plugin Active Start
				$(".hero-slider").owlCarousel({
					items:1,
					nav:false,
					dot:true,
					loop:true,
					margin:15,
					autoplay:false,
					autoplayTimeout:3000,
					smartSpeed:1000,

				});
				// Owl-Carousel Plugin Active End

				// Owl-Carousel Plugin Active Start
				$(".best-sell-slider").owlCarousel({
					items:1,
					nav:true,
					dot:false,
					loop:true,
					margin:5,
					autoplay:false,
					autoplayTimeout:3000,
					smartSpeed:1000,
					navText: ["<i class='fal fa-angle-left'></i>", "<i class='fal fa-angle-right'></i>"],
			

				});
				// Owl-Carousel Plugin Active End

				$(document).ready(function(){ 
					$('.tab-a').click(function(){  
					  $(".tab").removeClass('tab-active');
					  $(".tab[data-id='"+$(this).attr('data-id')+"']").addClass("tab-active");
					  $(".tab-a").removeClass('active-a');
					  $(this).parent().find(".tab-a").addClass('active-a');
					 });
				});





				// Owl-Carousel Plugin Active Start
				$(".popularbook-slider").owlCarousel({
					items:5,
					nav:true,
					dot:true,
					loop:true,
					margin:20,
					autoplay:false,
					autoplayTimeout:3000,
					smartSpeed:1000,
					navText: ["<i class='fal fa-angle-left'></i>", "<i class='fal fa-angle-right'></i>"],
					responsiveClass:true,
					responsive : {
						// breakpoint from 0 up
						0 : {
							items:1,
						},
						// breakpoint from 480 up
						480 : {
							items:1,
						},
						// breakpoint from 768 up
						768 : {
							items:3,
						},
						992 : {
							items:4,
						},
						1200 : {
							items:5,
						}
					}

				});
				// Owl-Carousel Plugin Active End



				// Owl-Carousel Plugin Active Start
				$(".popular-newbook-warp").owlCarousel({
					items:5,
					nav:true,
					dot:true,
					loop:true,
					margin:20,
					autoplay:false,
					autoplayTimeout:3000,
					smartSpeed:1000,
					navText: ["<i class='fal fa-angle-left'></i>", "<i class='fal fa-angle-right'></i>"],
					responsiveClass:true,
					responsive : {
						// breakpoint from 0 up
						0 : {
							items:1,
						},
						// breakpoint from 480 up
						480 : {
							items:1,
						},
						// breakpoint from 768 up
						768 : {
							items:2,
						},
						992 : {
							items:4,
						},
						1200 : {
							items:5,
						}
					}

				});
				// Owl-Carousel Plugin Active End


				$('.filter_ul ul li, .slideMenu ul li').click(function(j) {
					var dropDown = $(this).closest('.expanded').find('ul');
					   $('.expanded ul').slideUp();
				   
					dropDown.stop(false, false).slideToggle();
					j.preventDefault();
				  });


				  $('.toggle').click(function(e) {
					e.preventDefault();
				
				  let $this = $(this);
				
				  if ($this.next().hasClass('show')) {
					  $this.next().removeClass('show');
					  $this.next().slideUp(350);
				  } else {
					  $this.parent().parent().find('li .inner').removeClass('show');
					  $this.parent().parent().find('li .inner').slideUp(350);
					  $this.next().toggleClass('show');
					  $this.next().slideToggle(350);
				  }
			  });
			

			  $(".filter_ul li").click(function(event){  
				$(this).toggleClass('active').siblings().removeClass('active'); 
			});  
	
			
			$(".menu_trigger").click(function(){
				$(".slideMenu").addClass("active");
			  });
			$(".close_x ").click(function(){
				$(".slideMenu").removeClass("active");
			});
			
			$(" .fTrigger").click(function(){
				$(".fixed_sidebar").addClass("active");
			  });
			$(".filter_x").click(function(){
				$(".fixed_sidebar").removeClass("active");
			});


			$("#link_1").click(function(){
				$(".ul_1").toggleClass("active");
			});
			
			$("#link_2").click(function(){
				$(".ul_2").toggleClass("active");
			});
			


	});



    jQuery(window).load(function(){


    });


}(jQuery));	