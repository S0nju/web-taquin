package insa.rennes.web2.leaderboard;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Entity
public class ScoreDTO {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @JsonIgnore
    private Long id;

    private String playerName;
    private Integer score;
    private String gridName;

    public ScoreDTO(String playerName, Integer score, String gridName) {
        this.playerName = playerName;
        this.score = score;
        this.gridName = gridName;
    }
}

