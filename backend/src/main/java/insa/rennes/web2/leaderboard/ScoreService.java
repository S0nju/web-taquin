package insa.rennes.web2.leaderboard;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class ScoreService {

    @Autowired
    private ScoreRepository scoreRepository;

    public ScoreDTO postScore(ScoreDTO score) {
        return scoreRepository.save(score);
    }

    public LeaderboardDTO getHighScores(String gridName) {
        ScoreDTO[] scores = scoreRepository.findTop5Scores(gridName);
        return new LeaderboardDTO(scores);
    }

}
