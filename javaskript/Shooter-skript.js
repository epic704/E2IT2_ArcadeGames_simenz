var spielfeld_x=800;
var spielfeld_y=600;
var zielradius=50;
var startzeit;
var stopzeit;
var zaehler;
var spielende=5;
var spielzeit;
var timer1;
var speed1 = 100;
var timer2;
var leben;
var punkte;
var pruef = 0;

function malePunkt(){
    // Echte Größe von Spielfeld und Ziel lesen (passt sich dem Bildschirm an)
    var breite = $("#spielfeld").width() - $("#ziel").outerWidth();
    var hoehe = $("#spielfeld").height() - $("#ziel").outerHeight();
    var x=Math.random()*breite;
    var y=Math.random()*hoehe;
    $("#ziel").css("left",x+"px").css("top",y+"px").show();
    timer2=setTimeout(malePunkt, 2000);
}
function maleStatus(){
    var jetzt=new Date();
    var zwischenzeit=jetzt.getTime();
    var zeit=(zwischenzeit - startzeit)/ 1000;
    var status="Treffer: " + zaehler + " Spielzeit: " + zeit +" Sekunden Leben: " + leben;
    $("#status").html(status);
    timer1=setTimeout(maleStatus,speed1);  
}

// Wenn Seite geladen ist
$(document).ready(function() {

    $("#knopf").click(function(event){
	event.stopPropagation(); 
        $("#knopf").hide();
	    $("#ergebnis").hide();
        var jetzt=new Date();
	    startzeit=jetzt.getTime();
	    zaehler=0;
	    malePunkt();
	    maleStatus();
	    leben = 100;
		pruef = pruef + 1;
    })
   
    $("#ziel").click(function(event){
	event.stopPropagation();   // Verhindert das der click auf das Ziel als click auf Spielfeld wargenommen wird
	    zaehler = zaehler + 1;
	    //maleStatus();
	    clearTimeout(timer2);
	    //Kasten neu malen
		if (pruef == 1){
			malePunkt();
		}
    });
	if (pruef == 1){
    $("#spielfeld").click(function(){
	    if(leben <= 0){
		    var jetzt=new Date();
	        stopzeit=jetzt.getTime();
			spielzeit = (stopzeit - startzeit)/ 1000;
			punkte = 10000/(spielzeit/zaehler)
			var leg="Sie haben " + spielzeit + " Sekunden überlebt bis sie gestorben sind und haben Ziele " + zaehler + " getroffen. Das sind " + punkte + "Punkte";
		    $("#ergebnis").html(leg).show();
			$("#knopf").show().html("Erneut Spielen");
			clearTimeout(timer1)
			$("#ziel").hide();
			pruef = pruef - 1;
	    }
	    else{
	        leben = leben - 5;
			if(zaehler >= 5){
				leben = leben - 10;
	    	}
		}
    })
}

})	// end of document.ready