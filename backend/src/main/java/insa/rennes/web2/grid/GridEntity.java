package insa.rennes.web2.grid;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "grids")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class GridEntity {
	@Id
	private String name;
	private String[] imageURLs;
	private int[] initialPlacement;
	private String[] patterns;
}
