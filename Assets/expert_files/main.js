document.getElementById("parent").innerHTML=`
   <nav class="navbar navbar-expand-lg bg-body-tertiary bg-primary">
      <div class="container-fluid">
        <a class="navbar-brand" href=""><img src="Assets/123.png" width="80" height="70" ></a>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
          <!-- <span class="navbar-toggler-icon"></span> -->
          <i class="bi bi-list text-white"></i>
        </button>
        <div class="collapse navbar-collapse" id="navbarSupportedContent">
          <ul class="navbar-nav ms-auto mb-2 mb-lg-0">
            <li class="nav-item">
              <a class="nav-link active" aria-current="page" href="index.html">Home</a>
            </li>
            <li class="nav-item">
              <a class="nav-link" href="aboutus.html">About Us</a>
            </li>
            <li class="nav-item dropdown">
              <a class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                Meals
              </a>
              <ul class="dropdown-menu">
                <li><a class="dropdown-item" href="regular.html">Regular</a></li>
                <li><a class="dropdown-item" href="lunch.html">Lunch</a></li>
                <li><a class="dropdown-item" href="snack.html">Snacks</a></li>
                <li><a class="dropdown-item" href="Desert.html">Dessert</a></li>
                <li><a class="dropdown-item" href="Beverages.html">Beverages</a></li>
              </ul>
            </li>
            <li class="nav-item">
              <a class="nav-link" href="gallery.html">Gallery</a>
            </li>
            <li class="nav-item">
              <a class="nav-link" href="awards.html">Awards</a>
            </li>
            <li class="nav-item">
              <a class="nav-link" href="catering.html" >Catering</a>
            </li>
            <li class="nav-item">
              <a class="nav-link" href="recipe.html" >Recipe of The Month</a>
            </li>
            <li class="nav-item">
              <a class="nav-link" href="contactus.html" >Contact Us</a>
            </li>
            <li class="nav-item">
              <a class="nav-link" href="feedback.html" >FeedBack</a>
            </li>
          </ul>
          <!-- <form class="d-flex" role="search">
            <input class="form-control me-2" type="search" placeholder="Search" aria-label="Search"/>
            <button class="btn btn-outline-success" type="submit">Search</button>
          </form> -->
        </div>
      </div>
    </nav>
`;
document.getElementById("footer").innerHTML=`
<!-- Footer -->
  <footer class="text-center text-lg-start bg-body-tertiary text-muted">
    <!-- Section: Social media -->
    <section class="d-flex justify-content-center justify-content-lg-between p-4 border-bottom">
      <!-- Left -->
      <div class="me-5 d-none d-lg-block">
        <span>Stay connected with Vinegar Food on social media:</span>
      </div>
      <!-- Left -->

      <!-- Right -->
      <div>
        <a href="" class="me-4 text-reset">
          <i class="fab fa-facebook-f"></i>
        </a>
        <a href="" class="me-4 text-reset">
          <i class="fab fa-twitter"></i>
        </a>
        <a href="" class="me-4 text-reset">
          <i class="fab fa-google"></i>
        </a>
        <a href="" class="me-4 text-reset">
          <i class="fab fa-instagram"></i>
        </a>
        <a href="" class="me-4 text-reset">
          <i class="fab fa-linkedin"></i>
        </a>
        <a href="" class="me-4 text-reset">
          <i class="fab fa-github"></i>
        </a>
      </div>
      <!-- Right -->
    </section>
    <!-- Section: Social media -->

    <!-- Section: Links  -->
    <section class="">
      <div class="container text-center text-md-start mt-5">
        <!-- Grid row -->
        <div class="row mt-3">
          <!-- Grid column -->
          <div class="col-md-3 col-lg-4 col-xl-3 mx-auto mb-4">
            <!-- Content -->
            <h6 class="text-uppercase fw-bold mb-4">
              <i class="fas fa-gem me-3"></i>Vinegar Food
            </h6>
            <p>
              At Vinegar Food, we serve authentic flavors with a touch of elegance. 
            From traditional Pakistani cuisine to Turkish delights, every dish is crafted with passion.
            </p>
          </div>
          <!-- Grid column -->

          <!-- Grid column -->
          <div class="col-md-2 col-lg-2 col-xl-2 mx-auto mb-4">
            <!-- Links -->
            <h6 class="text-uppercase fw-bold mb-4">
              Products
            </h6>
            <p>
              <a href="home.html" class="text-reset">Home</a>
            </p>
            <p>
              <a href="aboutus.html" class="text-reset">About Us</a>
            </p>
            <p>
              <a href="gallery.html" class="text-reset">Gallery</a>
            </p>
            <p>
              <a href="bbb.html" class="text-reset">Recipe Of the Month</a>
            </p>
          </div>
          <!-- Grid column -->

          <!-- Grid column -->
          <div class="col-md-3 col-lg-2 col-xl-2 mx-auto mb-4">
            <!-- Links -->
            <h6 class="text-uppercase fw-bold mb-4">
              Useful links
            </h6>
            <p>
              <a href="catering.html" class="text-reset">Catering</a>
            </p>
            <p>
              <a href="contactus.html" class="text-reset">Contact Us</a>
            </p>
            <p>
              <a href="awards.html" class="text-reset">Awards</a>
            </p>
            <p>
              <a href="feedback.html" class="text-reset">Feedback</a>
            </p>
          </div>
          <!-- Grid column -->

          <!-- Grid column -->
          <div class="col-md-4 col-lg-3 col-xl-3 mx-auto mb-md-0 mb-4">
            <!-- Links -->
            <h6 class="text-uppercase fw-bold mb-4">Contact</h6>
            <p><i class="fas fa-home me-3"></i> Star Gate Metro, Shahr-e-Faisal, Karachi</p>
            <p>
              <i class="fas fa-envelope me-3"></i>
              Vinegarfood@gmail.com
            </p>
            <p><i class="fas fa-phone me-3"></i> + 92 348 2971307</p>
            <p><i class="fas fa-print me-3"></i> + 92 317 2973405</p>
          </div>
          <!-- Grid column -->
        </div>
        <!-- Grid row -->
      </div>
    </section>
    <!-- Section: Links  -->

    <!-- Copyright -->
    <div class="text-center p-4" style="background-color: rgba(0, 0, 0, 0.05);">
      © 2025 Copyright:
      <a class="text-reset fw-bold" href="https://mdbootstrap.com/">Vinegarfood.com</a>
    </div>
    <!-- Copyright -->
  </footer>
  <!-- Footer -->
`