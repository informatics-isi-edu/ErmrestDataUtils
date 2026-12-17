exports._fixedEncodeURIComponent = function (str) {
    var result = encodeURIComponent(str).replace(/[!'()*]/g, function(c) {
        return '%' + c.charCodeAt(0).toString(16).toUpperCase();
    });
    return result;
};

var MAX_BODY_LENGTH = 1000;

/**
 * Returns a summary of the given error that is safe to log.
 *
 * Never log an axios error object directly: its config and request carry the
 * request headers, including the Cookie with the user's credentials.
 * @param {*} err the error (an axios error, an Error, a string, or any object)
 * @returns {string}
 */
exports.formatError = function (err) {
    if (err === undefined || err === null) return 'Unknown error';
    if (typeof err !== 'object') return String(err);

    if (err.isAxiosError) {
        var config = err.config || {};
        var method = (config.method || '').toUpperCase();
        var res = err.response;
        var summary = method + ' ' + config.url + ' failed: ';
        if (!res) return summary + (err.code || err.message);

        summary += res.status + (res.statusText ? ' ' + res.statusText : '');
        var body = res.data;
        if (body === undefined || body === null || body === '') return summary;
        if (typeof body.pipe === 'function') return summary;
        if (typeof body !== 'string') {
            try {
                body = JSON.stringify(body);
            } catch (e) {
                return summary;
            }
        }
        if (body.length > MAX_BODY_LENGTH) body = body.substring(0, MAX_BODY_LENGTH) + '...';
        return summary + '\n' + body;
    }

    if (err instanceof Error) return err.stack || err.message;

    try {
        return JSON.stringify(err);
    } catch (e) {
        return String(err);
    }
};