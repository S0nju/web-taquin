package insa.rennes.web2.grid;

public record PatternDTO(int left, int right) {
	@Override
	public final String toString() {
		return left + ":" + right;
	}

	public static PatternDTO fromString(String string) {
		int colonIndex = string.indexOf(':');
		int left = Integer.parseInt(string.substring(0, colonIndex));
		int right = Integer.parseInt(string.substring(colonIndex + 1));
		return new PatternDTO(left, right);
	}
}
