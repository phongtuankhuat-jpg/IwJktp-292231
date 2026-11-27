function upDate(previewPic){
     document.getElementById("image").innerHTML=previewPic.alt;
}
function unDo(){
    document.getElementById("image").innerHTML="Hover over an image below to display here.";
}
function focusFunction() {
  document.getElementById("myInput").style.background = "blue";
  document.getElementById("myInput").style.color = "white";
}

function blurFunction() {
  document.getElementById("myInput").style.background = "grey";
  document.getElementById("myInput").style.color = "black";
}