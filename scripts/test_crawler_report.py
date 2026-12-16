"""Unit tests for crawler_report. Run: python3 -m unittest discover scripts"""

import io
import json
import unittest
from contextlib import redirect_stderr
from datetime import datetime, timezone
from subprocess import CompletedProcess
from unittest.mock import patch

from crawler_report import LIMIT, build_filter, classify, fetch, render, summarize


def entry(ua: str, url: str = "https://www.wanderlund.com/", status: int = 200,
          ts: str = "2026-11-12T10:00:00Z") -> dict:
    """Build a minimal Cloud Logging entry."""
    return {"timestamp": ts, "httpRequest": {"userAgent": ua, "requestUrl": url, "status": status}}


class ClassifyTest(unittest.TestCase):
    def test_known_bots(self) -> None:
        self.assertEqual(classify("Mozilla/5.0 (compatible; GPTBot/1.2)"), ("GPTBot", "training"))
        self.assertEqual(classify("Mozilla/5.0 ChatGPT-User/1.0"), ("ChatGPT-User", "user-triggered"))
        self.assertEqual(classify("Claude-SearchBot/1.0"), ("Claude-SearchBot", "search"))

    def test_case_insensitive(self) -> None:
        self.assertEqual(classify("perplexitybot/1.0"), ("PerplexityBot", "search"))

    def test_search_indexes(self) -> None:
        bing = "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; bingbot/2.0)"
        self.assertEqual(classify(bing), ("bingbot", "index"))
        self.assertEqual(classify("Googlebot/2.1"), ("Googlebot", "index"))

    def test_assistant_bots_added_dec_2026(self) -> None:
        apple = "Mozilla/5.0 (Macintosh) AppleWebKit/605.1.15 (KHTML, like Gecko) Safari (Applebot/0.1)"
        self.assertEqual(classify(apple), ("Applebot", "index"))
        self.assertEqual(classify("DuckAssistBot/1.2"), ("DuckAssistBot", "search"))
        self.assertEqual(classify("Mozilla/5.0 MistralAI-User/1.0"), ("MistralAI-User", "user-triggered"))

    def test_regular_browser_is_ignored(self) -> None:
        self.assertIsNone(classify("Mozilla/5.0 (Macintosh) Safari/605.1.15"))


class SummarizeTest(unittest.TestCase):
    def test_counts_paths_statuses_and_last_seen(self) -> None:
        stats = summarize([
            entry("GPTBot/1.2", "https://www.wanderlund.com/llms.txt", ts="2026-11-10T00:00:00Z"),
            entry("GPTBot/1.2", "https://www.wanderlund.com/llms.txt?x=1", ts="2026-11-11T00:00:00Z"),
            entry("GPTBot/1.2", "https://www.wanderlund.com/missing", status=404),
            entry("Mozilla/5.0 Safari"),
        ])
        s = stats["GPTBot"]
        self.assertEqual(s.hits, 3)
        self.assertEqual(s.paths["/llms.txt"], 2)
        self.assertEqual(s.statuses[404], 1)
        self.assertEqual(s.last_seen, "2026-11-12T10:00:00Z")
        self.assertEqual(list(stats), ["GPTBot"])

    def test_skips_test_traffic(self) -> None:
        self.assertEqual(summarize([entry("ClaudeBot/1.0; logging-test")]), {})

    def test_filter_reads_firebase_web_request_log(self) -> None:
        f = build_filter(datetime(2026, 11, 1, tzinfo=timezone.utc))
        self.assertIn('logs/firebasehosting.googleapis.com%2Fwebrequests"', f)

    def test_render_empty(self) -> None:
        self.assertIn("No AI crawler hits", render({}, 7, 5))


class FetchTest(unittest.TestCase):
    def _fetch(self, n: int) -> str:
        """Run fetch against n fake entries and return what it wrote to stderr."""
        out = CompletedProcess([], 0, stdout=json.dumps([entry("GPTBot/1.2")] * n), stderr="")
        err = io.StringIO()
        with patch("crawler_report.subprocess.run", return_value=out), redirect_stderr(err):
            self.assertEqual(len(fetch(30)), n)
        return err.getvalue()

    def test_warns_when_limit_reached(self) -> None:
        self.assertIn("limit", self._fetch(LIMIT))

    def test_silent_under_limit(self) -> None:
        self.assertEqual(self._fetch(LIMIT - 1), "")


if __name__ == "__main__":
    unittest.main()
