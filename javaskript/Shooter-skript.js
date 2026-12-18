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
var punkte = 0;
var pruef = 0;
var zielStart;

function malePunkt(){
    // Echte Größe von Spielfeld und Ziel lesen (passt sich dem Bildschirm an)
    var breite = $("#spielfeld").width() - $("#ziel").outerWidth();
    var hoehe = $("#spielfeld").height() - $("#ziel").outerHeight();
    var x=Math.random()*breite;
    var y=Math.random()*hoehe;
    $("#ziel").css("left",x+"px").css("top",y+"px").show();
	zielStart = new Date().getTime();
    timer2=setTimeout(malePunkt, 2000);
}
function maleStatus(){
    var jetzt=new Date();
    var zwischenzeit=jetzt.getTime();
    var zeit=(zwischenzeit - startzeit)/ 1000;
	var status="Treffer: " + zaehler + " Punkte: " + Math.round(punkte) + " Spielzeit: " + zeit +" Sekunden Leben: " + leben;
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
		punkte=0;
	    malePunkt();
	    maleStatus();
	    leben = 100;
		pruef = pruef + 1;
    })
   
       $("#ziel").click(function(event){
	event.stopPropagation();   // Verhindert das der click auf das Ziel als click auf Spielfeld wargenommen wird
	    zaehler = zaehler + 1;

	    // NEU: Reaktionszeit messen und Punkte gutschreiben
	    var reaktion = new Date().getTime() - zielStart;
	    punkte = punkte + 100 + Math.max(0, 1500 - reaktion) / 2;

	    clearTimeout(timer2);
	    //Kasten neu malen
		if (pruef == 1){
			malePunkt();
		}
    });

    $("#spielfeld").click(function(){
        if (pruef != 1){          // NEU: Spiel läuft nicht, Klicks zählen nicht
            return;
        }
	    if(leben <= 0){
		    var jetzt=new Date();
	        stopzeit=jetzt.getTime();
			spielzeit = (stopzeit - startzeit)/ 1000;
			// GEÄNDERT: keine Formel mehr, die Punkte sind schon da
			var leg="Sie haben " + spielzeit + " Sekunden überlebt, " + zaehler + " Ziele getroffen und " + Math.round(punkte) + " Punkte erreicht.";
		    $("#ergebnis").html(leg).show();
			$("#knopf").show().html("Erneut Spielen");
			clearTimeout(timer1)
			$("#ziel").hide();
			pruef = pruef - 1;
	    }
	    else{
	        leben = leben - 5;
			punkte = Math.max(0, punkte - 20);
			if(zaehler >= 5){
				leben = leben - 10;
	    	}
		}
    })

})	// end of document.ready