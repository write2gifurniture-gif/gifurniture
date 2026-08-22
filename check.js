import client from './lib/sanityClient.js';
async function run() {
  const data = await client.fetch(`*[_type == "siteSettings"][0]{
    ...,
    "logoUrl": select(logo.asset._ref != null => logo.asset->url),
    "logoAlt": coalesce(logo.alt, ""),
    heroBanners[]{
      ...,
      "imageUrl": select(image.asset._ref != null => image.asset->url)
    }
  }`);
  console.log(JSON.stringify(data, null, 2));
}
run();
