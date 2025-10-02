function createStars() {
  const stars = document.getElementById("stars");
  for (let i = 0; i < 200; i++) {
    const star = document.createElement("div");
    star.className = "star";
    star.style.width = Math.random() * 2 + "px";
    star.style.height = star.style.width;
    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";
    star.style.animationDelay = Math.random() * 3 + "s";
    star.style.animationDuration = Math.random() * 2 + 2 + "s";
    stars.appendChild(star);
  }
}
createStars();

const music = document.getElementById("bgMusic");
const musicToggle = document.getElementById("musicToggle");
let isPlaying = false;

musicToggle.addEventListener("click", function () {
  if (isPlaying) {
    music.pause();
    musicToggle.innerHTML = '<i class="fas fa-music"></i> Music';
    isPlaying = false;
  } else {
    music.play();
    musicToggle.innerHTML = '<i class="fas fa-pause"></i> Pause Music';
    isPlaying = true;
  }
});

$(document).ready(function () {
  const validCredentials = { username: "admin", password: "12345" };
  let currentUser = null;

  function showPage(pageId) {
    $(".page-container").removeClass("active");
    $("#" + pageId).addClass("active");
  }

  $("#toggleLoginPassword").click(function () {
    const passwordField = $("#loginPassword");
    const type =
      passwordField.attr("type") === "password" ? "text" : "password";
    passwordField.attr("type", type);
    $(this).toggleClass("fa-eye fa-eye-slash");
  });

  $("#toggleRegisterPassword").click(function () {
    const passwordField = $("#registerPassword");
    const type =
      passwordField.attr("type") === "password" ? "text" : "password";
    passwordField.attr("type", type);
    $(this).toggleClass("fa-eye fa-eye-slash");
  });

  $("#toggleConfirmPassword").click(function () {
    const passwordField = $("#confirmPassword");
    const type =
      passwordField.attr("type") === "password" ? "text" : "password";
    passwordField.attr("type", type);
    $(this).toggleClass("fa-eye fa-eye-slash");
  });

  $("#loginForm").validate({
    rules: {
      username: { required: true, minlength: 3 },
      password: { required: true, minlength: 5 },
    },
    messages: {
      username: {
        required: "Astronaut ID required",
        minlength: "ID must be at least 3 characters",
      },
      password: {
        required: "Access code required",
        minlength: "Code must be at least 5 characters",
      },
    },
    errorClass: "error",
    errorElement: "span",
    submitHandler: function (form) {
      const username = $("#loginUsername").val();
      const password = $("#loginPassword").val();

      if (
        username === validCredentials.username &&
        password === validCredentials.password
      ) {
        currentUser = username;
        showPage("landingPage");
      } else {
        alert(
          "🚀 ACCESS DENIED\n\nUse credentials:\nAstronaut ID: admin\nAccess Code: 12345"
        );
      }
      return false;
    },
  });

  $("#registerForm").validate({
    rules: {
      fullname: { required: true, minlength: 3 },
      email: { required: true, email: true },
      username: { required: true, minlength: 3 },
      password: { required: true, minlength: 8 },
      confirmPassword: {
        required: true,
        minlength: 8,
        equalTo: "#registerPassword",
      },
    },
    messages: {
      fullname: {
        required: "Full name required",
        minlength: "Name must be at least 3 characters",
      },
      email: {
        required: "Email address required",
        email: "Please enter a valid email",
      },
      username: {
        required: "Astronaut ID required",
        minlength: "ID must be at least 3 characters",
      },
      password: {
        required: "Access code required",
        minlength: "Code must be at least 8 characters",
      },
      confirmPassword: {
        required: "Please confirm your code",
        minlength: "Code must be at least 8 characters",
        equalTo: "Access codes do not match",
      },
    },
    errorClass: "error",
    errorElement: "span",
    submitHandler: function (form) {
      $("#successMessage").fadeIn();
      setTimeout(function () {
        $("#registerForm")[0].reset();
        $("#successMessage").fadeOut();
        showPage("loginPage");
      }, 2000);
      return false;
    },
  });

  $("#showRegister").click(function (e) {
    e.preventDefault();
    showPage("registerPage");
  });

  $("#showLogin").click(function (e) {
    e.preventDefault();
    showPage("loginPage");
  });

  $("#logoutBtn").click(function () {
    currentUser = null;
    $("#loginForm")[0].reset();
    showPage("loginPage");
  });
});
