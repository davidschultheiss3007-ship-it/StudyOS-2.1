# QM 02 · Kalibrierte Rasterauswertung

Quelle: eingebettete Originalgrafiken der PDF, nicht Screenshots im Topic. Kein Bildasset wird ausgeliefert. Diagrammzahlen ohne Punktlabels sind **abgelesen/rekonstruiert**, keine gedruckten Exaktwerte.

Methode Radar: Ursprungskoordinate C und äußerer Skalenpunkt O pro Strahl aus dem beschrifteten Radargitter; Markerzentrum P auf denselben Strahl projiziert: `Wert = Skalenmaximum × ((P−C)·(O−C))/|O−C|²`. Jeder Strahl wird separat kalibriert, um die Quellbildverzerrung zu berücksichtigen. Gegenprobe: auf dem äußeren Gitterpunkt ergibt die Kalibrierung das gedruckte Maximum, auf den inneren Gitterpunkten die jeweiligen 0,1-Schritte. Gerundet auf 0,01, Ableseunsicherheit etwa ±0,01.

PDF70: X=532 entspricht 0 Nennungen, X=1110 entspricht 70. Balkenenden im mittleren Balkenquerschnitt anhand des blauen Füllbereichs extrahiert. Gegenprobe an 10er-Gitterabständen (~82,6 px). Werte auf 0,1 gerundet, Ableseunsicherheit etwa ±0,3; keine Rundung zu vermeintlich exakten ganzen Nennungen.

Vollständiges Kalibrierprotokoll (Pixelursprung links oben in eingebetteter Grafik, Originalauflösung PDF81 1309×623, PDF82 1296×681, PDF70 1188×932):

```json
{
  "81": {
    "calibration": {
      "center": [
        621.5,
        306.0
      ],
      "outer": [
        [
          621.5,
          121.5
        ],
        [
          786,
          214
        ],
        [
          786,
          398
        ],
        [
          621.5,
          491
        ],
        [
          457,
          398
        ],
        [
          457,
          214
        ]
      ],
      "max": 0.6,
      "points": {
        "dauer": [
          [
            622,
            165
          ],
          [
            702,
            262
          ],
          [
            679,
            338
          ],
          [
            622,
            349
          ],
          [
            564,
            337
          ],
          [
            527,
            253
          ]
        ],
        "fehler": [
          [
            622,
            237
          ],
          [
            646,
            292
          ],
          [
            720,
            361
          ],
          [
            622,
            409
          ],
          [
            618,
            308
          ],
          [
            582,
            285
          ]
        ],
        "produkt": [
          [
            622,
            195
          ],
          [
            702,
            262
          ],
          [
            777,
            393
          ],
          [
            622,
            385
          ],
          [
            551,
            345
          ],
          [
            527,
            253
          ]
        ]
      }
    },
    "values": {
      "dauer": [
        0.48,
        0.34,
        0.27,
        0.22,
        0.27,
        0.39
      ],
      "fehler": [
        0.29,
        0.17,
        0.4,
        0.38,
        0.11,
        0.22
      ],
      "produkt": [
        0.4,
        0.34,
        0.57,
        0.31,
        0.31,
        0.39
      ]
    },
    "uncertainty": 0.01
  },
  "82": {
    "calibration": {
      "center": [
        643,
        357
      ],
      "outer": [
        [
          643,
          153
        ],
        [
          794,
          230
        ],
        [
          827,
          401
        ],
        [
          725,
          539
        ],
        [
          559,
          539
        ],
        [
          459,
          401
        ],
        [
          495,
          230
        ]
      ],
      "max": 0.5,
      "points": {
        "produktiv": [
          [
            642,
            267
          ],
          [
            776,
            242
          ],
          [
            723,
            378
          ],
          [
            659,
            392
          ],
          [
            595,
            462
          ],
          [
            564,
            378
          ],
          [
            540,
            270
          ]
        ],
        "motivation": [
          [
            642,
            270
          ],
          [
            743,
            269
          ],
          [
            720,
            374
          ],
          [
            646,
            365
          ],
          [
            608,
            435
          ],
          [
            552,
            378
          ],
          [
            582,
            303
          ]
        ],
        "verantwortung": [
          [
            643,
            307
          ],
          [
            743,
            269
          ],
          [
            741,
            380
          ],
          [
            649,
            376
          ],
          [
            608,
            430
          ],
          [
            583,
            374
          ],
          [
            544,
            274
          ]
        ]
      }
    },
    "values": {
      "produktiv": [
        0.28,
        0.46,
        0.27,
        0.18,
        0.33,
        0.27,
        0.38
      ],
      "motivation": [
        0.27,
        0.37,
        0.27,
        0.12,
        0.27,
        0.3,
        0.27
      ],
      "verantwortung": [
        0.2,
        0.37,
        0.31,
        0.14,
        0.26,
        0.23,
        0.36
      ]
    },
    "uncertainty": 0.01
  },
  "70": {
    "axis0": 532,
    "axis70": 1110,
    "rows": [
      163,
      192,
      220,
      275,
      303,
      358,
      386,
      414,
      442,
      470,
      520,
      548,
      576,
      604,
      632,
      659,
      710,
      738,
      765,
      793,
      820,
      874
    ],
    "barEnds": [
      694,
      742,
      713,
      764,
      875,
      1102,
      962,
      743,
      721,
      743,
      772,
      904,
      772,
      793,
      838,
      933,
      830,
      779,
      852,
      918,
      838,
      867
    ],
    "values": [
      19.6,
      25.4,
      21.9,
      28.1,
      41.5,
      69.0,
      52.1,
      25.6,
      22.9,
      25.6,
      29.1,
      45.1,
      29.1,
      31.6,
      37.1,
      48.6,
      36.1,
      29.9,
      38.8,
      46.7,
      37.1,
      40.6
    ],
    "uncertainty": 0.3
  }
}
```
