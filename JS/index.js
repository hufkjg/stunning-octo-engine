// ^ Write your JavaScript code here 

let themeToggleBtn = document.querySelector("#theme-toggle-button");
let html = document.documentElement; //^ <html>

let filterButtons = document.querySelectorAll(".portfolio-filter");
let portfolioItems = document.querySelectorAll(".portfolio-item")

let testimonialCard = document.querySelectorAll(".testimonial-card");
let nextTestimonial = document.querySelector("#next-testimonial");
let prevTestimonial = document.querySelector("#prev-testimonial")
let cunterIndex= 0;
let visibleCount = 3;
let arrColors = ['bg-primary', 'bg-secondary', 'bg-emerald-500', 'bg-red-500', 'bg-green-500', 'bg-yellow-500']



// // تحميل الخط المحفوظ عند فتح الصفحة
//   let savedFont = localStorage.getItem("siteFont");
//   if (savedFont) {
//     body.classList.add("font-" + savedFont);

//     for (let k = 0; k < fontButtons.length; k++) {
//       if (fontButtons[k].getAttribute("data-font") === savedFont) {
//         fontButtons[k].classList.add("active");
//         fontButtons[k].setAttribute("aria-checked", "true");
//       }
//     }
//   }


themeToggleBtn.addEventListener("click", () => {
    //^ الحل الاول
    // if(html.classList.contains("dark")){
    //     html.classList.remove("dark");
        
    // }else{
        
    //     html.classList.add("dark");
    // }
    //^ الحل التاني
 html.classList.toggle("dark");

  //^ localStorage  حفظ الاختيار
  if (html.classList.contains("dark")) {
    localStorage.setItem("theme", "dark");
  } else {
    localStorage.setItem("theme", "light");
  }
});



for(let i = 0; i <filterButtons.length; i++){

    filterButtons[i].addEventListener('click',function(){

        for(let j = 0; j < filterButtons.length; j++){
            filterButtons[j].classList.remove("active");
            filterButtons[j].setAttribute("aria-pressed", "false")
        }

        this.classList.add("active");
        this.setAttribute("aria-pressed", "true")

        filter = filterButtons[i].getAttribute("data-filter");

        for(let k =0; k <portfolioItems.length; k++){
            category = portfolioItems[k].getAttribute("data-category");

            if(filter === 'all' || category === filter){
                portfolioItems[k].style.display = "block";
            }else{
                portfolioItems[k].style.display = "none";

            }
        }
    });
}


function cards(){
    for(let i =0 ; i <testimonialCard.length; i++){

       testimonialCard[i].classList.add("hidden")
    }
    for(let i = 0; i <visibleCount; i++){

        
        index = (cunterIndex + i) % testimonialCard.length;
        
        testimonialCard[index].classList.remove("hidden")
    }
}

nextTestimonial.addEventListener('click', function(){
    cunterIndex++
    if(cunterIndex == testimonialCard.length){
        cunterIndex = 0;
    }
    cards()
})

prevTestimonial.addEventListener('click', function(){
    cunterIndex--
    if(cunterIndex < 0){
        cunterIndex = testimonialCard.length -1;
    }
    cards()
})


const settingsBtn = document.querySelector("#settings-toggle");
const settingsSidebar = document.querySelector("#settings-sidebar");
const closeSettings = document.querySelector("#close-settings");
const resetSettings = document.querySelector("#reset-settings");

// فتح اللوحة
settingsBtn.addEventListener("click", function() {
  settingsSidebar.classList.remove("translate-x-full");
  
});

// إغلاق اللوحة
closeSettings.addEventListener("click", function(){
  settingsSidebar.classList.add("translate-x-full");
 
});

function themeColor(){
  let cartina = '';
  for(let i =0; i <arrColors.length; i++ ){
    cartina += `<button class="w-12 h-12 rounded-full  ${arrColors[i]}"></button>`
    
    
  }
  
   document.getElementById("theme-colors-grid").innerHTML = cartina
}
themeColor()

let fontOption = document.querySelectorAll(".font-option");
let body = document.querySelector("body");

for(let i =0; i<fontOption.length; i++){
  fontOption[i].addEventListener('click', function(){
    for(let j = 0; j < fontOption.length; j++){
      fontOption[j].classList.remove("active");
      fontOption[j].setAttribute('aria-checked','false');
    }

    this.classList.add("active");
    this.setAttribute("aria-checked","true");

    let font = this.getAttribute("data-font")

    body.classList.remove("font-tajawal");
    body.classList.add(`font-${font}`)
    localStorage.setItem("siteFont", font);
  });
}

// let fontSeve = localStorage.getItem("siteFont");
// if(fontSeve !=null){
  
//      body.classList.remove("font-tajawal");
//      body.classList.add(`font-${fontSeve}`);
    
   
// }



  var themes = [
    { name: "theme-red", color: "#ef4444" },
    { name: "theme-green", color: "#22c55e" },
    { name: "theme-purple", color: "#a855f7" },
    { name: "theme-blue", color: "#6366f1" }
  ];

  var grid = document.getElementById("theme-colors-grid");

  // إنشاء الأزرار
  for (var i = 0; i < themes.length; i++) {
    var btn = document.createElement("button");
    btn.className =
      "w-12 h-12 rounded-full border-2 border-transparent transition";
    btn.style.backgroundColor = themes[i].color;
    btn.setAttribute("data-theme", themes[i].name);

    grid.appendChild(btn);
  }

  var buttons = grid.getElementsByTagName("button");

  // عند الضغط
  for (var j = 0; j < buttons.length; j++) {
    buttons[j].onclick = function () {

      // إزالة كل الثيمات
      document.body.className = document.body.className.replace(/theme-\S+/g, "");

      // إضافة الثيم الجديد
      var theme = this.getAttribute("data-theme");
      document.body.classList.add(theme);

      // حفظ الاختيار
      localStorage.setItem("siteTheme", theme);
    };
  }

  // تحميل الثيم المحفوظ
  var savedTheme = localStorage.getItem("siteTheme");
  if (savedTheme) {
    document.body.classList.add(savedTheme);
  }

