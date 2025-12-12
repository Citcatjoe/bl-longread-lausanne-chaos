(function($){

    window.scrollTo(0, 0);

    // Header panels fade-in animation
    gsap.set('.header-panel', { autoAlpha: 0 });
    gsap.to('.header-panel', {
        duration: 1.2,
        autoAlpha: 1,
        ease: 'power2.out',
        stagger: 0.2,
        delay: 0.5
    });
    
    setTimeout(function() { 
        bodyTl.play();
        //openingTl.play();
    }, 1000);


    $(document).ready(function () {
      function handleVideoStreaming() {
          $("video").each(function () {
              var $video = $(this);
              var isVisible = isInViewport($video);
              var placeholder = $video.siblings(".video-placeholder");
  
              if (isVisible) {
                  // Pour les vidéos avec lazy loading (data-src)
                  if (!$video.attr("src") && $video.data("src")) {
                      var src = $video.data("src");
                      $video.attr("src", src);
                      $video[0].load();
  
                      // Quand la vidéo est chargée, masquer le placeholder
                      $video.on("loadeddata", function () {
                          $video.closest(".video-wrapper").addClass("video-loaded");
                      });
                  }
  
                  // Jouer la vidéo si elle est en pause
                  if ($video[0].paused) {
                      $video[0].currentTime = 0; // Remettre au début
                      $video[0].play();
                  }
              } else {
                  // Mettre en pause et réinitialiser
                  if (!$video[0].paused) {
                      $video[0].pause();
                  }
                  $video[0].currentTime = 0; // Remettre au début
                  
                  // Pour les vidéos avec lazy loading, supprimer la source
                  if ($video.data("src")) {
                      $video.removeAttr("src");
                      $video[0].load();
                      $video.closest(".video-wrapper").removeClass("video-loaded"); // Remet le poster en place
                  }
              }
          });
      }
  
      function isInViewport($element) {
          var elementTop = $element.offset().top;
          var elementBottom = elementTop + $element.height();
          var viewportTop = $(window).scrollTop();
          var viewportBottom = viewportTop + $(window).height();
          return elementBottom > viewportTop && elementTop < viewportBottom;
      }
  
      setTimeout(handleVideoStreaming, 500);
      $(window).on("scroll resize", handleVideoStreaming);
  });
  
  
  

    $('.card .front button').on('click', function() {
        $(this).parent().parent().addClass('is-flipped');
    });

    $('.card .back .card-close').on('click', function() {
        $(this).closest('.card').removeClass('is-flipped');
        $('.jBox-closeButton').trigger('click');
    });

    // Card Slider functionality
    $('.card').each(function() {
        var $card = $(this);
        var $slides = $card.find('.slide');
        var $prevBtn = $card.find('.prev-btn');
        var $nextBtn = $card.find('.next-btn');
        var $pageIndicator = $card.find('.page-indicator');
        var currentSlide = 0;
        var totalSlides = $slides.length;

        function updateSlider() {
            $slides.removeClass('active');
            $slides.eq(currentSlide).addClass('active');
            $pageIndicator.text((currentSlide + 1) + '/' + totalSlides);
            
            // Disable/enable buttons
            $prevBtn.prop('disabled', currentSlide === 0);
            $nextBtn.prop('disabled', currentSlide === totalSlides - 1);
        }

        $prevBtn.on('click', function(e) {
            e.stopPropagation();
            if (currentSlide > 0) {
                currentSlide--;
                updateSlider();
            }
        });

        $nextBtn.on('click', function(e) {
            e.stopPropagation();
            if (currentSlide < totalSlides - 1) {
                currentSlide++;
                updateSlider();
            }
        });

        // Initialize
        updateSlider();
    });

    $('.hotspot').on('click', function() {
        $('.hotspot').removeClass('is-animated');
    });


    
    var controller = new ScrollMagic.Controller();
    var $body = $('body');
    var bodyTl = new TimelineMax({ paused: true })
        .to($body, 0.15, { autoAlpha: 1, ease: Power4.easeInOut });
       
    hideBody();
    function hideBody(){
        var hideBodyTl = new TimelineMax();
        hideBodyTl
            .set($body, { autoAlpha: 0 });
        return hideBodyTl;
    }

    new ScrollMagic.Scene({triggerElement: "#img-cards"})
    .on("enter", function (event) {
       // alert('lol');
       bodyTl.play();       
    }).triggerHook(0.6).addTo(controller);


     
  




   

         

	

        var options = {
            series: [{
              name: 'mg/j/1\'000 habitants',
              data: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]  // Start with zero values
            }],
            chart: {
            height: 400,
            type: 'bar',
            toolbar: {
              show: false
            }
          },
          colors: ['#6A83E5', '#7589E7', '#808FE9', '#8B95EB', '#969BED', '#A1A1EF', '#AAA7DF', '#AAA9D7', '#AAABCF', '#AAADCC', '#AAB0CC', '#AAB1CC', '#AAB2CC'],
          plotOptions: {
            bar: {
              borderRadius: 4,
              columnWidth: '60%',
              distributed: true
            }
          },
          legend: {
            show: false
          },
          dataLabels: {
            enabled: false,
            formatter: function (val) {
              return val;
            },
            style: {
              fontSize: '12px',
              colors: ['#ffffff']
            }
          },
          xaxis: {
            categories: ['Zurich', 'Lausanne', 'Coire', 'Genève', 'Yverdon', 'Zurchwill', 'Berne', 'Lugano', 'Bâle', 'Vevey', 'Schwyz', 'Neuchâtel', 'Morges'],
            labels: {
              rotate: -45,
              style: {
                fontSize: '12px'
              }
            }
          },
          grid: {
            borderColor: '#e7e7e7',
            row: {
              colors: ['#f3f3f3', 'transparent'],
              opacity: 0.5
            },
            padding: {
              bottom: -20
            }
          },
          yaxis: {
            min: 0,
            max: 1200,
            tickAmount: 12,
            title: {
              text: 'mg/j/1\'000 habitants',
              style: {
                fontSize: '14px',
                fontWeight: 600
              }
            },
            labels: {
              formatter: function(val) {
                return Math.round(val)
              }
            }
          },
          tooltip: {
            enabled: false,
            y: {
              formatter: function (val) {
                return val + " mg/j/1'000 habitants"
              }
            }
          }
          };
  
          var chart = new ApexCharts(document.querySelector("#chart"), options);
          
          // Render empty chart immediately
          chart.render();
          
          // Cacher le titre initialement
          gsap.set("#chart-title", { autoAlpha: 1 });
          
          // Données finales
          var finalData = [1081, 1071, 1024, 868, 758, 718, 705, 685, 619, 529, 437, 428, 368];
          
          var chartRendered = false;
          new ScrollMagic.Scene({
            triggerElement: "#chart",
            triggerHook: 0.5
          })
          .on("enter", function (event) {
            if (!chartRendered) {
              // Animer les barres
              chart.updateSeries([{
                name: 'mg/j/1\'000 habitants',
                data: finalData
              }], true);
              
              // Fade in du titre
              gsap.to("#chart-title", {
                duration: 1,
                autoAlpha: 1,
                ease: "power2.out"
              });
              chartRendered = true;
            }
          })
          .addTo(controller);
          

          // Chart 2 - Horizontal Bar Chart
          var options2 = {
            series: [{
              name: '',
              data: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0]  // Start with zero values
            }],
            chart: {
              height: 400,
              type: 'bar',
              toolbar: {
                show: false
              },
              animations: {
                enabled: true,
                easing: 'easeinout',
                speed: 1000,
                animateGradually: {
                  enabled: true,
                  delay: 150
                },
                dynamicAnimation: {
                  enabled: true,
                  speed: 350
                }
              }
            },
            colors: ['#6A83E5', '#7589E7', '#808FE9', '#8B95EB', '#969BED', '#A1A1EF', '#A8A5E3', '#AAA9D7', '#AAADCF', '#AAB2CC'],
            plotOptions: {
              bar: {
                borderRadius: 4,
                horizontal: true,
                barHeight: '60%',
                distributed: true
              }
            },
            legend: {
              show: false
            },
            dataLabels: {
              enabled: true,
              formatter: function (val) {
                return val;
              },
              style: {
                fontSize: '12px',
                colors: ['#ffffff']
              }
            },
            xaxis: {
              min: 0,
              max: 16,
              tickAmount: 8,
              categories: ['Lausanne', 'Bâle', 'Yverdon', 'Bienne', 'Schaffouse', 'Zurich', 'Fribourg', 'La Chaux-de-Fonds', 'Genève', 'Berne'],
              labels: {
                show: false
              },
              axisBorder: {
                show: false
              },
              axisTicks: {
                show: false
              }
            },
            yaxis: {
              labels: {
                show: true,
                style: {
                  fontSize: '12px',
                  fontWeight: 600
                }
              }
            },
            grid: {
              borderColor: '#e7e7e7',
              xaxis: {
                lines: {
                  show: true
                }
              },
              yaxis: {
                lines: {
                  show: false
                }
              }
            },
            tooltip: {
              enabled: false
            }
          };

          var chart2 = new ApexCharts(document.querySelector("#chart2"), options2);
          
          // Render empty chart immediately
          chart2.render();
          
          // Données finales
          var finalData2 = [14.3, 13.7, 12.5, 10.8, 10.8, 10.7, 10.5, 10.1, 10.1, 9];
          
          var chart2Rendered = false;
          new ScrollMagic.Scene({
            triggerElement: "#chart2",
            triggerHook: 0.5
          })
          .on("enter", function (event) {
            if (!chart2Rendered) {
              // Animer les barres
              chart2.updateSeries([{
                name: '',
                data: finalData2
              }], true);
              
              chart2Rendered = true;
            }
          })
          .addTo(controller);


$('.btn-encart').on('click', function() {
            // Find the parent .encart container
            var $encart = $(this).closest('.encart');
            
            // Show hidden content within this encart
            $encart.find('.encart-hidden').removeClass('encart-hidden');
            
            // Hide the "..." indicator within this encart
            $encart.find('.encart-tohide').addClass('encart-hidden');
            
            // Remove the button
            $(this).remove();
        });
          
  
})(jQuery);