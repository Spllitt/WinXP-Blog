function timerUPD(){
  var time = new
  Date().toLocaleTimeString("pt-BR", {
  hour:"2-digit",
  minute: "2-digit"});

$("#timer").html(time);
}

timerUPD();
setInterval(timerUPD, 1000);

$(".desktop-icon").click(function(){
  if($(this).hasClass("SELECTED")){
    $(this).removeClass("SELECTED");
  }else{
    $(this).addClass("SELECTED");
  }
})

$(".desktop-icon").draggable({
  contaiment: ".areadetrabalho",
  stop: function(){
    $(this).removeClass("SELECTED");
    $(this).addClass("SELECTED");
  }
});

$("#start").on("click", function(){
  $("#start").toggleClass("ACTIVE");
  $("#STARTmenu").toggleClass("ACTIVE");
});