from hypothesis import given, strategies as st

from src.education_mas.tools import sanitize_goal_text


@given(st.text(min_size=1, max_size=500))
def test_goal_sanitization_property(user_text: str) -> None:
    """Property-based test for Coordinator tool security constraints."""
    cleaned = sanitize_goal_text(user_text)
    assert len(cleaned) <= 400
    assert "<" not in cleaned
    assert ">" not in cleaned
    assert "`" not in cleaned
    assert "$" not in cleaned


if __name__ == "__main__":
    # Lightweight standalone execution for assignment demo.
    test_goal_sanitization_property()
    print("Evaluation harness completed successfully.")
