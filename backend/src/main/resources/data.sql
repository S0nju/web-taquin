INSERT INTO grids (name, imageURLs, initial_placement, patterns) VALUES (
	'zelda',
	ARRAY['ganondorf.png', 'link.jpeg', 'navi.png', 'skull kid.jpeg', 'terry.webp', 'zelda.png'],
	ARRAY[0, 1, 2, 3, 4, 5, 0, 1, -1, 3, 4, 5, 0, 1, 2, 3],
	ARRAY['0:2:2', '4:3:2']
);
INSERT INTO grids (name, imageURLs, initial_placement, patterns) VALUES (
	'dev',
	ARRAY['angular.webp', 'gitlab.webp', 'java.webp', 'npm.webp', 'spring.webp', 'ts.webp'],
	ARRAY[0, 1, 2, 3, 4, 5, 0, 1, 2, 3, -1, 5, 0, 1, 2, 3],
	ARRAY['5:1:2', '3:2:2']
);