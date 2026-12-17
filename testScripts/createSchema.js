var dataUtils = require('./../import.js');
const { ISRD_TESTERS } = require('./acls.js');
const { formatError } = require('../model/utils.js');

var configuration = {
    setup: {
        "catalog": {
            "id": 35588,
            "acls": {
                "owner": [ISRD_TESTERS] // isrd-testers owns the catalog
            }
        },
        "schema": {
            "name": "faceting",
            "createNew": true,
            "path": "schema/faceting.json"
        },
        "tables": {
            "createNew": false
        }
    },
    url: process.env.ERMREST_URL,
    authCookie: process.env.AUTH_COOKIE,
    cleanup: false
};

dataUtils.importData(configuration).then(function(data) {
    console.log("Data imported with catalogId " + data.catalogId);
    console.log("Please remember to clean up the catalog.");
}, function(err) {
    console.log("Unable to import data");
    console.log(formatError(err));
});
