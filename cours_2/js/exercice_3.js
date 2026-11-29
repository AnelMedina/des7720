// DES7720 — EXERCICE 3 — Conditions, animations et sons
//toujours nommer ici
let ellipsePosX;
let ellipsePosY;
let distanceMouseEllipse;
let vitesse;

//SON
let osc;
let enveloppe;
let reverb;
let frequency;


// setup() STATIQUE est une fonction qui s’exécute une seule fois au début du script
// roule 1 fois au début du script         
function setup() {

createCanvas(640,640);

// démarrer le synth - coller ceci dans setup 
// SETUP SYNTH 
enveloppe = new p5.Envelope();
reverb = new p5.Reverb(5);
enveloppe.setADSR(0.05, 1.0, 1.0, 1.0);

osc = new p5.Oscillator('sawtooth');
osc.disconnect();        // Retirer la sortie directe
osc.connect(enveloppe);  // Faire passer le son par l’enveloppe
reverb.wet(0.5);          // Mélange : 50 % d’effet

enveloppe.disconnect();
enveloppe.connect(reverb);
osc.amp(0.3);            // Volume du son
osc.start();

ellipsePosX = width/2;
ellipsePosY = height/2;

demarrerMain();


// fuctions invidividuelles MOUVEMENT
// Dessiner en boucle.

}
function draw() {
background(255, 255, 0);

dessinerMain();



distanceMouseEllipse = dist(doigtX,doigtY,ellipsePosX,ellipsePosY);
//console.log(distanceMouseEllipse);



vitesse = map(distanceMouseEllipse,0,width,5,0.001);



//ellipsePosX = constrain(ellipsePosX,100, width -100);
//ellipsePosY = constrain(ellipsePosY,100, height -100);

if (doigtX > ellipsePosX) {
ellipsePosX = ellipsePosX - vitesse;
}
else if (doigtX < ellipsePosX) {
    ellipsePosX = ellipsePosX + vitesse;
}
//test

if (doigtY > ellipsePosY) {
ellipsePosY = ellipsePosY - vitesse;
}
else if (doigtY < ellipsePosY) {
   ellipsePosY = ellipsePosY + vitesse;
}



if (pince) {
    ellipsePosX = lerp(ellipsePosX, doigtX, 0.2);
    ellipsePosY = lerp(ellipsePosY, doigtY, 0.2);

    push(); //au début de la commande push() on sauvegarde l’état du dessin
    fill (255,0,0)
    rect(0,0,width,height);
    pop(); //à la fin de la commande pop() on revient à l’état du dessin sauvegardé
}

noStroke();
dessinerMain();
//ellipsePosX = ellipsePosX +1;
//ellipsePosY = ellipsePosY +1;
ellipse(ellipsePosX,ellipsePosY,200);


}
function mousePressed () {
     //console.log("CLIK !");

 }
 function mouseReleased (){

 }

 function doigtPressed() {
    frequency = map(distanceMouseEllipse, 0, width, 820, 60);
     osc.freq(frequency);
     enveloppe.play();
     userStartAudio();
 }
 function doigtReleased() {
    osc.freq(200);
    enveloppe.play();
    userStartAudio();
 }