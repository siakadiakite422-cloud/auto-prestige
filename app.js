const voitures = [
  { nom: "Mercedes-Benz G63 AMG", image: "AMG 63.webp", prix: 75000000 },
  { nom: "Mercedes-Benz GLE 450", image: "GLE 450.webp", prix: 55000000 },
  { nom: "BMW X5", image: "BM X5.webp", prix: 52000000 },
  { nom: "BMW Série 5", image: "BM SERIE 5.webp", prix: 35000000 },
  { nom: "Porsche Cayenne", image: "cayenne p.webp", prix: 75000000 },
  { nom: "Porsche 911", image: "911 p.webp", prix: 85000000 },
  { nom: "Toyota Land Cruiser 300", image: "LC 300.webp", prix: 95000000 },
  { nom: "Toyota Prado", image: "prado.webp", prix: 55000000 },
  { nom: "Range Rover Sport", image: "rang rover.webp", prix: 65000000 },
  { nom: "Range Rover Vogue", image: "range rover vogue.webp", prix: 68000000 },
  { nom: "Audi Q5", image: "A Q5.webp", prix: 40000000 },
  { nom: "Audi A6", image: "A6.webp", prix: 32000000 },
  { nom: "Lexus RX 350", image: "lexus 350.webp", prix: 35000000 },
  { nom: "Lexus LX 600", image: "LEXUS 600.webp", prix: 600000000 },
  { nom: "Toyota RAV4", image: "rav 4.jpg", prix: 30000000 },
  { nom: "Hyundai Tucson", image: "Tucson.webp", prix: 17000000 },
  { nom: "Kia Sportage", image: "KIA.webp", prix: 16000000 },
  { nom: "Ford Mustang GT", image: "MUSTANG.webp", prix: 28000000 },
  { nom: "Toyota Camry", image: "CAMRY.webp", prix: 18000000 },
  { nom: "Mercedes-Benz Classe C", image: "CLASSE C.jpg", prix: 18000000 }
];
const catalogue = document.getElementById("catalogue");
const recherche = document.getElementById("recherche");
const nombreResultats = document.getElementById("nombre-resultats");
const aucunResultat = document.getElementById("aucun-resultat");

function formaterPrix(prix) {
  return new Intl.NumberFormat("fr-FR").format(prix) + " FCFA";
}

function afficherVoitures(liste) {
  catalogue.innerHTML = "";

  nombreResultats.textContent =
    liste.length + (liste.length > 1 ? " véhicules trouvés" : " véhicule trouvé");

  aucunResultat.hidden = liste.length !== 0;

  liste.forEach(voiture => {
    const carte = document.createElement("article");
    carte.className = "voiture";

    const photo = document.createElement("img");
    photo.src = "images/" + voiture.image;
    photo.alt = voiture.nom;
    photo.loading = "lazy";

    photo.onerror = () => {
      photo.alt = "Photo indisponible : " + voiture.nom;
    };

    const titre = document.createElement("h3");
    titre.textContent = voiture.nom;

    const prix = document.createElement("p");
    prix.className = "prix";
    prix.textContent = formaterPrix(voiture.prix);

    const mention = document.createElement("p");
    mention.className = "prix-demande";
    mention.textContent = "Prix indicatif — Prix exact sur demande";

    const bouton = document.createElement("a");
    bouton.className = "bouton-whatsapp";

    const message = encodeURIComponent(
      "Bonjour AUTO-PRESTIGE ! Je suis intéressé par " +
      voiture.nom +
      ". Pourriez-vous me communiquer le prix exact et les disponibilités ?"
    );

    bouton.href = "https://wa.me/225703488135?text=" + message;
    bouton.target = "_blank";
    bouton.rel = "noopener noreferrer";
    bouton.textContent = "Contacter sur WhatsApp";

    carte.append(photo, titre, prix, mention, bouton);
    catalogue.appendChild(carte);
  });
}

// Affichage initial des 20 véhicules
afficherVoitures(voitures);

// Recherche des véhicules
recherche.addEventListener("input", () => {
  const terme = recherche.value
    .toLowerCase()
    .trim();

  const resultats = voitures.filter(voiture =>
    voiture.nom.toLowerCase().includes(terme)
  );

  afficherVoitures(resultats);
});

// Année automatique dans le pied de page
document.getElementById("annee").textContent =
  new Date().getFullYear();