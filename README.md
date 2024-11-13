# Projet Taquin

## Diagramme de classe du front
```mermaid
classDiagram
    note "Nous n'avons pas inclus toutes les
    méthodes et fonctions pour ne pas
    remplir le diagramme."

    namespace Components {
        class MenuComponent

        class GameComponent

        class GridComponent

        class TileComponent

        class PatternComponent

        class GameInfoComponent

        class LeaderboardComponent

        class EndGameComponent

        class TreeHistoryComponent

    }
    note for TreeHistoryComponent "Dans interacto"
    GameComponent "1" *-- "1" GridComponent
    GridComponent "16" *-- "1" TileComponent
    GameComponent "1" *-- "1" PatternComponent
    GameComponent "1" *-- "1" GameInfoComponent
    GameComponent "0..1" *-- "1" EndGameComponent
    GameInfoComponent "0..1" *-- "1" LeaderboardComponent
    GameComponent "1" *-- "1" TreeHistoryComponent

    namespace Services {
        class GridService {
            +gridTypes: GridType[]
        }

        class GameService {
            +Game game
        }

        class LeaderboardService {
            +Leaderboard leaderboard
        }

        class MenuService {
            +string playerName
        }
    }

    MenuComponent "1" o-- MenuService
    MenuService o-- GameService
    MenuService o-- GridService
    TileComponent "1" o-- GameService
    PatternComponent "1" o-- GameService
    EndGameComponent "1" o-- GameService
    GameInfoComponent "1" o-- GameService
    LeaderboardComponent "1" o-- LeaderboardService

    namespace Models {
        class GridType {
            +string name
            +string[] images
            +int[] initialPlacement
            +Pattern[] patterns
        }

        class Player {
            +string name
            +number score
        }

        class Leaderboard {
            +Player[] bestPlayers
        }

        class Game {
            +GridType gridType
            +Tile[] tiles
            +Pattern pattern
            +Player player
            +moveTile(int, int)
        }

        class Tile {
            +int value
            +string image
            +boolean inPattern
        }

        class Pattern {
            +int left
            +int right
            +int amount
        }
    }
    Game o-- GridType
    Game o-- Player
    Game o-- Pattern
    Game *-- "16" Tile
    GridType *-- Pattern
    GridService "1" *-- "*" GridType
    GameService "1" o-- Player
    GameService "1" *-- Game
    LeaderboardService "1" *-- Leaderboard
    Leaderboard "0..5" o-- Player
```

## Diagramme de classe du back
```mermaid
classDiagram

    namespace grid {
        class GridsController {
            getGrids() GridDTO[]
        }

        class GridService {
            getGrids() GridDTO[]
        }

        class GridRepository {
            findAll() GridEntity[]
        }

        class GridDTO{
            String name
            String[] imageURLs
            int[] initialPlacement
            PatternDTO[] patterns
        }

        class GridEntity{
            String name
            String[] imageURLs
            int[] initialPlacement
            String[] patterns
        }

        class PatternDTO{
            int left
            int right
            int amount
        }
    }

    GridsController o-- GridService
    GridService o-- GridRepository
    GridService -- GridDTO
    GridRepository *-- GridEntity
    GridDTO *-- "1..*" PatternDTO

    namespace leaderboard {
        class ScoreController {
            postScore(ScoreDTO)
            getHighScores(String) LeaderboardDTO
        }

        class ScoreService {
            postScore(ScoreDTO)
            getHighScores(String) LeaderboardDTO
        }

        class ScoreRepository {
            findAll() ScoreDTO[]
        }

        class LeaderboardDTO{
            ScoreDTO[] scores
        }

        class ScoreDTO{
            String playerName
            int score
            String grid
        }
    }

    ScoreController o-- ScoreService
    ScoreService o-- ScoreRepository
    ScoreRepository *-- ScoreDTO
    LeaderboardDTO o-- "0..5" ScoreDTO

    note "Les modèles et les DTO
    du leaderboard contiennent
    les mêmes données, nous
    avons donc fait le choix de
    ne pas les séparer."
```