var dataUtils = require('./../import.js');
const { ISRD_TESTERS } = require('./acls.js');
const { formatError } = require('../model/utils.js');
var Catalog = require('./../model/catalog.js');

var configuration = {
    setup: {
        "catalog": {
            "annotations": {
                "tag:misd.isi.edu,2015:display": {
                    "show_saved_query": true
                }
            },
            "acls": {
                "enumerate": ["*"],
                "select": ["*"]
            }
        },
        "schema": {
            "name": "faceting",
            "createNew": true,
            "path": "schema/faceting_saved_query.json"
        },
        "tables": {
            "createNew": true
        },
        "entities": {
            "createNew": true,
            "path": "data/faceting_saved_query"
        }
    },
    url: process.env.ERMREST_URL,
    authCookie: process.env.AUTH_COOKIE,
    cleanup: false
};

dataUtils.importData(configuration).then(function(data) {
    console.log("Data imported with catalogId " + data.catalogId);
    console.log("Please remember to clean up the catalog.");

    // anyone can read, isrd-testers owns the catalog
    return Catalog.addACLs(data.schema.url, data.catalogId, { "enumerate": ["*"], "select": ["*"], "owner": [ISRD_TESTERS] });
}, function(err) {
    console.log("Unable to import data");
    console.log(formatError(err));
}).then(function(data) {
    console.log("ACLs set");
}, function(err) {
    console.log("Unable to set ACLs");
    console.log(formatError(err));
});
