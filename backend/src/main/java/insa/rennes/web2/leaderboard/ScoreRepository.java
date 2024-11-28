package insa.rennes.web2.leaderboard;

import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.CrudRepository;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

@Repository
public interface ScoreRepository extends CrudRepository<ScoreDTO, Long> {
    @Query("SELECT s FROM ScoreDTO s WHERE s.gridName = :gridName ORDER BY s.score DESC LIMIT 5")
    ScoreDTO[] findTop5Scores(@Param("gridName") String gridName);
}

