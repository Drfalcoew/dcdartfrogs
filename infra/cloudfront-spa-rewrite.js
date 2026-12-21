/**
 * CloudFront Function (viewer request).
 *
 * Attach this to distribution E7V4MAWDY211L, which serves dcdartfrogs.com.
 * It lets extensionless routes load the matching HTML file written by
 * `npm run build`, so /guides loads /guides/index.html.
 *
 * Unknown paths still fall through. Pair this with a custom error
 * response for 403 and 404 that returns /404.html with HTTP 404.
 */
function handler(event) {
  var request = event.request;
  var uri = request.uri;

  if (uri === '/' || uri.indexOf('.') !== -1) {
    return request;
  }

  if (uri.charAt(uri.length - 1) === '/') {
    request.uri = uri + 'index.html';
  } else {
    request.uri = uri + '/index.html';
  }

  return request;
}
