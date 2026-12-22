# First request

Use an approved test environment. Set `DFY_TEST_ORIGIN` to its HTTPS origin without a trailing slash. The API base is that origin plus `/api/external/v1`. No key is needed for discovery.

```bash
curl -q -fsS --proto '=https' "${DFY_TEST_ORIGIN:?missing origin}/api/external/v1/tool-spec" | jq '.blog_tools[]?.name'
```

Look for `dfy_blog_estimate` and `dfy_blog_draft`. If either is missing, stop and confirm that this environment supports the pilot. Review [authentication](auth.md) and [the runnable example](README.md). The estimate is a read. A completed draft spends credits and always requires human review.
