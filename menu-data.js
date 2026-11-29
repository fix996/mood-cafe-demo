/* Selección de cinco productos con foto del menú público de Mood, consultado el 29/11/2026. */
const MOOD_MENU = {
  "source": "https://menu-mood.vercel.app/",
  "capturedAt": "2026-11-29",
  "categories": [
    {
      "id": "cafe",
      "label": "Cafetería",
      "bg": "#B08059",
      "fg": "#fff",
      "subs": [
        {
          "t": "Cafés especiales",
          "items": [
            {
              "n": "Café capuchino",
              "p": 6000,
              "d": "Crema, chocolate, café con o sin leche y canela.",
              "ph": "Cafe-capuchino.png"
            }
          ]
        }
      ]
    },
    {
      "id": "frias",
      "label": "Bebidas Frías",
      "bg": "#E4BB61",
      "fg": "#5A331A",
      "subs": [
        {
          "t": "Limonadas especiales",
          "note": "$5.000 cada una",
          "items": [
            {
              "n": "Frutos rojos / del bosque",
              "p": 5000,
              "d": "",
              "ph": "Limonada-frutos-rojos.png"
            }
          ]
        }
      ]
    },
    {
      "id": "pan",
      "label": "Panadería",
      "bg": "#A35D3E",
      "fg": "#fff",
      "subs": [
        {
          "t": "Baguettes",
          "items": [
            {
              "n": "Baguetín Mood",
              "p": 8000,
              "d": "Queso tybo, mortadela tipo paladini, queso azul o roquefort, nueces y mayonesa casera.",
              "ph": "Baguette-Mood.png"
            }
          ]
        }
      ]
    },
    {
      "id": "dulces",
      "label": "Dulces",
      "bg": "#7A3C2D",
      "fg": "#fff",
      "subs": [
        {
          "t": "Croissants dulces",
          "items": [
            {
              "n": "Con crema texturizada y frutos del bosque",
              "p": 6000,
              "d": "",
              "ph": "Croissant-frutosrojos.png"
            }
          ]
        }
      ]
    },
    {
      "id": "combos",
      "label": "Combos",
      "bg": "#878364",
      "fg": "#fff",
      "subs": [
        {
          "t": "Combos",
          "items": [
            {
              "n": "Brunch saludable",
              "p": "Consultar",
              "d": "Huevo, palta, rúcula, tomatitos cherry, bacon, y queso crema o mayonesa de zanahoria.",
              "ph": "Brunch-Saludable.png"
            }
          ]
        }
      ]
    }
  ]
};
