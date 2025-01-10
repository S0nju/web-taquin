package insa.rennes.web2.leaderboard;

import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.test.web.servlet.MockMvc;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;

@SpringBootTest
@AutoConfigureMockMvc
public class ScoreControllerTest {

    @Autowired
    private MockMvc mvc;

    @Autowired
    private ScoreService scoreService;

    @Test
    void testPostScore() throws Exception {
        mvc.perform(post("/api/score")
                .contentType(MediaType.APPLICATION_JSON)
                .content("""
                    {
                        "playerName": "player1",
                        "score": 35,
                        "gridName": "zelda"
                    }
                """))
                .andExpect(status().isOk());
    }

    @Test
    void testGetHighScoresIntegration() throws Exception {
        scoreService.postScore(new ScoreDTO("player1", 35, "zelda"));

        mvc.perform(get("/api/score/leaderboard/zelda")
                .accept(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(content().contentType(MediaType.APPLICATION_JSON_VALUE))
                .andExpect(jsonPath("$.bestPlayers[0].playerName").value("player1"))
                .andExpect(jsonPath("$.bestPlayers[0].score").value(35))
                .andExpect(jsonPath("$.bestPlayers[0].gridName").value("zelda"));
    }
}
