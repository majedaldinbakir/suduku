# Hinweise

Zur Bearbeitung des Semesterprojekts stehen Ihnen Beispiel-Puzzle für das Sudoku zur Verfügung.

Für die Bearbeitung des Pflichtfeatures 1 können Sie die Datei `arbitrary-puzzles.json` nutzen.
Die Datei enthält ein Array von 25 Sudoku Puzzles von denen Sie entweder immer das erste oder ein beliebiges Puzzle
als initiales Puzzle zur Anzeige nutzen können.

Für die Bearbeitung des optionalen Features 4 steht Ihnen die Datei `by-difficulty.json` zur Verfügung.
Die Datei enthält ein JSON-Objekt mit den Keys `easy`, `medium` und `hard`, die jeweils ein Array mit 25 Sudoku Puzzles
als Werte enthalten.
Für die Schwierigkeitsstufen können die Puzzles der entsprechenden Schwierigkeitsstufen verwendet werden.

## Aufbau des Puzzle-Input

Jedes Sudoku-Puzzle innerhalb des Arrays von Sudoku-Puzzles besteht aus einzelnen Arrays, die jeweils eine einzelne
Zeile des Puzzles repräsentiert.

Nehmen Sie folgendes Puzzle im JSON-Format als Beispiel:

```json
[
  [2,0,0,0,0,5,0,4,8],[0,0,0,0,2,4,3,0,1],[6,4,0,1,0,3,9,0,0],[4,0,3,2,0,8,0,0,0],[0,6,2,9,0,0,8,0,0],[5,0,0,0,3,0,6,7,0],[0,0,5,7,0,0,1,0,0],[0,1,6,5,0,0,0,9,3],[8,9,0,0,0,0,2,0,7]
]
```

Da jedes Array eine Zeile des Sudoku beschreibt, ergibt sich daraus folgendes initiales Sudoku:

```
|2| | | | |5| |4|8|
| | | | |2|4|3| |1|
|6|4| |1| |3|9| | |
|4| |3|2| |8| | | |
| |6|2|9| | |8| | |
|5| | | |3| |6|7| |
| | |5|7| | |1| | |
| |1|6|5| | | |9|3|
|8|9| | | | |2| |7|
```

Wie sie sehen, repräsentiert die Ziffer 0 ein nicht besetztes bzw. freies Feld in dem Spieler Ziffern eingeben müssen,
um das Puzzle zu lösen.

