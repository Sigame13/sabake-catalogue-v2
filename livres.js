<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Catalogue | Éditions Sabaké</title>
<meta name="description" content="Catalogue des Éditions Sabaké, maison d'édition dédiée aux littératures africaines : romans, poésie, essais, jeunesse et culture.">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Young+Serif&family=Figtree:wght@400;500;600&display=swap" rel="stylesheet">
<style>
:root{
  --indigo:#1b2a4e; --indigo-2:#2c3f6e; --ochre:#c28a2c; --ochre-dk:#8a5d12;
  --paper:#f4f5f2; --card:#ffffff; --ink:#1c2233; --muted:#5b6478; --line:#d9dce3;
  --serif:"Young Serif",Georgia,"Times New Roman",serif;
  --sans:"Figtree",system-ui,-apple-system,"Segoe UI",Arial,sans-serif;
}
@media (prefers-color-scheme:dark){
  :root{--paper:#121826;--card:#1b2336;--ink:#eceef4;--muted:#a3abbd;--line:#2f3a54;--ochre:#e0a94a;--ochre-dk:#e0a94a}
}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;background:var(--paper);color:var(--ink);font:400 1.0625rem/1.6 var(--sans)}
a{color:inherit}
:focus-visible{outline:3px solid var(--ochre);outline-offset:2px}

