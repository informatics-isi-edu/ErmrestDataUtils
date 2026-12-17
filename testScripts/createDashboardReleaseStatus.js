var dataUtils = require('./../import.js');
const { ISRD_TESTERS } = require('./acls.js');
const { formatError } = require('../model/utils.js');
var Catalog = require('./../model/catalog.js');

var configuration = {
    setup: {
        "catalog": {},
        "schema": {
            "name": "dashboard_release_status",
            "createNew": true,
            "path": "schema/dashboard_release_status.json"
        },
        "tables": {
            "createNew": true
        },
        "entities": {
            "createNew": true,
            "path": "data/dashboard_release_status"
        }
    },
    url: process.env.ERMREST_URL,
    authCookie: process.env.AUTH_COOKIE,
    cleanup: false
};

dataUtils.importData(configuration).then(function(data) {
    console.log("Data imported with catalogId " + data.catalogId);
    console.log("Please remember to clean up the catalog.");

    // isrd-testers owns the catalog
    return Catalog.addACLs(data.schema.url, data.catalogId, { "owner": [ISRD_TESTERS] });
}, function(err) {
    console.log("Unable to import data");
    console.log(formatError(err));
}).then(function(data) {
    console.log("ACLs set");
}, function(err) {
    console.log("Unable to set ACLs");
    console.log(formatError(err));
});
