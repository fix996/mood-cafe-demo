/* Carta transcrita del menú público de Mood el 29/11/2026. Revisar antes de uso comercial. */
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
          "t": "Cafés clásicos",
          "items": [
            {
              "n": "Café expreso",
              "s": [
                [
                  "S",
                  3000
                ],
                [
                  "M",
                  4000
                ],
                [
                  "L",
                  5000
                ]
              ],
              "d": ""
            },
            {
              "n": "Lágrima",
              "s": [
                [
                  "S",
                  3000
                ],
                [
                  "M",
                  4000
                ],
                [
                  "L",
                  5000
                ]
              ],
              "d": ""
            },
            {
              "n": "Café con leche y crema",
              "s": [
                [
                  "S",
                  4500
                ],
                [
                  "M",
                  5500
                ],
                [
                  "L",
                  6500
                ]
              ],
              "d": ""
            },
            {
              "n": "Café expreso con crema",
              "s": [
                [
                  "S",
                  4500
                ],
                [
                  "M",
                  5500
                ],
                [
                  "L",
                  6500
                ]
              ],
              "d": ""
            }
          ]
        },
        {
          "t": "Cafés especiales",
          "items": [
            {
              "n": "Café moka",
              "p": 6000,
              "d": "Café con leche, cacao y crema."
            },
            {
              "n": "Café capuchino",
              "p": 6000,
              "d": "Crema, chocolate, café con o sin leche y canela.",
              "ph": "Cafe-capuchino.png"
            },
            {
              "n": "Café bombón",
              "p": 7000,
              "d": "Leche condensada, chocolate, café con o sin leche y crema texturizada."
            }
          ]
        },
        {
          "t": "Tés e infusiones",
          "note": "$3.000 cada uno",
          "items": [
            {
              "n": "Té negro",
              "p": 3000,
              "d": ""
            },
            {
              "n": "Boldo",
              "p": 3000,
              "d": ""
            },
            {
              "n": "Tilo",
              "p": 3000,
              "d": ""
            },
            {
              "n": "Té verde",
              "p": 3000,
              "d": ""
            },
            {
              "n": "Té con limón",
              "p": 3000,
              "d": ""
            }
          ]
        },
        {
          "t": "Submarinos",
          "items": [
            {
              "n": "Submarino clásico",
              "p": 5000,
              "d": ""
            },
            {
              "n": "Submarino con crema texturizada",
              "p": 6000,
              "d": ""
            },
            {
              "n": "Submarino con Nutella",
              "p": 7000,
              "d": "",
              "ph": "Submarino-nutella.png"
            },
            {
              "n": "Submarino chocolatoso",
              "p": 7000,
              "d": ""
            },
            {
              "n": "Submarino Block",
              "p": 7000,
              "d": "",
              "ph": "Submarino-nutella.png"
            }
          ]
        },
        {
          "t": "Chocolatadas",
          "items": [
            {
              "n": "Chocolatada clásica",
              "p": 3000,
              "d": ""
            },
            {
              "n": "Chocolatada con crema",
              "p": 4000,
              "d": ""
            }
          ]
        },
        {
          "t": "Lates saborizados",
          "note": "M $4.500 • L $5.500",
          "items": [
            {
              "n": "Vainilla",
              "s": [
                [
                  "M",
                  4500
                ],
                [
                  "L",
                  5500
                ]
              ],
              "d": ""
            },
            {
              "n": "Coco",
              "s": [
                [
                  "M",
                  4500
                ],
                [
                  "L",
                  5500
                ]
              ],
              "d": ""
            },
            {
              "n": "Caramelo",
              "s": [
                [
                  "M",
                  4500
                ],
                [
                  "L",
                  5500
                ]
              ],
              "d": ""
            },
            {
              "n": "Avellanas",
              "s": [
                [
                  "M",
                  4500
                ],
                [
                  "L",
                  5500
                ]
              ],
              "d": ""
            },
            {
              "n": "Pistacho",
              "s": [
                [
                  "M",
                  4500
                ],
                [
                  "L",
                  5500
                ]
              ],
              "d": ""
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
          "t": "Café late frío",
          "items": [
            {
              "n": "Late frío",
              "p": 4500,
              "d": "Puede ir saborizado con vainilla, coco, caramelo, avellanas o pistacho.",
              "ph": "Late-frio.png"
            }
          ]
        },
        {
          "t": "Frappuccino / Frappé",
          "note": "$7.000 cada uno",
          "items": [
            {
              "n": "Vainilla",
              "p": 7000,
              "d": ""
            },
            {
              "n": "Dulce de leche",
              "p": 7000,
              "d": "",
              "ph": "Frappe-dulcedeleche.png"
            },
            {
              "n": "Caramelo",
              "p": 7000,
              "d": ""
            },
            {
              "n": "Chocolate",
              "p": 7000,
              "d": "",
              "ph": "Frappe-chocolate.png"
            },
            {
              "n": "Frambuesa",
              "p": 7000,
              "d": "",
              "ph": "Frappe-frutilla.png"
            },
            {
              "n": "Pistacho",
              "p": 7000,
              "d": "",
              "ph": "Frappe-pistacho.png"
            },
            {
              "n": "Moka",
              "p": 7000,
              "d": "",
              "ph": "Cafe-frio-moka.png"
            },
            {
              "n": "Tiramisú",
              "p": 7000,
              "d": ""
            },
            {
              "n": "Oreo",
              "p": 7000,
              "d": ""
            }
          ]
        },
        {
          "t": "Jugo de naranja 100 % natural",
          "items": [
            {
              "n": "Jugo de naranja 100 % natural",
              "s": [
                [
                  "Chico",
                  3000
                ],
                [
                  "Mediano",
                  5000
                ],
                [
                  "Grande",
                  7000
                ]
              ],
              "d": ""
            }
          ]
        },
        {
          "t": "Limonadas clásicas",
          "note": "$4.000 cada una",
          "items": [
            {
              "n": "Limonada clásica",
              "p": 4000,
              "d": "",
              "ph": "Limonadas.png"
            },
            {
              "n": "Limonada con menta",
              "p": 4000,
              "d": "",
              "ph": "Limonada-menta.png"
            },
            {
              "n": "Limonada con menta y jengibre",
              "p": 4000,
              "d": "",
              "ph": "Limonada-menta.png"
            }
          ]
        },
        {
          "t": "Milkcream",
          "note": "$7.000 cada uno",
          "items": [
            {
              "n": "De chocolate",
              "p": 7000,
              "d": ""
            },
            {
              "n": "Dulce de leche",
              "p": 7000,
              "d": ""
            },
            {
              "n": "Frutilla",
              "p": 7000,
              "d": ""
            },
            {
              "n": "Oreo",
              "p": 7000,
              "d": ""
            }
          ]
        },
        {
          "t": "Licuados clásicos",
          "note": "M $6.000 • L $8.000",
          "items": [
            {
              "n": "Maracuyá",
              "s": [
                [
                  "M",
                  6000
                ],
                [
                  "L",
                  8000
                ]
              ],
              "d": ""
            },
            {
              "n": "Banana",
              "s": [
                [
                  "M",
                  6000
                ],
                [
                  "L",
                  8000
                ]
              ],
              "d": ""
            },
            {
              "n": "Frutilla",
              "s": [
                [
                  "M",
                  6000
                ],
                [
                  "L",
                  8000
                ]
              ],
              "d": ""
            },
            {
              "n": "Durazno",
              "s": [
                [
                  "M",
                  6000
                ],
                [
                  "L",
                  8000
                ]
              ],
              "d": ""
            }
          ]
        },
        {
          "t": "Licuados especiales",
          "note": "$6.000 cada uno",
          "items": [
            {
              "n": "Mango, durazno, ananá y agua",
              "p": 6000,
              "d": "",
              "ph": "Licuado-especial-Mango.png"
            },
            {
              "n": "Durazno y jugo exprimido de naranja",
              "p": 6000,
              "d": ""
            },
            {
              "n": "Kiwi, durazno y jugo exprimido de naranja",
              "p": 6000,
              "d": ""
            },
            {
              "n": "Frutilla, banana y jugo exprimido de naranja",
              "p": 6000,
              "d": ""
            },
            {
              "n": "Maracuyá, ananá, durazno y jugo exprimido de naranja",
              "p": 6000,
              "d": ""
            }
          ]
        },
        {
          "t": "Limonadas especiales",
          "note": "$5.000 cada una",
          "items": [
            {
              "n": "Coco",
              "p": 5000,
              "d": ""
            },
            {
              "n": "Frutos rojos / del bosque",
              "p": 5000,
              "d": "",
              "ph": "Limonada-frutos-rojos.png"
            },
            {
              "n": "Frutilla",
              "p": 5000,
              "d": ""
            }
          ]
        },
        {
          "t": "Limonadas: tamaños disponibles",
          "items": [
            {
              "n": "Limonadas",
              "s": [
                [
                  "500 ml",
                  4000
                ],
                [
                  "1 litro",
                  8000
                ]
              ],
              "d": ""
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
          "t": "Medialunas y criollos",
          "items": [
            {
              "n": "Medialuna de manteca",
              "p": 700,
              "d": ""
            },
            {
              "n": "Medialuna con crema pastelera",
              "p": 1000,
              "d": ""
            },
            {
              "n": "Medialuna con dulce de leche",
              "p": 1000,
              "d": ""
            },
            {
              "n": "Medialuna de jamón y queso",
              "p": 1500,
              "d": ""
            },
            {
              "n": "Criollos con hojaldre",
              "p": 600,
              "d": ""
            },
            {
              "n": "Tostadas de pan (x3)",
              "p": 2000,
              "d": ""
            }
          ]
        },
        {
          "t": "Baguettes",
          "items": [
            {
              "n": "Clásico",
              "p": 6000,
              "d": "Jamón cocido y queso.",
              "ph": "Baguette-clasico.png"
            },
            {
              "n": "Campestre",
              "p": 8000,
              "d": "Jamón, queso, lechuga, tomate y huevo frito."
            },
            {
              "n": "Serrano",
              "p": 8000,
              "d": "Jamón crudo, rúcula, tomate y queso.",
              "ph": "Baguette-Serrano.png"
            },
            {
              "n": "Clásico con verduras",
              "p": 8000,
              "d": "Jamón, queso, lechuga y tomate."
            },
            {
              "n": "Baguetín Mood",
              "p": 8000,
              "d": "Queso tybo, mortadela tipo paladini, queso azul o roquefort, nueces y mayonesa casera.",
              "ph": "Baguette-Mood.png"
            },
            {
              "n": "Baguetín Milán",
              "p": 8000,
              "d": "Queso tybo, salame tipo milán y mayonesa casera.",
              "ph": "Baguette-milan.png"
            },
            {
              "n": "Baguetín crudo o bondiola",
              "p": 8000,
              "d": "Queso tybo, jamón crudo o bondiola, queso en hebras tipo reggianito y mayonesa casera.",
              "ph": "Baguette-crudo-bondiola.png"
            }
          ]
        },
        {
          "t": "Croissants salados",
          "items": [
            {
              "n": "Jamón y queso",
              "p": 5000,
              "d": "",
              "ph": "Croissant-jamon-queso.png"
            },
            {
              "n": "Jamón, queso, lechuga y tomate",
              "p": 5000,
              "d": ""
            },
            {
              "n": "Huevo, panceta ahumada y queso crema",
              "p": 6000,
              "d": ""
            },
            {
              "n": "Queso crema, rúcula y jamón crudo",
              "p": 6000,
              "d": ""
            },
            {
              "n": "Huevo, jamón cocido y queso",
              "p": 6000,
              "d": ""
            }
          ]
        },
        {
          "t": "Tostados con pan artesanal",
          "items": [
            {
              "n": "Clásico",
              "p": 7000,
              "d": "Jamón y queso (4 triángulos)."
            },
            {
              "n": "Napolitano",
              "p": 6500,
              "d": "Queso, jamón cocido, tomate y pesto de nuez."
            },
            {
              "n": "4 quesos",
              "p": 6500,
              "d": "Gratinado."
            },
            {
              "n": "Queso y salame",
              "p": 6500,
              "d": "Gratinado."
            },
            {
              "n": "Clásico gratinado",
              "p": 6500,
              "d": "Jamón y queso."
            },
            {
              "n": "Clásico con verduras",
              "p": 6500,
              "d": "Jamón, queso, tomate, huevo y lechuga.",
              "ph": "Tostado-verduras.png"
            }
          ]
        },
        {
          "t": "Tostones",
          "note": "$8.000 cada uno",
          "items": [
            {
              "n": "Clásico",
              "p": 8000,
              "d": "Queso crema, rúcula, tomate cherry y jamón crudo.",
              "ph": "Toston-clasico.png"
            },
            {
              "n": "Queso crema y palta",
              "p": 8000,
              "d": "",
              "ph": "Toston-palta.png"
            },
            {
              "n": "Panceta",
              "p": 8000,
              "d": "Queso crema, huevo revuelto y panceta ahumada.",
              "ph": "Toston-panceta.png"
            },
            {
              "n": "Especial Mood",
              "p": 8000,
              "d": "Mayonesa cremosa de zanahoria, rúcula, queso en cubitos y tomates cherry.",
              "ph": "Toston-especial-mood.png"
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
              "n": "Clásico",
              "p": 3000,
              "d": ""
            },
            {
              "n": "Con crema pastelera",
              "p": 3000,
              "d": ""
            },
            {
              "n": "Con dulce de leche",
              "p": 5000,
              "d": ""
            },
            {
              "n": "Con Nutella",
              "p": 6000,
              "d": ""
            },
            {
              "n": "Con Nutella y frutilla",
              "p": 6000,
              "d": ""
            },
            {
              "n": "Chocolate Block",
              "p": 6000,
              "d": ""
            },
            {
              "n": "Con frutilla y crema texturizada",
              "p": 6000,
              "d": "",
              "ph": "Croissant-con-crema-frutilla.png"
            },
            {
              "n": "Dulce de leche y frutilla",
              "p": 6000,
              "d": ""
            },
            {
              "n": "Dulce de leche, crema y Oreo",
              "p": 6000,
              "d": "",
              "ph": "Croissant-oreo.png"
            },
            {
              "n": "Con crema texturizada y frutos del bosque",
              "p": 6000,
              "d": "",
              "ph": "Croissant-frutosrojos.png"
            }
          ]
        },
        {
          "t": "Cookies",
          "note": "$4.000 cada una",
          "items": [
            {
              "n": "Chocolate",
              "p": 4000,
              "d": ""
            },
            {
              "n": "Nutella",
              "p": 4000,
              "d": "",
              "ph": "Cookie-nutella.png"
            },
            {
              "n": "Clásica",
              "p": 4000,
              "d": ""
            },
            {
              "n": "Red Velvet",
              "p": 4000,
              "d": "",
              "ph": "Cookie-redvelvet.png"
            },
            {
              "n": "Pistacho",
              "p": 4000,
              "d": ""
            },
            {
              "n": "Kinder",
              "p": 4000,
              "d": ""
            },
            {
              "n": "Bombón",
              "p": 4000,
              "d": "",
              "ph": "Cookie-Bombon.png"
            },
            {
              "n": "Block",
              "p": 4000,
              "d": ""
            }
          ]
        },
        {
          "t": "Postres frescos",
          "items": [
            {
              "n": "Ensalada de frutas de estación",
              "p": 4000,
              "d": ""
            },
            {
              "n": "Bowl de frutas de estación",
              "p": 7000,
              "d": ""
            },
            {
              "n": "Bowl de frutas de estación con yogur griego",
              "p": 8000,
              "d": ""
            }
          ]
        },
        {
          "t": "Tortas y tartas",
          "items": [
            {
              "n": "Tarta de cheesecake de Oreo",
              "p": 8000,
              "d": "",
              "ph": "Cheesecake-oreo.png"
            },
            {
              "n": "Tortas y tartas",
              "p": "",
              "d": "Consultar variedad disponible."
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
            },
            {
              "n": "Clásico",
              "p": 6000,
              "d": "Infusión, 2 criollos de hojaldre, mermelada, manteca, soda o agua."
            },
            {
              "n": "Combo 1",
              "p": 13000,
              "d": "Infusión, 2 tostadas de pan de campo, 2 fetas de jamón cocido, 2 fetas de queso, cazuela de huevo revuelto con panceta ahumada, jugo exprimido de naranja, ensalada de fruta de estación, vaso de soda o agua."
            },
            {
              "n": "Combo 2",
              "p": 13000,
              "d": "Infusión, 1 criollo, 1 medialuna, cazuelita de dulce de leche o mermelada, manteca, ensalada de frutas, jugo exprimido de naranja, tostadito de pan de campo con jamón y queso."
            },
            {
              "n": "Combo 3",
              "p": 12000,
              "d": "Infusión XL, 2 tostadas de pan lactal casero, cazuelita de mermelada, cazuelita de queso crema o manteca, ensalada de frutas de estación, jugo de naranja."
            },
            {
              "n": "Combo 4",
              "p": 12000,
              "d": "3 medialunas de manteca, jugo exprimido de naranja grande, vaso de soda o agua."
            },
            {
              "n": "Combo 5",
              "p": 12000,
              "d": "Licuado XL con agua o leche, tostado con pan de campo con jamón y queso."
            },
            {
              "n": "Combo 6",
              "p": 12000,
              "d": "Infusión XL, tostón con queso crema, palta y huevo frito."
            },
            {
              "n": "Combo 7",
              "p": 12000,
              "d": "Infusión XL, tostón con jamón crudo, rúcula, mayonesa casera y queso parmesano."
            }
          ]
        }
      ]
    }
  ]
};
