<script setup lang="ts">
// useSeoMeta comes with Nuxt. In plain Vue, put the tags in index.html.
/**
 * Sets the picture people see when they share the page.
 *
 * @see {@link https://vumbnail.com/docs/link-previews-and-servers/?lang=vue Docs}
 * @see {@link https://vumbnail.com/embed-builder/ Build a new one}
 */
useSeoMeta({
  ogImage: "https://vumbnail.com/466491.jpg",
  ogImageWidth: 640,
  ogImageHeight: 360,
  ogImageAlt: "Drifters of the deep",
  twitterCard: "summary_large_image",
});
</script>
