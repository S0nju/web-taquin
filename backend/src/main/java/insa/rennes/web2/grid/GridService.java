package insa.rennes.web2.grid;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.stream.StreamSupport;

@Service
public class GridService {

	@Autowired
	private GridRepository repository;

	public GridDTO[] getGrids() {
		return StreamSupport.stream(repository.findAll().spliterator(), true)
				.map(GridDTO::fromEntity)
				.toArray(GridDTO[]::new);
	}

}
