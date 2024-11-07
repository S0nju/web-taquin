package insa.rennes.web2.grid;

import java.util.stream.Stream;

public record GridDTO(String name, String[] imageURLs, int[] initialPlacement, PatternDTO[] patterns) {

	public static GridDTO fromEntity(GridEntity entity) {
		return new GridDTO(entity.getName(), entity.getImageURLs(), entity.getInitialPlacement(),
				Stream.of(entity.getPatterns()).map(PatternDTO::fromString).toArray(PatternDTO[]::new));
	}

}
