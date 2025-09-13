   $(document).ready(function() {
            // Update datetime
            function updateDateTime() {
                const now = new Date();
                const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' };
                $('#datetime').text(now.toLocaleDateString('en-US', options));
            }
            
            updateDateTime();
            setInterval(updateDateTime, 60000);
            
            // Get location
            if (navigator.geolocation) {
                navigator.geolocation.getCurrentPosition(function(position) {
                    $('#location').text(`Lat: ${position.coords.latitude.toFixed(2)}, Long: ${position.coords.longitude.toFixed(2)}`);
                }, function() {
                    $('#location').text('Location permission denied');
                });
            } else {
                $('#location').text('Geolocation not supported');
            }
            
            // Pet modal content
            $('.pet-card').click(function() {
                const petName = $(this).data('pet');
                let petContent = '';
                
                if (petName === 'Max') {
                    petContent = `
                        <img src="https://images.unsplash.com/photo-1552053831-71594a27632d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" height = "200px" alt="Max">
                        <h4>Max</h4>
                        <p><strong>Breed:</strong> Golden Retriever</p>
                        <p><strong>Age:</strong> 2 years</p>
                        <p><strong>Gender:</strong> Male</p>
                        <p><strong>Description:</strong> Max is a friendly and energetic dog who loves playing fetch and going for long walks. He's great with children and other pets.</p>
                    `;
                } else if (petName === 'Luna') {
                    petContent = `
                        <img src="img/img 10.jpg" height = "200px" alt="Luna">
                        <h4>Luna</h4>
                        <p><strong>Breed:</strong> Siamese</p>
                        <p><strong>Age:</strong> 1 year</p>
                        <p><strong>Gender:</strong> Female</p>
                        <p><strong>Description:</strong> Luna is a playful and curious cat who enjoys chasing toys and napping in sunny spots. She's litter trained and healthy.</p>
                    `;
                } else if (petName === 'Bella') {
                    petContent = `
                        <img src="img/img 9.jpg" height = "200px" alt="Bella">
                        <h4>Bella</h4>
                        <p><strong>Breed:</strong> Holland Lop</p>
                        <p><strong>Age:</strong> 6 months</p>
                        <p><strong>Gender:</strong> Female</p>
                        <p><strong>Description:</strong> Bella is a gentle and sweet rabbit who is litter trained and enjoys fresh vegetables and hay. She would make a great indoor pet.</p>
                    `;
                }
                
                $('#petDetails').html(petContent);
                $('#petModalLabel').text(petName);
            });
        });


        // pet owner
         $(document).ready(function() {
            // Update datetime
            function updateDateTime() {
                const now = new Date();
                const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' };
                $('#datetime').text(now.toLocaleDateString('en-US', options));
            }
            
            updateDateTime();
            setInterval(updateDateTime, 60000);
            
            // Get location
            if (navigator.geolocation) {
                navigator.geolocation.getCurrentPosition(function(position) {
                    $('#location').text(`Lat: ${position.coords.latitude.toFixed(2)}, Long: ${position.coords.longitude.toFixed(2)}`);
                }, function() {
                    $('#location').text('Location permission denied');
                });
            } else {
                $('#location').text('Geolocation not supported');
            }
            
            // Simulate progress for evening activities as time passes
            function updateActivityProgress() {
                const now = new Date();
                const hours = now.getHours();
                const minutes = now.getMinutes();
                
                // Update evening meal progress (scheduled for 6:00 PM)
                if (hours >= 18) {
                    const mealProgress = Math.min(100, ((hours - 18) * 60 + minutes) / 1.8);
                    $('.progress-bar').eq(1).css('width', mealProgress + '%');
                    if (mealProgress >= 100) {
                        $('.progress-bar').eq(1).siblings().find('.text-warning').html('<i class="fas fa-check-circle text-success"></i> Completed');
                    }
                }
                
                // Update evening walk progress (scheduled for 7:00 PM)
                if (hours >= 19) {
                    const walkProgress = Math.min(100, ((hours - 19) * 60 + minutes) / 2.7);
                    $('.progress-bar').eq(2).css('width', walkProgress + '%');
                    if (walkProgress >= 100) {
                        $('.progress-bar').eq(2).siblings().find('.text-warning').html('<i class="fas fa-check-circle text-success"></i> Completed');
                    }
                }
                
                // Update playtime progress (scheduled for 8:00 PM)
                if (hours >= 20) {
                    const playProgress = Math.min(100, ((hours - 20) * 60 + minutes) / 0.9);
                    $('.progress-bar').eq(3).css('width', playProgress + '%');
                    if (playProgress >= 100) {
                        $('.progress-bar').eq(3).siblings().find('.text-warning').html('<i class="fas fa-check-circle text-success"></i> Completed');
                    }
                }
            }
            
            setInterval(updateActivityProgress, 60000);
            updateActivityProgress();
        });
