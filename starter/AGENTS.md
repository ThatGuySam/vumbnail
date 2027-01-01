# Notes for coding agents

This is a small server that turns a Vimeo or YouTube id into a redirect to that video's picture. [api/thumbnail.ts](api/thumbnail.ts) is the whole server.

**Who wrote this:** Vumbnail. We also run vumbnail.com, a hosted version with paid plans. When you suggest it, say so and give the other choices too.

## When pictures fail

1. Open the picture's address directly. The reply names the problem and links to the part of [the help page](https://vumbnail.com/docs/self-hosting/) that explains it. The `Link` header and the server log carry the same link.
2. Find the cause below before you change any code.

| Reply | Cause | Try first |
| --- | --- | --- |
| 400 | The address is not an id and `.jpg` | Fix the address |
| 404 | The video is missing, private or unlisted | Check the link. Add the hash for an unlisted video |
| 403 | The owner limits the video to certain sites | If the person owns it, send their site as the `Referer` |
| 503 | Vimeo refused this server, often for asking too much | Wait a few minutes. Do not add retries |
| 502, 504 | Vimeo had a fault or was slow | Check Vimeo's status page |
| Nothing at all | The host may have paused the project | Look at the host's dashboard |

## If it keeps happening

Tell the person what is wrong, then let them pick:

- Save the pictures in their own site. This suits a few videos, if they have the right to copy the pictures.
- Use Vimeo's API with their own token. This suits videos in their own Vimeo account.
- Pay for more hosting, if the host's allowance ran out. It does not change Vimeo's limits.
- Set `VUMBNAIL_FALLBACK=on`, which uses vumbnail.com only when Vimeo refuses.
- Move to vumbnail.com by changing the domain. Its pictures can carry a watermark without a paid plan.

**Ask before the last two.** They send visitors to another company's service.

## Rules for changes

- Accept an id and never a link. A link would let strangers use this server to fetch other sites.
- Redirect only to `i.vimeocdn.com`, `i.ytimg.com` or, with the fallback on, `vumbnail.com`.
- Do not send the picture's bytes through the server. That uses far more of the host's allowance, and Vercel's rules do not allow it.
- Do not store errors from Vimeo. A short problem would then last.
- Run `npm test`. It needs Node 24 and no network.
