# API REST

## GET `/grids`
Renvoie la liste des types de grilles disponibles.

### Paramètres
Aucun

### Retour
- 200 : Tableau de GridDTO en format JSON

## POST `/score`
Met un nouveau score pour un joueur.

### Paramètres
Dans le corps en JSON, une instance ScoreDTO.

### Retour
- 200 : Sans contenu, si la requête est correcte
- 400 : Si la requête est incorrecte

## GET `/score/{gridName}`
Renvoie les 5 plus hauts scores pour la grille spécifiée.

### Paramètres
Dans le chemin, le nom d'une grille.

### Retour
- 200 : Instance de LeaderboardDTO en format JSON
- 404 : Si la grille n'est pas trouvée