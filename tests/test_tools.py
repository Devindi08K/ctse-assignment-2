from src.education_mas.tools import sanitize_goal_text, load_local_topics


def test_sanitize_goal_removes_unsafe_chars() -> None:
    raw = "<script>Learn Python `$rm -rf`</script>"
    clean = sanitize_goal_text(raw)
    assert "<" not in clean
    assert ">" not in clean
    assert "`" not in clean
    assert "$" not in clean


def test_load_local_topics_returns_non_empty_list() -> None:
    topics = load_local_topics("beginner")
    assert isinstance(topics, list)
    assert len(topics) >= 4
