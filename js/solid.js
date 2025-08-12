// 1

// function m(num) {
//   let savedValues = [num]; 

//   function next(b) {
//     if (b === "=") {
//       return eval(savedValues.join("")); 
//     }
//     savedValues.push(b); 
//     return next; 
//   }

//   return next;
// }

// console.log(m("5")("+")("4")("*")("9")("="));

// ---------------------------------------------------------------------------