/* En-tête : tissu indigo, motif inspiré du bogolan */
header{background:var(--indigo);color:#fff;padding:4.5rem 1.25rem 3.5rem;text-align:center;position:relative}
header::after{content:"";position:absolute;left:0;right:0;bottom:0;height:14px;
  background:
    repeating-linear-gradient(135deg,var(--ochre) 0 7px,transparent 7px 14px),
    var(--indigo-2);opacity:.95}
.maison{margin:0 0 .75rem;color:#e9cf9a;font-weight:500;letter-spacing:.02em}
h1{font:400 clamp(2.1rem,6vw,3.6rem)/1.1 var(--serif);margin:0 auto;max-width:18ch}
.intro{max-width:56ch;margin:1.25rem auto 0;color:#dbe0ee}

main{max-width:1100px;margin:0 auto;padding:2.5rem 1.25rem 4rem}
.outils{display:flex;flex-wrap:wrap;gap:1rem;align-items:center;justify-content:space-between;margin-bottom:2rem}
.filtres{display:flex;flex-wrap:wrap;gap:.5rem}
.filtres button{font:500 .95rem var(--sans);padding:.5rem 1rem;border-radius:999px;border:1.5px solid var(--line);
  background:var(--card);color:var(--ink);cursor:pointer;min-height:44px}
.filtres button[aria-pressed="true"]{background:var(--indigo);border-color:var(--indigo);color:#fff}
@media (prefers-color-scheme:dark){.filtres button[aria-pressed="true"]{background:var(--ochre);border-color:var(--ochre);color:#121826}}
#recherche{font:inherit;padding:.6rem 1rem;border:1.5px solid var(--line);border-radius:8px;background:var(--card);color:var(--ink);min-height:44px;width:min(100%,18rem)}

.grille{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:1.75rem;list-style:none;margin:0;padding:0}
.livre{background:var(--card);border:1px solid var(--line);border-radius:6px;display:flex;flex-direction:column;overflow:hidden}
.couv{aspect-ratio:2/3;display:flex;align-items:flex-end;padding:1.1rem;color:#fff;position:relative;background:var(--indigo)}
.couv img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.couv span{font:400 1.5rem/1.15 var(--serif);position:relative}
.couv.c1{background:var(--indigo)}.couv.c2{background:#6b3a22}.couv.c3{background:#2f5d50}.couv.c4{background:#7a2e3b}.couv.c5{background:#8a5d12}
.corps{padding:1.1rem 1.2rem 1.3rem;display:flex;flex-direction:column;gap:.5rem;flex:1}
.cat{margin:0;color:var(--ochre-dk);font-weight:600;font-size:.95rem}
.corps h2{font:400 1.35rem/1.2 var(--serif);margin:0}
.auteur{margin:0;color:var(--muted)}
.resume{margin:.25rem 0 0;font-size:1rem}
.meta{margin:.25rem 0 0;color:var(--muted);font-size:.9rem}
.actions{margin-top:auto;padding-top:.9rem}
.btn{display:inline-block;padding:.65rem 1.1rem;border-radius:6px;background:var(--indigo);color:#fff;text-decoration:none;font-weight:600;min-height:44px}
.btn:hover{background:var(--indigo-2)}
@media (prefers-color-scheme:dark){.btn{background:var(--ochre);color:#121826}.btn:hover{background:#f0bd63}}

.vide{max-width:52ch;margin:2rem auto;text-align:center}
.vide h2{font:400 1.6rem var(--serif);margin:0 0 .5rem}

footer{background:var(--indigo);color:#dbe0ee;padding:2.5rem 1.25rem}
footer .in{max-width:1100px;margin:0 auto}
footer h2{font:400 1.5rem var(--serif);color:#fff;margin:0 0 .5rem}
footer p{margin:.25rem 0}
footer a{color:#f0cf8c}
.copy{margin-top:1.5rem;font-size:.9rem;color:#a9b2cc}
@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}}
</style>
</head>
<body>

<header>
  <p class="maison">Maison d'édition, littératures africaines</p>
  <h1>Le catalogue des Éditions Sabaké</h1>
  <p class="intro">Des voix, des imaginaires et des savoirs pour lire l'Afrique dans toute sa richesse. Parcourez nos ouvrages et contactez-nous pour toute demande d'information ou de commande.</p>
</header>

<main>
  <div class="outils" id="outils">
    <div class="filtres" id="filtres" role="group" aria-label="Filtrer par catégorie"></div>
    <label><span class="sr" hidden>Rechercher un livre</span>
      <input id="recherche" type="search" placeholder="Rechercher un titre ou un auteur" aria-label="Rechercher un titre ou un auteur">
    </label>
  </div>
  <ul class="grille" id="grille"></ul>
  <div class="vide" id="vide" hidden></div>
</main>

<footer id="contact">
  <div class="in">
    <h2>Contact</h2>
    <p>Pour les commandes, les manuscrits et les partenariats :</p>
    <div id="coordonnees"></div>
    <p class="copy">© <span id="annee"></span> Éditions Sabaké. Tous droits réservés.</p>
  </div>
</footer>

<script src="livres.js"></script>
<script>
(function(){
  var CATS = ["Roman","Poésie","Essai","Jeunesse","Culture"];
  var grille = document.getElementById("grille");
  var vide = document.getElementById("vide");
  var filtres = document.getElementById("filtres");
  var recherche = document.getElementById("recherche");
  var outils = document.getElementById("outils");
  var etat = {cat:"Toutes", q:""};

  var livres = (typeof LIVRES !== "undefined" && Array.isArray(LIVRES)) ? LIVRES : [];
  var contact = (typeof CONTACT !== "undefined") ? CONTACT : {};

  function el(tag, cls, txt){
    var e = document.createElement(tag);
    if(cls) e.className = cls;
    if(txt !== undefined && txt !== "") e.textContent = txt;
    return e;
  }
  function norm(s){ return String(s||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,""); }

  function carte(l, i){
    var li = el("li","livre");
    var couv = el("div","couv c"+((i%5)+1));
    if(l.couverture){
      var img = el("img"); img.src = l.couverture; img.alt = "Couverture de " + (l.titre||"");
      img.loading = "lazy"; couv.appendChild(img);
    } else {
      couv.appendChild(el("span","",l.titre));
    }
    li.appendChild(couv);

    var c = el("div","corps");
    if(l.categorie) c.appendChild(el("p","cat",l.categorie));
    c.appendChild(el("h2","",l.titre));
    if(l.auteur) c.appendChild(el("p","auteur","Par " + l.auteur));
    if(l.resume) c.appendChild(el("p","resume",l.resume));

    var infos = [];
    if(l.editeur) infos.push(l.editeur);
    if(l.annee) infos.push(l.annee);
    if(l.pages) infos.push(l.pages + " pages");
    if(l.isbn) infos.push("ISBN " + l.isbn);
    if(l.prix) infos.push(l.prix);
    if(infos.length) c.appendChild(el("p","meta",infos.join(", ")));

    var act = el("div","actions");
    var lien = null;
    if(contact.email){
      lien = el("a","btn","Demander ce livre");
      lien.href = "mailto:" + contact.email + "?subject=" + encodeURIComponent("Demande : " + (l.titre||"un livre"));
    } else if(contact.facebook){
      lien = el("a","btn","Nous contacter");
      lien.href = contact.facebook; lien.target = "_blank"; lien.rel = "noopener";
    }
    if(lien) act.appendChild(lien);
    c.appendChild(act);
    li.appendChild(c);
    return li;
  }

  function afficher(){
    grille.textContent = "";
    var q = norm(etat.q);
    var liste = livres.filter(function(l){
      var okCat = etat.cat === "Toutes" || l.categorie === etat.cat;
      var okQ = !q || norm(l.titre).indexOf(q) > -1 || norm(l.auteur).indexOf(q) > -1;
      return okCat && okQ;
    });
    liste.forEach(function(l,i){ grille.appendChild(carte(l,i)); });

    vide.textContent = "";
    if(!livres.length){
      vide.hidden = false;
      vide.appendChild(el("h2","","Le catalogue arrive bientôt"));
      vide.appendChild(el("p","","Nos premiers ouvrages seront présentés ici. Suivez-nous pour ne rien manquer."));
    } else if(!liste.length){
      vide.hidden = false;
      vide.appendChild(el("h2","","Aucun livre trouvé"));
      vide.appendChild(el("p","","Essayez une autre catégorie ou un autre mot-clé."));
    } else {
      vide.hidden = true;
    }
  }

  function construireFiltres(){
    var presentes = CATS.filter(function(c){ return livres.some(function(l){ return l.categorie === c; }); });
    livres.forEach(function(l){ if(l.categorie && presentes.indexOf(l.categorie) < 0) presentes.push(l.categorie); });
    ["Toutes"].concat(presentes).forEach(function(c){
      var b = el("button","",c); b.type = "button";
      b.setAttribute("aria-pressed", c === etat.cat ? "true" : "false");
      b.addEventListener("click", function(){
        etat.cat = c;
        Array.prototype.forEach.call(filtres.children, function(x){ x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
        afficher();
      });
      filtres.appendChild(b);
    });
  }

  function construireContact(){
    var box = document.getElementById("coordonnees");
    function ligne(label, valeur, href){
      var p = el("p"); p.appendChild(document.createTextNode(label + " : "));
      if(href){ var a = el("a","",valeur); a.href = href; if(href.indexOf("http")===0){a.target="_blank";a.rel="noopener";} p.appendChild(a); }
      else p.appendChild(document.createTextNode(valeur));
      box.appendChild(p);
    }
    if(contact.email) ligne("E-mail", contact.email, "mailto:" + contact.email);
    if(contact.telephone) ligne("Téléphone", contact.telephone, "tel:" + contact.telephone.replace(/\s/g,""));
    if(contact.adresse) ligne("Adresse", contact.adresse);
    if(contact.facebook) ligne("Facebook", "Page officielle des Éditions Sabaké", contact.facebook);
  }

  recherche.addEventListener("input", function(){ etat.q = recherche.value; afficher(); });
  if(!livres.length) outils.hidden = true; else construireFiltres();
  construireContact();
  afficher();
  document.getElementById("annee").textContent = new Date().getFullYear();
})();
</script>
</body>
</html>
