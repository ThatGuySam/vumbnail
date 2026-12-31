# Run your own thumbnail server

A small server that turns a Vimeo or YouTube id into that video's picture. It runs on your own Vercel account.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FThatGuySam%2Fvumbnail%2Ftree%2Fmain%2Fstarter&project-name=thumbnail-starter&repository-name=thumbnail-starter)

There is nothing to set up: no key, no database and no packages to update. When it is live, open your new address and paste a video link to try it.

**Rather not run anything?** Use `https://vumbnail.com/VIDEO_ID.jpg`. It takes the same addresses.

## Use it

```html
<img
  src="https://YOUR-PROJECT.vercel.app/466491.jpg"
  alt="Drifters of the deep"
  width="640"
  height="360"
>
```

| Address | Picture |
| --- | --- |
| `/466491.jpg` | Vimeo, 640 wide |
| `/466491_medium.jpg` | Vimeo, 200 wide |
| `/466491_small.jpg` | Vimeo, 100 wide |
| `/VIDEO_ID:HASH.jpg` | Unlisted Vimeo, with the hash from its share link |
| `/Y-rmzh0PI3c.jpg` | YouTube, 480 × 360 |
| `/Y-rmzh0PI3c_mqdefault.jpg` | YouTube, 320 × 180 |
| `/Y-rmzh0PI3c_maxresdefault.jpg` | YouTube, 1280 × 720 when YouTube has one |

## How it works

[One file](api/thumbnail.ts) does the work. It finds where Vimeo or YouTube keeps the picture and sends the browser there. It never stores or copies the picture. Vercel remembers each answer for a day, so Vimeo is not asked on every visit.

When something goes wrong, the reply says what happened and links to [a page that explains it](https://vumbnail.com/docs/self-hosting/). You can read it by opening the picture's address in a new tab.

It accepts a video id and never a link. That stops other people using your server to fetch things from elsewhere.

## When you hit a limit

This starter has no limits of its own. The two you can meet belong to Vimeo and Vercel.

| What you see | Why | What to do |
| --- | --- | --- |
| Vimeo pictures fail with a 503, YouTube still works | Vimeo is refusing your server, often because it asked too much | Wait, or pick from [all your choices](https://vumbnail.com/docs/self-hosting/#choices) |
| Nothing loads at all | You used up your [Vercel plan](https://vercel.com/docs/limits) for the month | Upgrade Vercel, or switch to vumbnail.com |
| Your site earns money | Vercel's free plan is for [personal, non-commercial use](https://vercel.com/docs/limits/fair-use-guidelines) | Use a paid Vercel plan, or switch to vumbnail.com |

### Switch to vumbnail.com

Change the domain and keep the rest of the address:

```diff
- https://YOUR-PROJECT.vercel.app/466491.jpg
+ https://vumbnail.com/466491.jpg
```

You do not need an account. Pictures can carry a vumbnail.com watermark, and a [paid plan](https://vumbnail.com/pricing/) removes it. One thing differs: for a missing video, vumbnail.com sends [a black picture](https://vumbnail.com/docs/missing-videos/) and this starter sends a 404.

You can switch back the same way.

### Or use vumbnail.com only when Vimeo refuses

Add this [environment variable](https://vercel.com/docs/environment-variables) to your Vercel project and deploy again:

```sh
VUMBNAIL_FALLBACK=on
```

When Vimeo will not answer, your server then sends the browser to the same picture on vumbnail.com. It is off by default, because vumbnail.com would see those visits and its watermark can appear. It cannot help once Vercel itself has paused your project.

## Which one to pick

| | This starter | vumbnail.com |
| --- | --- | --- |
| Setup | One deploy | None |
| Who looks after it | You | Vumbnail |
| Cost | Your Vercel plan | Free to try, [paid plans](https://vumbnail.com/pricing/) for more |
| Watermark | Never | Can appear without a paid plan |
| When Vimeo refuses | The picture fails, unless the fallback is on | Has other ways to find it |
| Playlists and whole links in the address | No | [Yes](https://vumbnail.com/docs/addresses/) |

## Questions

**Why is my picture broken?**
Open its address in a new tab. The message there names the cause.

**Why does Vimeo refuse my server when my site is small?**
Vimeo limits how often a server can ask it. Your host may share its addresses between many projects, so others can use up that limit. [How Vimeo limits servers](https://vumbnail.com/docs/self-hosting/#refused)

**Why does an unlisted video give a 404?**
Vimeo hides unlisted videos unless you send the hash from the share link. Use `/VIDEO_ID:HASH.jpg`.

**Can it show private videos?**
No, and neither can vumbnail.com. Ask the owner for a picture.

**Do I have to use vumbnail.com?**
No. The starter works without it and only contacts it if you turn the fallback on. You can also save the pictures yourself, or use Vimeo's API with your own token.

**Who makes this?**
Vumbnail. We also sell a hosted version, which is why it appears in the choices here.

**Can my coding agent help?**
Yes. [AGENTS.md](AGENTS.md) tells it how to find the cause of an error and to ask you before moving anything to vumbnail.com.

## Change it

```sh
npm test
npx vercel dev
```

The tests need Node 24 and never contact Vimeo or YouTube.

## Good to know

- Private and password-protected videos do not work.
- A video that only plays on certain sites answers with a 403.
- This is not the code behind vumbnail.com. It is a small starter written to be read and changed.
- [Bug reports](https://github.com/ThatGuySam/vumbnail/issues) are welcome. Help with hosting is not provided.
- The code is under the [MIT licence](LICENSE). The Vumbnail name and logo are not included. Not affiliated with Vimeo or YouTube.
