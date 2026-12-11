use serde_json::Value;

pub struct SchemaRegistry;

impl SchemaRegistry {

    pub fn migration_schema()
        -> Value
    {
        serde_json::from_str(
            include_str!(
                "../../../schemas/migration-record.schema.json"
            )
        )
        .expect(
            "migration schema should be valid"
        )
    }
}
