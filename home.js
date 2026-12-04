function timerUPD(){
    var time = new
  Date().toLocaleTimeString("pt-BR", {
  hour:"2-digit",
  minute: "2-digit"});

$("#timer").html(time);

}

timerUPD();
setInterval(timerUPD, 1000);