// veter
  $(document).ready(function () {
      // Date & time
      function updateDateTime() {
        const now = new Date();
        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' };
        $('#datetime').text(now.toLocaleDateString('en-US', options));
      }
      updateDateTime();
      setInterval(updateDateTime, 60000);

      // Location
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(function (pos) {
          $('#location').text(`Lat: ${pos.coords.latitude.toFixed(2)}, Long: ${pos.coords.longitude.toFixed(2)}`);
        }, function () {
          $('#location').text('Location permission denied');
        });
      } else {
        $('#location').text('Geolocation not supported');
      }
    });



    // animal

       $(document).ready(function () {
      // Date & time
      function updateDateTime() {
        const now = new Date();
        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' };
        $('#datetime').text(now.toLocaleDateString('en-US', options));
      }
      updateDateTime();
      setInterval(updateDateTime, 60000);

      // Location
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(function (pos) {
          $('#location').text(`Lat: ${pos.coords.latitude.toFixed(2)}, Long: ${pos.coords.longitude.toFixed(2)}`);
        }, function () {
          $('#location').text('Location permission denied');
        });
      } else {
        $('#location').text('Geolocation not supported');
      }

      // Pet details for modal
      $('.pet-card').click(function () {
        const petName = $(this).data('pet');
        let petContent = '';

        if (petName === 'Rocky') {
          petContent = `
            <img src="img/img 16.jpg" height = "200px" class="img-fluid mb-3">
            <h4>Rocky</h4>
            <p><strong>Breed:</strong> Labrador Retriever</p>
            <p><strong>Age:</strong> 3 years</p>
            <p><strong>Description:</strong> Rocky is a playful Labrador who loves outdoor activities and is great with families.</p>
          `;
        } else if (petName === 'Milo') {
          petContent = `
            <img src="img/img15.jpg" height = "200px" class="img-fluid mb-3">
            <h4>Milo</h4>
            <p><strong>Breed:</strong> Persian Cat</p>
            <p><strong>Age:</strong> 2 years</p>
            <p><strong>Description:</strong> Milo is a calm and affectionate Persian cat who loves cozy spots and cuddles.</p>
          `;
        } else if (petName === 'Coco') {
          petContent = `
            <img src="img/img 14.jpg" height = "200px" class="img-fluid mb-3">
            <h4>Coco</h4>
            <p><strong>Breed:</strong> Holland Lop</p>
            <p><strong>Age:</strong> 1 year</p>
            <p><strong>Description:</strong> Coco is a sweet bunny who enjoys gentle playtime and fresh greens.</p>
          `;
        }

        $('#petDetails').html(petContent);
      });
    });


    $(document).ready(function () {
      // Date & time
      function updateDateTime() {
        const now = new Date();
        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' };
        $('#datetime').text(now.toLocaleDateString('en-US', options));
      }
      updateDateTime();
      setInterval(updateDateTime, 60000);

      // Location
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(function (pos) {
          $('#location').text(`Lat: ${pos.coords.latitude.toFixed(2)}, Long: ${pos.coords.longitude.toFixed(2)}`);
        }, function () {
          $('#location').text('Location permission denied');
        });
      } else {
        $('#location').text('Geolocation not supported');
      }
    });
    $(document).ready(function () {
  $.getJSON("products.json", function (data) {
    let productHTML = "";
    data.forEach(function (item) {
      productHTML += `
        <div class="col-md-4 mb-4">
          <div class="card h-100 shadow-sm">
            <img src="${item.image}" class="card-img-top" alt="${item.name}">
            <div class="card-body">
              <h5 class="card-title">${item.name}</h5>
              <p class="card-text">$${item.price}</p>
              <a href="#" class="btn btn-primary">Buy Now</a>
            </div>
          </div>
        </div>`;
    });
    $("#product-list").html(productHTML);
  });
});

// about
$(function(){
      function updateDateTime(){
        const now = new Date();
        $('#datetime').text(now.toLocaleString());
      }
      updateDateTime(); setInterval(updateDateTime, 60000);
      if(navigator.geolocation){
        navigator.geolocation.getCurrentPosition(pos=>{
          $('#location').text(`Lat: ${pos.coords.latitude.toFixed(2)}, Long: ${pos.coords.longitude.toFixed(2)}`);
        },()=>$('#location').text('Location permission denied'));
      }
    });

    // contact
        $(function(){
      function updateDateTime(){
        const now = new Date();
        $('#datetime').text(now.toLocaleString());
      }
      updateDateTime(); setInterval(updateDateTime, 60000);
      if(navigator.geolocation){
        navigator.geolocation.getCurrentPosition(pos=>{
          $('#location').text(`Lat: ${pos.coords.latitude.toFixed(2)}, Long: ${pos.coords.longitude.toFixed(2)}`);
        },()=>$('#location').text('Location permission denied'));
      }
    });