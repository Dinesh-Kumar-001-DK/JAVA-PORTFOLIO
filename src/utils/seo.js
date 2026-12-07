export function updatePageMeta({ title, description }) {
  if (title) {
    document.title = `${title} | Mannem Dinesh Kumar — Java Full Stack Developer`;
  }

  if (description) {
    let metaTag = document.querySelector('meta[name="description"]');
    if (!metaTag) {
      metaTag = document.createElement('meta');
      metaTag.setAttribute('name', 'description');
      document.head.appendChild(metaTag);
    }
    metaTag.setAttribute('content', description);
  }
}
