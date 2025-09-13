  const myButton = document.getElementById("button");
  myButton.addEventListener("click", function() {
    alert("Button Clicked");
    document.getElementById("Paragraph").innerHTML = "Hello World"
  });

  myButton.addEventListener("mouseover", function(){
    this.style.backgroundColor = "blue"
  })

  myButton.addEventListener("mouseout", function(){
    this.style.backgroundColor = "white"
  })
  myButton.addEventListener("click", function(){
    let list = document.getElementsByTagName('UL')[0];
    list.getElementsByClassName('Child')[0].innerHTML = "Nishanth"
  }) 



