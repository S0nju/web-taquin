package insa.rennes.web2.leaderboard;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.http.MediaType;

@RestController
@RequestMapping("api/score")
@CrossOrigin
public class ScoreController {

    @Autowired
    private ScoreService service;

    @PostMapping(consumes = MediaType.APPLICATION_JSON_VALUE)
    public ScoreDTO postScore(@RequestBody ScoreDTO score) {
        return service.postScore(score);
    }

    @GetMapping(path = "leaderboard/{gridName}", produces = MediaType.APPLICATION_JSON_VALUE)
    public LeaderboardDTO getHighScores(@PathVariable String gridName) {
        return service.getHighScores(gridName);
    }
}
