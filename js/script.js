


var menu = document.getElementById('menu');
    var closeIcon = document.getElementById("closeIcon");

    menu.addEventListener('click', handleMenuClick);

    function handleMenuClick(event) {
      if (event.target instanceof HTMLAnchorElement) {
        closeIcon.checked = false;    
      }
}


// document.addEventListener("scroll", function(){
// // select all the sections and store in an array
//   var sections = document.querySelectorAll("section")
//   console.log(Array(sections))

// // remove the active class from all elements
//   sections.forEach(function (section){
//     section.classList.remove("active");
//   })

//   var currentView;
// // check which element is currently in view and store it in "currentView"
//   sections.forEach(function (section){
//     if (isElementVisible(section) === true) {
//       currentView = section;
//       console.log(`this is the second console ${section}`)
//     }
//   })

//   // add the active class to the section stored in current view
//   if(currentView){
//     currentView.classList.add("active");
//   }
// })

// function isElementVisible(el) {
//     var rect     = el.getBoundingClientRect(),
//         vWidth   = window.innerWidth || document.documentElement.clientWidth,
//         vHeight  = window.innerHeight || document.documentElement.clientHeight,
//         efp      = function (x, y) { return document.elementFromPoint(x, y) };     

//     // Return false if it's not in the viewport
//     if (rect.right < 0 || rect.bottom < 0 
//             || rect.left > vWidth || rect.top > vHeight)
//         return false;

//     // Return true if any of its four corners are visible
//     return (
//           el.contains(efp(rect.left,  rect.top))
//       ||  el.contains(efp(rect.right, rect.top))
//       ||  el.contains(efp(rect.right, rect.bottom))
//       ||  el.contains(efp(rect.left,  rect.bottom))
//     );
// }


    
      function setActive() {
        var sections = document.querySelectorAll("section");
        console.log(Array(sections))
        
        sections.forEach(function (section) {
          section.classList.remove("active");
        });

        var currentView;
        sections.forEach(function (section) {
          if (isElementVisible(section) === true) {
            currentView = section;
            console.log(`this is the second console ${section}`)
          }
        });
        if (currentView) currentView.classList.add("active");
      }

      document.querySelector(".outer-wrapper").addEventListener("scroll", setActive); 
      document.addEventListener("scroll", setActive); 

      function isElementVisible(el) {
        var rect = el.getBoundingClientRect(),
          vWidth = window.innerWidth || document.documentElement.clientWidth,
          vHeight = window.innerHeight || document.documentElement.clientHeight,
          efp = function (x, y) {
            return document.elementFromPoint(x, y);
          };

        if (
          rect.right < 0 ||
          rect.bottom < 0 ||
          rect.left > vWidth ||
          rect.top > vHeight
        )
          return false;

        
        return (
          el.contains(efp(rect.left, rect.top)) ||
          el.contains(efp(rect.right, rect.top)) ||
          el.contains(efp(rect.right, rect.bottom)) ||
          el.contains(efp(rect.left, rect.bottom))
        );
      }