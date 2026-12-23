/**
 * CloudFront Function (viewer request).
 *
 * Attach this to distribution E7V4MAWDY211L, which serves frogtradingpost.com.
 * Prerendered routes load /<path>/index.html. Dynamic community URLs
 * (threads, listings, profiles, messages) fall back to /index.html so a
 * refresh still opens the React app.
 *
 * Unknown paths that are not community app routes still fall through.
 * Pair this with a custom error response for 403 and 404 that returns
 * /404.html with HTTP 404.
 */
function handler(event) {
  var request = event.request;
  var uri = request.uri;

  if (uri === '/' || uri.indexOf('.') !== -1) {
    return request;
  }

  var spa =
    uri.indexOf('/forum/t/') === 0 ||
    uri === '/forum' ||
    uri.indexOf('/forum/c/') === 0 ||
    uri === '/marketplace' ||
    uri.indexOf('/marketplace/') === 0 ||
    uri.indexOf('/u/') === 0 ||
    uri.indexOf('/messages') === 0 ||
    uri === '/forum/new' ||
    uri === '/settings' ||
    uri === '/mod' ||
    uri.indexOf('/auth/') === 0;

  if (spa) {
    request.uri = '/index.html';
    return request;
  }

  if (uri.charAt(uri.length - 1) === '/') {
    request.uri = uri + 'index.html';
  } else {
    request.uri = uri + '/index.html';
  }

  return request;
}
