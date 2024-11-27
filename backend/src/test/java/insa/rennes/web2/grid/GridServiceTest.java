package insa.rennes.web2.grid;

import static org.junit.jupiter.api.Assertions.assertNotEquals;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;

@SpringBootTest
@AutoConfigureMockMvc
class GridServiceTest {

	@Autowired
	GridService service;

	@Test
	void testNotEmptyGridArray() {
		assertNotEquals(0, service.getGrids().length);
	}

}
