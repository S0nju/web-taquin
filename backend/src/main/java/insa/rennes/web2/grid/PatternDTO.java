package insa.rennes.web2.grid;

public record PatternDTO(int left, int right, int amount) {
	@Override
	public final String toString() {
		return left + ":" + right;
	}

	public static PatternDTO fromString(String string) {
		var args = string.split(":");
		int left = Integer.parseInt(args[0]);
		int right = Integer.parseInt(args[1]);
		int amount = Integer.parseInt(args[2]);
		return new PatternDTO(left, right, amount);
	}
}
