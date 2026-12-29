// Run after npm run compile with node --test test/licenseObject.test.js.
const assert = require("node:assert/strict");
const test = require("node:test");
const { LicenseObject } = require("../out/License/LicenseObject");
const { ObjectType } = require("../out/Objects/ObjectType");

test("queries parsed from a license participate in object range checks", () => {
    const type = LicenseObject.getObjectType("Query");
    assert.equal(type, ObjectType.Query);
    assert.equal(LicenseObject.isLicenseImportant(type), true);
});

test("query ranges use numeric IDs even when their lengths differ", () => {
    const range = new LicenseObject(ObjectType.Query, "9999", "10000", "RIMDX");
    assert.equal(range.containsObjectID("9998"), false);
    assert.equal(range.containsObjectID("9999"), true);
    assert.equal(range.containsObjectID("10000"), true);
    assert.equal(range.containsObjectID("10001"), false);

    const assigned = new LicenseObject(ObjectType.Query, "50000", "50999", "RIMDX");
    assert.equal(assigned.containsObjectID("5001"), false);
});

test("other object types keep their existing range check behavior", () => {
    assert.equal(LicenseObject.isLicenseImportant(ObjectType.Table), true);
    assert.equal(LicenseObject.isLicenseImportant(ObjectType.TableExtension), false);
});
