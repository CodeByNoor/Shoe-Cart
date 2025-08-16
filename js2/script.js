// // Ye code tab chalega jab page load ho jaye
// document.addEventListener("DOMContentLoaded", function () {
//     // Main image jisko change karna hai
//     const mainImage = document.getElementById("mainImage");
  
//     // Saari choti images select kar lo
//     const thumbnails = document.querySelectorAll(".small-box .img img");
  
//     // Har choti image pe event lagao
//     thumbnails.forEach((thumb) => {
//       thumb.addEventListener("click", function () {
//         // Jab click ho, main image ka src change karo
//         mainImage.src = this.src;
//       });
//     });
//   });


//   document.addEventListener("DOMContentLoaded", function () {
//     const mainImage = document.getElementById("mainImage");
//     const thumbnails = document.querySelectorAll(".small-box .img img");
//     thumbnails.forEach((thumb) => {
//         thumb.addEventListener("click", function () {
//             mainImage.src = this.src;
//         });
//       });
//     });



document.addEventListener("DOMContentLoaded",function(){
  const mainImage = document.getElementById("mainImage")
  const thumbnails = document.querySelectorAll(".small-box img");


  thumbnails.forEach((thumb)=>{
    thumb.addEventListener("click",function(){
          mainImage.style.opacity=0;
          setTimeout(()=>{
            mainImage.src = this.src;
            mainImage.style.opacity=1;
          },500);
          thumbnails.forEach((img)=> img.classList.remove("selected"));
          this.classList.add("selected");
    });
  });
});




// ################### drag and drop ################### 
const thumbnailContainer = document.getElementById("thumbnailContainer");
const dropArea = document.getElementById("drop-area");
const inputFile = document.getElementById("input-file");
const imageView = document.getElementById("img-view");

inputFile.addEventListener("change",uploadImage);

 function uploadImage(){
  let imglink = URL.createObjectURL(inputFile.files[0]) ;
  imageView.style.backgroundImage= `url(${imglink})`;
  imageView.textContent ="";
  imageView.style.border=0

  // Add to thumbnail list
  const button = document.createElement("button");
  button.className = "img";

  const img = document.createElement("img");
  img.src = imglink;
  img.alt = "Uploaded";

  img.addEventListener("click", function () {
    mainImage.style.opacity = 0;
    setTimeout(() => {
      mainImage.src = imglink;
      mainImage.style.opacity = 1;
    }, 500);
    document.querySelectorAll(".small-box img").forEach(img => img.classList.remove("selected"));
    img.classList.add("selected");
  });

  button.appendChild(img);
  thumbnailContainer.appendChild(button);

  // Auto set as main image
  mainImage.src = imglink;
}


dropArea.addEventListener("dragover",function(e){
  e.preventDefault();

});
dropArea.addEventListener("drop",function(e){
  e.preventDefault();
 

  inputFile.files= e.dataTransfer.files;
  uploadImage();
  // imageView.style.background = "linear-gradient(#e7baff,#030728)";
});
// ###################  image slider ###################### 

const swiper = new Swiper('.slider-wrapper', {
  loop:true,
  grabCursor:true,
  spaceBetween:30,
   // If we need pagination
  pagination: {
    el: '.swiper-pagination',
    clickable:true,
    dynamicBullets:true
  },
    
  // Navigation arrows
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
  //responsive break points
  breakpoints:{
    0:{
      slidesPerView:1
    },
    620:{
      slidesPerView:2
    },
    1024:{
      slidesPerView:3
    },
   
    
  }
});

