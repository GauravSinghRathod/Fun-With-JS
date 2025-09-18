//1 Dark/Light Mode Toggle
let toggleMode = document.getElementById("Togglebtn");  
toggleMode.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});

//2 change box colors
 let changeButton = document.getElementById("changeclr");
 changeButton.addEventListener("click", () => {
  let boxes = document.querySelectorAll(".box");
  boxes.forEach((box) => {
     box.style.backgroundColor = getRandomColor();
  });
});
  function getRandomColor() {           // Function to generate a random color
    let letters = "0123456789ABCDEF";
    let color = "#";
    for (let i = 0; i < 6; i++) {
      color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
  }

// 3 hover button show fun fact
 let hoverButton = document.getElementById("hoverbtn");
  hoverButton.addEventListener("mouseover", ()=> {
    alert("Fun Fact: Watermelons are 92% water!");
  });

// 4 Add new div
 let AddNewdiv = document.getElementById("adddiv").onclick = ()=> {
    let newBox = document.createElement("div");    // Create new div
    newBox.classList.add("box"); //add class for style box
    newBox.innerText="new div box";
    document.getElementById("boxes").appendChild(newBox);   // Add it to the page
  };