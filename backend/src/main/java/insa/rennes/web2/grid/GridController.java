package insa.rennes.web2.grid;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("api/grids")
@CrossOrigin
public class GridController {

	@Autowired
	private GridService service;

	@GetMapping
	public GridDTO[] getGrids() {
		return service.getGrids();
	}

}
